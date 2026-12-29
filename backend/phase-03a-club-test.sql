begin;
insert into auth.users(id,email,email_confirmed_at,aud,role) values
('00000000-0000-4000-9000-000000030a01','club-test-a@example.invalid',now(),'authenticated','authenticated'),
('00000000-0000-4000-9000-000000030a02','club-test-b@example.invalid',now(),'authenticated','authenticated'),
('00000000-0000-4000-9000-000000030a03','club-test-c@example.invalid',null,'authenticated','authenticated');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000030a01',true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-9000-000000030a01","role":"authenticated"}',true);
do $$
declare p uuid;
begin
  insert into public.club_members(nickname,bio) values('Fixture A','Test profile') returning id into p;
  perform set_config('club.fixture_a',p::text,true);
  if not exists(select 1 from public.club_members where id=p and state='pending') then raise exception 'pending owner cannot see own row'; end if;
  begin update public.club_members set state='approved' where id=p; raise exception 'self approval'; exception when insufficient_privilege then null; end;
  begin perform owner_id from public.club_members; raise exception 'owner id leak'; exception when insufficient_privilege then null; end;
  begin insert into public.club_posts(member_id,kind,title,story,ingredients) values(p,'question','Test question','Test story',array['a','b','c']); raise exception 'unmoderated profile posted'; exception when insufficient_privilege then null; end;
end $$;
reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
select set_config('request.jwt.claims','{"role":"anon"}',true);
do $$
begin
  if exists(select 1 from public.club_members where id=current_setting('club.fixture_a')::uuid) then raise exception 'pending profile leak'; end if;
  if not exists(select 1 from public.club_challenges where slug='ilk-3-malzeme-meydan-okumasi') then raise exception 'challenge unreadable'; end if;
  begin insert into public.club_members(nickname) values('Anon');raise exception 'anon write'; exception when insufficient_privilege then null; end;
  begin perform owner_id from public.club_members;raise exception 'anon owner id leak'; exception when insufficient_privilege then null; end;
end $$;
reset role;
update public.club_members set state='approved' where id=current_setting('club.fixture_a')::uuid;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000030a01',true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-9000-000000030a01","role":"authenticated"}',true);
do $$
declare p uuid:=current_setting('club.fixture_a')::uuid; q uuid;
begin
  insert into public.club_posts(member_id,kind,title,story,ingredients) values(p,'question','Test question','Test story',array['a','b','c']) returning id into q;
  perform set_config('club.fixture_post',q::text,true);
  if not exists(select 1 from public.club_posts where id=q and state='pending') then raise exception 'owner cannot see own submission'; end if;
  begin insert into public.club_posts(member_id,kind,title,story,ingredients) values(p,'question','Test question','Test story',array['a','a','b']);raise exception 'duplicate ingredients';exception when check_violation then null;end;
  begin insert into public.club_posts(member_id,kind,title,story,ingredients) values(p,'cook','Test cook','Test story',array['a','b','c']);raise exception 'cook without photo';exception when check_violation then null;end;
  begin insert into public.club_posts(member_id,kind,title,story,ingredients,state) values(p,'question','Test question','Test story',array['a','b','c'],'approved');raise exception 'self approved post';exception when insufficient_privilege then null;end;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000030a02',true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-9000-000000030a02","role":"authenticated"}',true);
do $$
begin
  if exists(select 1 from public.club_posts where id=current_setting('club.fixture_post')::uuid) then raise exception 'pending post leak'; end if;
  begin insert into public.club_posts(member_id,kind,title,story,ingredients) values(current_setting('club.fixture_a')::uuid,'question','Test question','Test story',array['a','b','c']);raise exception 'impersonation';exception when insufficient_privilege then null;end;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000030a03',true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-9000-000000030a03","role":"authenticated"}',true);
do $$
begin
  begin insert into public.club_members(nickname) values('Unverified');raise exception 'unverified profile';exception when insufficient_privilege then null;end;
end $$;
reset role;
update public.club_posts set state='approved' where id=current_setting('club.fixture_post')::uuid;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
select set_config('request.jwt.claims','{"role":"anon"}',true);
do $$
begin
  if not exists(select 1 from public.club_posts where id=current_setting('club.fixture_post')::uuid) then raise exception 'approved post not public';end if;
  if not exists(select 1 from public.club_members where id=current_setting('club.fixture_a')::uuid and nickname='Fixture A') then raise exception 'approved profile not public';end if;
end $$;
reset role;
rollback;
select 'PASS: 14+ checks on profile privacy, moderation, role isolation, 3 ingredients, photo requirement, public feed and challenge' as result,
(select count(*) from public.club_members) as real_members,(select count(*) from public.club_posts) as real_posts;
