-- Only coarse, daily aggregate counts. No visitor identifiers, IPs, user IDs,
-- user agents, exact page URLs, query strings or referrer URLs are persisted.
begin;
create table kitchen_private.traffic_daily (
  day date not null,
  language text not null check (language in ('tr','en','es','pt')),
  page_group text not null check (page_group in ('home','catalog','recipe','journal','article')),
  source_group text not null check (source_group in ('direct','search','social','internal','other')),
  page_views integer not null check (page_views between 1 and 2000),
  visit_starts integer not null check (visit_starts between 0 and page_views),
  primary key(day,language,page_group,source_group)
);
alter table kitchen_private.traffic_daily enable row level security;
revoke all on kitchen_private.traffic_daily from public, anon, authenticated;
grant select,insert,update on kitchen_private.traffic_daily to service_role;

-- Edge service-only write. Serialized on a distinct advisory lock so the budget
-- cannot be raced. The day is assigned by the database, Istanbul local time.
-- No exposed SELECT/read RPC and no SECURITY DEFINER privilege escalation.
create function public.record_private_traffic(p_language text,p_page_group text,p_source_group text,p_visit_start boolean)
returns boolean language plpgsql security invoker set search_path = ''
as $$
declare
  v_day date := (pg_catalog.now() at time zone 'Europe/Istanbul')::date;
  v_total bigint;
begin
  if p_language is null or p_language not in ('tr','en','es','pt')
     or p_page_group is null or p_page_group not in ('home','catalog','recipe','journal','article')
     or p_source_group is null or p_source_group not in ('direct','search','social','internal','other')
     or p_visit_start is null then return false; end if;
  perform pg_catalog.pg_advisory_xact_lock(8579624110521::bigint);
  select coalesce(sum(page_views),0) into v_total from kitchen_private.traffic_daily where day=v_day;
  if v_total >= 2000 then return false; end if;
  insert into kitchen_private.traffic_daily(day,language,page_group,source_group,page_views,visit_starts)
    values(v_day,p_language,p_page_group,p_source_group,1,case when p_visit_start then 1 else 0 end)
    on conflict (day,language,page_group,source_group) do update
      set page_views=kitchen_private.traffic_daily.page_views+1,
          visit_starts=kitchen_private.traffic_daily.visit_starts+excluded.visit_starts;
  return true;
end;
$$;
revoke all on function public.record_private_traffic(text,text,text,boolean) from public,anon,authenticated;
grant execute on function public.record_private_traffic(text,text,text,boolean) to service_role;
commit;
