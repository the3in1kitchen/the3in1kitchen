-- Owner-only read-only report: run in the authenticated Supabase SQL editor.
-- The initial launch date is 2027-01-02 (Istanbul), a partial day.
-- Counts are consented page views / estimated tab visits, not unique people.
-- Includes zero-count complete days since launch; never exposes any identity.
with config as (
 select date '2027-01-02' as launch_day,(now() at time zone 'Europe/Istanbul')::date as today
), totals as (
 select coalesce(sum(page_views),0) as measured_page_views,
        coalesce(sum(visit_starts),0) as measured_visit_starts
 from kitchen_private.traffic_daily where day >= (select launch_day from config)
), daily as (
 select d::date as day,coalesce(sum(t.page_views),0) as page_views,coalesce(sum(t.visit_starts),0) as visit_starts
 from config cross join lateral generate_series((launch_day+1)::timestamp,(today-1)::timestamp,interval '1 day') d
 left join kitchen_private.traffic_daily t on t.day=d::date group by d::date
)
select config.launch_day, config.today, totals.*,
 (select count(*) from daily) as complete_days,
 (select round(avg(visit_starts),2) from daily) as mean_visits_per_complete_day,
 (select round(avg(page_views),2) from daily) as mean_views_per_complete_day,
 (select coalesce(sum(visit_starts),0) from kitchen_private.traffic_daily where day=config.today) as today_visit_starts,
 (select coalesce(sum(page_views),0) from kitchen_private.traffic_daily where day=config.today) as today_page_views
from config cross join totals;

-- Previous seven full days (or fewer while new).
select d::date as day, coalesce(sum(t.visit_starts),0) as visits, coalesce(sum(t.page_views),0) as page_views
from generate_series(greatest(date '2027-01-02'+1,(now() at time zone 'Europe/Istanbul')::date-7)::timestamp,((now() at time zone 'Europe/Istanbul')::date-1)::timestamp,interval '1 day') d
left join kitchen_private.traffic_daily t on t.day=d::date group by d::date order by d::date;
