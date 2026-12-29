-- Server-only, atomic recipe request reservation. No prompt or recipe content stored.
begin;
create table kitchen_private.ai_user_daily (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  requests integer not null check (requests between 1 and 5),
  primary key (user_id, day)
);
create table kitchen_private.ai_global_usage (
  scope text not null check (scope in ('day','month')),
  period_start date not null,
  requests integer not null check (requests > 0 and requests <= 2000),
  primary key (scope, period_start)
);
alter table kitchen_private.ai_user_daily enable row level security;
alter table kitchen_private.ai_global_usage enable row level security;
revoke all on kitchen_private.ai_user_daily, kitchen_private.ai_global_usage from public, anon, authenticated;
grant usage on schema kitchen_private to service_role;
grant select, insert, update on kitchen_private.ai_user_daily, kitchen_private.ai_global_usage to service_role;

-- The service-only Edge Function validates the bearer token against Supabase Auth
-- and requires email_confirmed_at before calling this RPC. Never call from frontend.
-- SECURITY INVOKER: no escalation; clients have no EXECUTE or table access.
create function public.reserve_kitchen_ai_slot(p_user_id uuid)
returns text language plpgsql security invoker set search_path = ''
as $$
declare
  v_day date := (now() at time zone 'UTC')::date;
  v_month date := date_trunc('month', now() at time zone 'UTC')::date;
  v_count integer;
begin
  if p_user_id is null then return 'invalid'; end if;
  -- Global serialisation ensures concurrent requests cannot race past any cap.
  perform pg_catalog.pg_advisory_xact_lock(8579624110321::bigint);
  select requests into v_count from kitchen_private.ai_user_daily
  where user_id = p_user_id and day = v_day;
  if coalesce(v_count,0) >= 5 then return 'user_limit'; end if;
  select requests into v_count from kitchen_private.ai_global_usage
  where scope = 'day' and period_start = v_day;
  if coalesce(v_count,0) >= 100 then return 'daily_limit'; end if;
  select requests into v_count from kitchen_private.ai_global_usage
  where scope = 'month' and period_start = v_month;
  if coalesce(v_count,0) >= 2000 then return 'monthly_limit'; end if;

  insert into kitchen_private.ai_user_daily(user_id,day,requests)
    values (p_user_id,v_day,1)
    on conflict (user_id,day) do update set requests = kitchen_private.ai_user_daily.requests + 1;
  insert into kitchen_private.ai_global_usage(scope,period_start,requests)
    values ('day',v_day,1),('month',v_month,1)
    on conflict (scope,period_start) do update set requests = kitchen_private.ai_global_usage.requests + 1;
  return 'ok';
end;
$$;
revoke all on function public.reserve_kitchen_ai_slot(uuid) from public, anon, authenticated;
grant execute on function public.reserve_kitchen_ai_slot(uuid) to service_role;
commit;
