-- Integration tests; all synthetic accounts and profiles are rolled back.
begin;
insert into auth.users (id,email,aud,role,email_confirmed_at,created_at,updated_at)
values
 ('10000000-0000-4000-9000-000000000001','kitchen-fixture-a@example.invalid','authenticated','authenticated',now(),now(),now()),
 ('10000000-0000-4000-9000-000000000002','kitchen-fixture-b@example.invalid','authenticated','authenticated',now(),now(),now()),
 ('10000000-0000-4000-9000-000000000003','kitchen-fixture-c@example.invalid','authenticated','authenticated',null,now(),now());

set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-9000-000000000001',true);
select set_config('request.jwt.claims','{"sub":"10000000-0000-4000-9000-000000000001","role":"authenticated"}',true);
do $test$
declare
  s jsonb := '{"favorites":[],"plan":["","","","","","",""],"cooked":{},"dietPreferences":[],"excludedIngredients":[],"drafts":[],"nickname":"Fixture A"}';
  n integer;
begin
  -- 1: Verified owner writes and reads own profile.
  insert into public.kitchen_profiles(user_id,snapshot)
  values ('10000000-0000-4000-9000-000000000001',s);
  if (select count(*) from public.kitchen_profiles where revision=1) <> 1 then
    raise exception 'owner insert/read failed';
  end if;
  -- 2: Cross-user insert is blocked before it can create the other user's row.
  begin
    insert into public.kitchen_profiles(user_id,snapshot)
    values ('10000000-0000-4000-9000-000000000002',s);
    raise exception 'cross-user insert allowed';
  exception when insufficient_privilege then null; end;
  -- 3: Invalid snapshot with extra top-level secret field is rejected.
  begin
    update public.kitchen_profiles set snapshot=s || '{"password":"fixture-not-a-secret"}';
    raise exception 'extra key accepted';
  exception when check_violation then null; end;
  -- 4: Invalid plan shape rejected.
  begin
    update public.kitchen_profiles set snapshot=jsonb_set(s,'{plan}','[]');
    raise exception 'invalid plan accepted';
  exception when check_violation then null; end;
  -- 5: Revision cannot be overwritten.
  begin
    update public.kitchen_profiles set revision=99;
    raise exception 'revision write allowed';
  exception when insufficient_privilege then null; end;
  -- 6: Correct conditional update advances revision; stale revision cannot update.
  update public.kitchen_profiles set snapshot=jsonb_set(s,'{nickname}','"Edited fixture A"') where revision=1;
  get diagnostics n = row_count;
  if n<>1 or (select revision from public.kitchen_profiles)<>2 then raise exception 'revision bump failed'; end if;
  update public.kitchen_profiles set snapshot=s where revision=1;
  get diagnostics n = row_count;
  if n<>0 then raise exception 'stale revision update allowed'; end if;
end
$test$;

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-9000-000000000002',true);
select set_config('request.jwt.claims','{"sub":"10000000-0000-4000-9000-000000000002","role":"authenticated"}',true);
do $test$
declare s jsonb := '{"favorites":[],"plan":["","","","","","",""],"cooked":{},"dietPreferences":[],"excludedIngredients":[],"drafts":[],"nickname":"Fixture B"}';
n integer;
begin
  -- 7: A different verified account sees no data from A.
  if (select count(*) from public.kitchen_profiles)<>0 then raise exception 'cross-user select allowed'; end if;
  -- 8: Cross-user updates and deletes affect zero rows.
  update public.kitchen_profiles set snapshot=s where user_id='10000000-0000-4000-9000-000000000001';
  get diagnostics n = row_count;
  if n<>0 then raise exception 'cross-user update allowed'; end if;
  delete from public.kitchen_profiles where user_id='10000000-0000-4000-9000-000000000001';
  get diagnostics n = row_count;
  if n<>0 then raise exception 'cross-user delete allowed'; end if;
  -- 9: B can own its own row only; B cannot change owner id.
  insert into public.kitchen_profiles(user_id,snapshot)
  values ('10000000-0000-4000-9000-000000000002',s);
  if (select count(*) from public.kitchen_profiles)<>1 then raise exception 'isolated owner insert failed'; end if;
  begin
    update public.kitchen_profiles set user_id='10000000-0000-4000-9000-000000000003';
    raise exception 'ownership update allowed';
  exception when insufficient_privilege then null; end;
end
$test$;

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-9000-000000000003',true);
select set_config('request.jwt.claims','{"sub":"10000000-0000-4000-9000-000000000003","role":"authenticated"}',true);
do $test$
declare s jsonb := '{"favorites":[],"plan":["","","","","","",""],"cooked":{},"dietPreferences":[],"excludedIngredients":[],"drafts":[],"nickname":"Fixture C"}';
begin
  -- 10: Unverified owner cannot insert or see anything even with authenticated role.
  if (select count(*) from public.kitchen_profiles)<>0 then raise exception 'unverified select allowed'; end if;
  begin
    insert into public.kitchen_profiles(user_id,snapshot)
    values ('10000000-0000-4000-9000-000000000003',s);
    raise exception 'unverified insert allowed';
  exception when insufficient_privilege then null; end;
end
$test$;

reset role;
set local role anon;
select set_config('request.jwt.claim.sub','',true);
select set_config('request.jwt.claims','{"role":"anon"}',true);
do $test$
begin
  -- 11: Anonymous has no table permission.
  begin
    perform 1 from public.kitchen_profiles;
    raise exception 'anonymous select allowed';
  exception when insufficient_privilege then null; end;
  begin
    insert into public.kitchen_profiles(user_id,snapshot) values ('10000000-0000-4000-9000-000000000003','{}');
    raise exception 'anonymous insert allowed';
  exception when insufficient_privilege then null; end;
end
$test$;

reset role;
-- 12: Cascade only the synthetic test user; rollback all synthetic state below.
delete from auth.users where id='10000000-0000-4000-9000-000000000002';
do $test$
begin
  if exists (select 1 from public.kitchen_profiles where user_id='10000000-0000-4000-9000-000000000002') then
    raise exception 'profile cascade failed';
  end if;
  if not exists (select 1 from public.kitchen_profiles where user_id='10000000-0000-4000-9000-000000000001' and revision=2) then
    raise exception 'owner A data lost';
  end if;
end
$test$;
rollback;
select '12 integration scenarios completed; synthetic accounts rolled back' as outcome,
 (select count(*) from auth.users where id in ('10000000-0000-4000-9000-000000000001','10000000-0000-4000-9000-000000000002','10000000-0000-4000-9000-000000000003')) as leftover_fixture_users,
 (select count(*) from public.kitchen_profiles) as profile_rows;
