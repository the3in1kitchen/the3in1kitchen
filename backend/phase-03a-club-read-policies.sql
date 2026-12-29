begin;
alter policy club_member_public on public.club_members to anon;
alter policy club_member_own on public.club_members using(state='approved' or ((select auth.uid())=owner_id and (select kitchen_private.is_verified_email_user())));
alter policy club_post_public on public.club_posts to anon;
alter policy club_post_own on public.club_posts using((state='approved' and exists(select 1 from public.club_members m where m.id=member_id and m.state='approved')) or ((select kitchen_private.is_verified_email_user()) and kitchen_private.owns_club_member(member_id)));
commit;
