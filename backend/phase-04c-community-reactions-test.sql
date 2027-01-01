begin;
insert into auth.users(id,email,email_confirmed_at,aud,role) values
('00000000-0000-4000-9000-000000040c01','phase04c-a@example.invalid',now(),'authenticated','authenticated'),
('00000000-0000-4000-9000-000000040c02','phase04c-b@example.invalid',now(),'authenticated','authenticated'),
('00000000-0000-4000-9000-000000040c03','phase04c-c@example.invalid',now(),'authenticated','authenticated'),
('00000000-0000-4000-9000-000000040c04','phase04c-d@example.invalid',null,'authenticated','authenticated');
insert into public.club_members(id,owner_id,nickname,state) values
('00000000-0000-4000-9000-000000041c01','00000000-0000-4000-9000-000000040c01','Fixture question author','approved'),
('00000000-0000-4000-9000-000000041c02','00000000-0000-4000-9000-000000040c02','Fixture answer author','approved'),
('00000000-0000-4000-9000-000000041c03','00000000-0000-4000-9000-000000040c03','Fixture pending','pending'),
('00000000-0000-4000-9000-000000041c04','00000000-0000-4000-9000-000000040c04','Fixture unverified','approved');
insert into public.club_posts(id,member_id,kind,title,story,ingredients,state) values
('00000000-0000-4000-9000-000000042c01','00000000-0000-4000-9000-000000041c01','question','Fixture Q','Fixture story',array['egg','cheese','bread'],'approved'),
('00000000-0000-4000-9000-000000042c02','00000000-0000-4000-9000-000000041c01','question','Fixture hidden','Fixture story',array['egg','cheese','bread'],'pending');
insert into public.club_answers(id,post_id,member_id,body,state) values
('00000000-0000-4000-9000-000000043c01','00000000-0000-4000-9000-000000042c01','00000000-0000-4000-9000-000000041c02','Fixture visible','approved'),
('00000000-0000-4000-9000-000000043c02','00000000-0000-4000-9000-000000042c01','00000000-0000-4000-9000-000000041c02','Fixture not approved','pending'),
('00000000-0000-4000-9000-000000043c03','00000000-0000-4000-9000-000000042c02','00000000-0000-4000-9000-000000041c02','Fixture hidden parent','approved');
set local role anon;
select set_config('request.jwt.claim.sub','',true);
do $$ begin
 if has_function_privilege(current_user,'public.club_set_answer_reaction(uuid,text)','EXECUTE') then raise exception 'anon writes';end if;
 if (select count(*) from public.club_answer_reaction_summary('00000000-0000-4000-9000-000000042c01'))<>1 then raise exception 'pending answer leak';end if;
 if (select count(*) from public.club_answer_reaction_summary('00000000-0000-4000-9000-000000042c02'))<>0 then raise exception 'pending parent leak';end if;
 if exists(select 1 from public.club_answer_reaction_summary('00000000-0000-4000-9000-000000042c01') where can_react or mine is not null) then raise exception 'guest identity';end if;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000040c01',true);
do $$ declare a uuid:='00000000-0000-4000-9000-000000043c01'; p uuid:='00000000-0000-4000-9000-000000042c01'; begin
 if has_table_privilege(current_user,'kitchen_private.club_answer_reactions','SELECT') then raise exception 'raw reaction access';end if;
 if public.club_set_answer_reaction(a,'thanks')<>'thanks' then raise exception 'thanks write';end if;
 if public.club_set_answer_reaction(a,'thanks')<>'thanks' then raise exception 'idempotence';end if;
 if not exists(select 1 from public.club_answer_reaction_summary(p) where thanks=1 and creative=0 and mine='thanks' and can_react) then raise exception 'single thanks count';end if;
 if public.club_set_answer_reaction(a,'creative')<>'creative' then raise exception 'change reaction';end if;
 if not exists(select 1 from public.club_answer_reaction_summary(p) where thanks=0 and creative=1 and mine='creative') then raise exception 'change count';end if;
 begin perform public.club_set_answer_reaction('00000000-0000-4000-9000-000000043c02','thanks');raise exception 'pending answer permitted';exception when insufficient_privilege then null;end;
 begin perform public.club_set_answer_reaction('00000000-0000-4000-9000-000000043c03','thanks');raise exception 'hidden parent permitted';exception when insufficient_privilege then null;end;
 begin perform public.club_set_answer_reaction(a,'spam');raise exception 'invalid kind permitted';exception when invalid_parameter_value then null;end;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000040c02',true);
do $$ begin
 begin perform public.club_set_answer_reaction('00000000-0000-4000-9000-000000043c01','thanks');raise exception 'self reaction permitted';exception when insufficient_privilege then null;end;
 if exists(select 1 from public.club_answer_reaction_summary('00000000-0000-4000-9000-000000042c01') where mine is not null or can_react) then raise exception 'self reaction state';end if;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000040c03',true);
do $$ begin
 begin perform public.club_set_answer_reaction('00000000-0000-4000-9000-000000043c01','thanks');raise exception 'pending alias permitted';exception when insufficient_privilege then null;end;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000040c04',true);
do $$ begin
 begin perform public.club_set_answer_reaction('00000000-0000-4000-9000-000000043c01','thanks');raise exception 'unverified account permitted';exception when insufficient_privilege then null;end;
end $$;
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-9000-000000040c01',true);
do $$ declare a uuid:='00000000-0000-4000-9000-000000043c01';begin
 for i in 1..28 loop perform public.club_set_answer_reaction(a,case when i%2=1 then 'thanks' else 'creative' end);end loop;
 begin perform public.club_set_answer_reaction(a,'thanks');raise exception 'quota not enforced';exception when raise_exception then if SQLERRM<>'Daily reaction limit' then raise;end if;end;
 if public.club_set_answer_reaction(a,null)<>'none' then raise exception 'withdraw blocked after quota';end if;
 if exists(select 1 from public.club_answer_reaction_summary('00000000-0000-4000-9000-000000042c01') where thanks<>0 or creative<>0 or mine is not null) then raise exception 'withdraw count';end if;
end $$;
reset role;
-- The test fixture changes only transaction-local rows; nothing persists.
update public.club_members set state='rejected' where id='00000000-0000-4000-9000-000000041c01';
set local role anon;
select set_config('request.jwt.claim.sub','',true);
do $$ begin if exists(select 1 from public.club_answer_reaction_summary('00000000-0000-4000-9000-000000042c01')) then raise exception 'hidden profile answer leaked';end if;end $$;
reset role;
rollback;
select 'PASS: reaction identities private; guest/read, approved member, self, duplicate, change, invalid, quota, pending hidden' as result,
(select count(*) from kitchen_private.club_answer_reactions) as live_reactions;
