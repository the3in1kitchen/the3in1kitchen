-- Hosted acceptance test. Precondition: no production collection enabled yet.
-- All fixture counts are rolled back; no real activity is altered.
begin;
do $$
begin
 if exists(select 1 from kitchen_private.traffic_daily) then raise exception 'Refuse fixture test when legitimate traffic exists'; end if;
 if exists(select 1 from pg_policies where schemaname='kitchen_private' and tablename='traffic_daily') then raise exception 'Public traffic policies must not exist'; end if;
 if has_table_privilege('anon','kitchen_private.traffic_daily','SELECT,INSERT,UPDATE,DELETE') or has_table_privilege('authenticated','kitchen_private.traffic_daily','SELECT,INSERT,UPDATE,DELETE') then raise exception 'Traffic data accessible'; end if;
 if has_function_privilege('anon','public.record_private_traffic(text,text,text,boolean)','EXECUTE') or has_function_privilege('authenticated','public.record_private_traffic(text,text,text,boolean)','EXECUTE') then raise exception 'Traffic RPC accessible'; end if;
end $$;
set local role service_role;
do $$
declare d date := (now() at time zone 'Europe/Istanbul')::date;
begin
 if public.record_private_traffic('tr','home','direct',true) is distinct from true then raise exception 'Valid count failed'; end if;
 if public.record_private_traffic('es','recipe','search',false) is distinct from true then raise exception 'Valid multilingual count failed'; end if;
 if public.record_private_traffic('tr','home','direct',false) is distinct from true then raise exception 'Repeat count failed'; end if;
 if public.record_private_traffic('tr','account','direct',true) is distinct from false or public.record_private_traffic('tr','home','sensitive',true) is distinct from false or public.record_private_traffic(null,'home','direct',true) is distinct from false or public.record_private_traffic('tr','home','direct',null) is distinct from false then raise exception 'Invalid payload accepted'; end if;
 if (select sum(page_views) from kitchen_private.traffic_daily where day=d)<>3 or (select sum(visit_starts) from kitchen_private.traffic_daily where day=d)<>1 then raise exception 'Aggregates not correct'; end if;
 -- Create cap fixture only in rollback transaction.
 update kitchen_private.traffic_daily set page_views=1999 where page_group='home';
 if public.record_private_traffic('pt','article','social',true) is distinct from false then raise exception 'Daily cap exceeded'; end if;
end $$;
reset role;
rollback;
