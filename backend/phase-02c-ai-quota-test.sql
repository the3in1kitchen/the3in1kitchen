-- Tests rolled back; uses a synthetic auth user in a transaction.
begin;
insert into auth.users(id,email,email_confirmed_at,aud,role)
values ('00000000-0000-4000-8000-000000020c01','ai-quota-test@example.invalid',now(),'authenticated','authenticated');
do $$
begin
  if has_function_privilege('anon','public.reserve_kitchen_ai_slot(uuid)','EXECUTE') or
     has_function_privilege('authenticated','public.reserve_kitchen_ai_slot(uuid)','EXECUTE')
     then raise exception 'public quota execute access'; end if;
  if has_table_privilege('authenticated','kitchen_private.ai_user_daily','SELECT') or
     has_table_privilege('anon','kitchen_private.ai_global_usage','UPDATE')
     then raise exception 'public quota table access'; end if;
end $$;
set local role service_role;
do $$
declare
  i integer;
  r text;
  d date := (now() at time zone 'UTC')::date;
  m date := date_trunc('month',now() at time zone 'UTC')::date;
  g integer;
begin
  if public.reserve_kitchen_ai_slot(null) <> 'invalid' then raise exception 'null user not rejected'; end if;
  select coalesce((select requests from kitchen_private.ai_global_usage where scope='day' and period_start=d),0) into g;
  for i in 1..5 loop
    r:=public.reserve_kitchen_ai_slot('00000000-0000-4000-8000-000000020c01');
    if r <> 'ok' then raise exception 'reservation % failed: %', i,r; end if;
  end loop;
  if public.reserve_kitchen_ai_slot('00000000-0000-4000-8000-000000020c01') <> 'user_limit' then raise exception 'user cap failed'; end if;
  if (select requests from kitchen_private.ai_global_usage where scope='day' and period_start=d) <> g+5 then raise exception 'global increment failed'; end if;
  update kitchen_private.ai_user_daily set requests=1 where user_id='00000000-0000-4000-8000-000000020c01' and day=d;
  update kitchen_private.ai_global_usage set requests=100 where scope='day' and period_start=d;
  if public.reserve_kitchen_ai_slot('00000000-0000-4000-8000-000000020c01') <> 'daily_limit' then raise exception 'daily cap failed'; end if;
  update kitchen_private.ai_global_usage set requests=1 where scope='day' and period_start=d;
  update kitchen_private.ai_global_usage set requests=2000 where scope='month' and period_start=m;
  if public.reserve_kitchen_ai_slot('00000000-0000-4000-8000-000000020c01') <> 'monthly_limit' then raise exception 'monthly cap failed'; end if;
end $$;
reset role;
select 'PASS: grants, null user, 5 accepted, user cap, exact global count, global daily and monthly caps' as result;
rollback;
