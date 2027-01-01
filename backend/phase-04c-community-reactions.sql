-- Single appreciation reaction per approved member per approved answer.
-- No public identities or raw reaction rows; only aggregate counts and caller state.
begin;
create table kitchen_private.club_answer_reactions(
 answer_id uuid not null references public.club_answers(id) on delete cascade,
 member_id uuid not null references public.club_members(id) on delete cascade,
 kind text not null check(kind in ('thanks','creative')),
 created_at timestamptz not null default now(),
 primary key(answer_id,member_id)
);
create index club_answer_reactions_member_idx on kitchen_private.club_answer_reactions(member_id);
alter table kitchen_private.club_answer_reactions enable row level security;
revoke all on kitchen_private.club_answer_reactions from public,anon,authenticated;
create table kitchen_private.club_reaction_daily(
 user_id uuid not null references auth.users(id) on delete cascade,
 day date not null,
 used integer not null check(used between 1 and 30),
 primary key(user_id,day)
);
alter table kitchen_private.club_reaction_daily enable row level security;
revoke all on kitchen_private.club_reaction_daily from public,anon,authenticated;
-- Both read/write functions deliberately perform all publication and account checks
-- inside the security definer boundary. No raw UUID of a reactor leaves it.
create function public.club_answer_reaction_summary(p_post_id uuid)
returns table(answer_id uuid,thanks bigint,creative bigint,mine text,can_react boolean)
language sql stable security definer set search_path=''
as $$
 with viewer as (
  select m.id from public.club_members m
  where m.owner_id=(select auth.uid()) and m.state='approved' and kitchen_private.is_verified_email_user()
 ), visible as (
  select a.id,a.member_id from public.club_answers a
  join public.club_posts p on p.id=a.post_id and p.state='approved' and p.kind='question'
  join public.club_members am on am.id=a.member_id and am.state='approved'
  join public.club_members pm on pm.id=p.member_id and pm.state='approved'
  where a.post_id=p_post_id and a.state='approved'
  order by a.created_at desc,a.id desc limit 20
 )
 select v.id,count(r.member_id) filter(where r.kind='thanks' and rm.id is not null),
 count(r.member_id) filter(where r.kind='creative' and rm.id is not null),
 max(r.kind) filter(where r.member_id=(select id from viewer)),
 exists(select 1 from viewer where viewer.id<>v.member_id)
 from visible v
 left join kitchen_private.club_answer_reactions r on r.answer_id=v.id
 left join public.club_members rm on rm.id=r.member_id and rm.state='approved'
 group by v.id,v.member_id;
$$;
revoke all on function public.club_answer_reaction_summary(uuid) from public,anon,authenticated;
grant execute on function public.club_answer_reaction_summary(uuid) to anon,authenticated;

create function public.club_set_answer_reaction(p_answer_id uuid,p_kind text)
returns text
language plpgsql security definer set search_path=''
as $$
declare uid uuid:=auth.uid(); mid uuid; target_author uuid; existing_kind text; used_now integer;
begin
 if uid is null or not kitchen_private.is_verified_email_user() then
  raise exception 'Verified email required' using errcode='42501';
 end if;
 if p_answer_id is null or (p_kind is not null and p_kind not in ('thanks','creative')) then
  raise exception 'Invalid reaction' using errcode='22023';
 end if;
 -- Lock the caller's approved member row to serialize all their actions.
 select m.id into mid from public.club_members m where m.owner_id=uid and m.state='approved' for update;
 if mid is null then raise exception 'Approved member required' using errcode='42501';end if;
 select a.member_id into target_author from public.club_answers a
 join public.club_posts p on p.id=a.post_id and p.kind='question' and p.state='approved'
 join public.club_members am on am.id=a.member_id and am.state='approved'
 join public.club_members pm on pm.id=p.member_id and pm.state='approved'
 where a.id=p_answer_id and a.state='approved';
 if target_author is null or target_author=mid then
  raise exception 'Public answer by another member required' using errcode='42501';end if;
 select kind into existing_kind from kitchen_private.club_answer_reactions where answer_id=p_answer_id and member_id=mid;
 if p_kind is not distinct from existing_kind then return coalesce(existing_kind,'none'); end if;
 -- Withdrawal remains available even after the daily positive-action limit.
 if p_kind is null then
  delete from kitchen_private.club_answer_reactions where answer_id=p_answer_id and member_id=mid;
  return 'none';
 end if;
 insert into kitchen_private.club_reaction_daily as d(user_id,day,used) values(uid,timezone('UTC',now())::date,1)
 on conflict(user_id,day) do update set used=d.used+1 where d.used<30 returning used into used_now;
 if used_now is null then raise exception 'Daily reaction limit' using errcode='P0001';end if;
 insert into kitchen_private.club_answer_reactions(answer_id,member_id,kind) values(p_answer_id,mid,p_kind)
 on conflict(answer_id,member_id) do update set kind=excluded.kind;
 return p_kind;
end;
$$;
revoke all on function public.club_set_answer_reaction(uuid,text) from public,anon,authenticated;
grant execute on function public.club_set_answer_reaction(uuid,text) to authenticated;
commit;
