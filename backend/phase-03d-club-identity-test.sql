-- Synthetic inputs only. Everything rolls back; no emails are sent.
begin;
insert into auth.users(id,email,email_confirmed_at,aud,role) values
('00000000-0000-4000-9000-000000030d01','club-d-a@example.invalid',now(),'authenticated','authenticated'),
('00000000-0000-4000-9000-000000030d02','club-d-b@example.invalid',now(),'authenticated','authenticated'),
('00000000-0000-4000-9000-000000030d03','club-d-c@example.invalid',null,'authenticated','authenticated');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000030d01',true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-9000-000000030d01","role":"authenticated"}',true);
do $$
declare p uuid;
begin
  if exists(select 1 from public.my_club_member()) then raise exception 'empty member expected'; end if;
  insert into public.club_members(nickname,bio) values('Fixture D A','Pending profile') returning id into p;
  perform set_config('club.fixture_d_a',p::text,true);
  if not exists(select 1 from public.my_club_member() where id=p and state='pending') then raise exception 'own pending profile not found'; end if;
  update public.club_members set nickname='Fixture D A2' where id=p and state='pending';
  if not exists(select 1 from public.my_club_member() where nickname='Fixture D A2') then raise exception 'pending edit failed'; end if;
  begin update public.club_members set state='approved' where id=p; raise exception 'self approval'; exception when insufficient_privilege then null; end;
  begin perform owner_id from public.club_members; raise exception 'owner ID readable'; exception when insufficient_privilege then null; end;
  begin insert into public.club_members(nickname,bio) values('Duplicate','Duplicate'); raise exception 'duplicate membership'; exception when unique_violation then null; end;
end $$;
reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
select set_config('request.jwt.claims','{"role":"anon"}',true);
do $$ begin
  begin perform public.my_club_member(); raise exception 'anon RPC callable'; exception when insufficient_privilege then null; end;
  if exists(select 1 from public.club_members where id=current_setting('club.fixture_d_a')::uuid) then raise exception 'pending member public'; end if;
end $$;
reset role;
update public.club_members set state='approved' where id=current_setting('club.fixture_d_a')::uuid;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000030d02',true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-9000-000000030d02","role":"authenticated"}',true);
do $$
declare p uuid;
begin
  if exists(select 1 from public.my_club_member()) then raise exception 'other approved member exposed via own RPC'; end if;
  insert into public.club_members(nickname,bio) values('Fixture D B','Second profile') returning id into p;
  if (select count(*) from public.my_club_member())<>1 or not exists(select 1 from public.my_club_member() where id=p) then raise exception 'wrong own member'; end if;
  update public.club_members set nickname='Unauthorized' where id=current_setting('club.fixture_d_a')::uuid;
  if found then raise exception 'cross-user update'; end if;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000030d03',true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-9000-000000030d03","role":"authenticated"}',true);
do $$ begin
  if exists(select 1 from public.my_club_member()) then raise exception 'unverified member'; end if;
  begin insert into public.club_members(nickname) values('Unverified'); raise exception 'unverified insert'; exception when insufficient_privilege then null; end;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000030d01',true);
select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-9000-000000030d01","role":"authenticated"}',true);
do $$ begin
  if not exists(select 1 from public.my_club_member() where state='approved' and nickname='Fixture D A2') then raise exception 'owner approved identity missing'; end if;
  update public.club_members set nickname='Edited approved' where id=current_setting('club.fixture_d_a')::uuid;
  if found then raise exception 'approved profile edit bypasses review'; end if;
end $$;
reset role;
rollback;
select 'PASS: own identity RPC, 2-user isolation, pending moderation, anon/unverified denied, no owner UUID exposure' as result,
(select count(*) from public.club_members) as real_members;
