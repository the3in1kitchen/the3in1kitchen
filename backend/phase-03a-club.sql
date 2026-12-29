-- Social club foundation. All writes require email verification; public content
-- requires explicit moderation. Public profile identity is separate from Auth.
begin;
create table public.club_members (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique default auth.uid() references auth.users(id) on delete cascade,
  nickname text not null check (nickname=btrim(nickname) and char_length(nickname) between 2 and 40),
  bio text not null default '' check (char_length(bio)<=160),
  state text not null default 'pending' check (state in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
create index club_members_state_idx on public.club_members(state);
create function kitchen_private.owns_club_member(p_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.club_members
where id=p_id and owner_id=(select auth.uid())); $$;
revoke all on function kitchen_private.owns_club_member(uuid) from public,anon,authenticated;
grant execute on function kitchen_private.owns_club_member(uuid) to authenticated;

create table public.club_challenges (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,80}$'),
  title text not null check (char_length(title) between 3 and 100),
  description text not null check (char_length(description) between 3 and 600),
  opens_at timestamptz not null,
  closes_at timestamptz not null check(closes_at>opens_at),
  published boolean not null default false
);
create index club_challenges_schedule_idx on public.club_challenges(published,opens_at);

create table public.club_posts (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.club_members(id) on delete cascade,
  kind text not null check (kind in ('cook','question')),
  title text not null check (title=btrim(title) and char_length(title) between 3 and 100),
  story text not null check (story=btrim(story) and char_length(story) between 3 and 600),
  ingredients text[] not null,
  minutes integer check (minutes between 1 and 360),
  difficulty text check (difficulty in ('easy','medium','hard')),
  photo_path text,
  challenge_id uuid references public.club_challenges(id) on delete set null,
  recook_of uuid references public.club_posts(id) on delete set null,
  state text not null default 'pending' check (state in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  check (cardinality(ingredients)=3 and array_ndims(ingredients)=1 and array_lower(ingredients,1)=1
    and array_position(ingredients,null) is null
    and char_length(btrim(ingredients[1])) between 1 and 60
    and char_length(btrim(ingredients[2])) between 1 and 60
    and char_length(btrim(ingredients[3])) between 1 and 60
    and lower(btrim(ingredients[1]))<>lower(btrim(ingredients[2]))
    and lower(btrim(ingredients[1]))<>lower(btrim(ingredients[3]))
    and lower(btrim(ingredients[2]))<>lower(btrim(ingredients[3]))),
  check ((kind='question' and photo_path is null and recook_of is null and challenge_id is null)
     or (kind='cook' and photo_path is not null and minutes is not null and difficulty is not null)),
  check (photo_path is null or photo_path ~ ('^'||member_id::text||'/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|webp)$')),
  check (id is distinct from recook_of)
);
create index club_posts_member_idx on public.club_posts(member_id);
create index club_posts_feed_idx on public.club_posts(state,created_at desc);
create index club_posts_challenge_idx on public.club_posts(challenge_id);
create index club_posts_recook_idx on public.club_posts(recook_of);
create function kitchen_private.can_submit_club_post(p_member_id uuid,p_challenge_id uuid,p_recook_of uuid)
returns boolean language sql stable security definer set search_path=''
as $$
  select exists(select 1 from public.club_members where id=p_member_id
    and owner_id=(select auth.uid()) and state='approved')
  and (p_challenge_id is null or exists (select 1 from public.club_challenges
    where id=p_challenge_id and published and opens_at<=now() and closes_at>now()))
  and (p_recook_of is null or exists(select 1 from public.club_posts p join public.club_members m
    on m.id=p.member_id where p.id=p_recook_of and p.state='approved' and p.kind='cook'
    and p.member_id<>p_member_id and m.state='approved'));
$$;
revoke all on function kitchen_private.can_submit_club_post(uuid,uuid,uuid) from public,anon,authenticated;
grant execute on function kitchen_private.can_submit_club_post(uuid,uuid,uuid) to authenticated;
alter table public.club_members enable row level security;
alter table public.club_posts enable row level security;
alter table public.club_challenges enable row level security;
revoke all on public.club_members,public.club_posts,public.club_challenges from public,anon,authenticated;
-- Never grant SELECT on owner_id to a public/client role.
grant select(id,nickname,bio,state,created_at) on public.club_members to anon,authenticated;
grant insert(nickname,bio),update(nickname,bio),delete on public.club_members to authenticated;
grant select on public.club_posts,public.club_challenges to anon,authenticated;
grant insert(member_id,kind,title,story,ingredients,minutes,difficulty,photo_path,challenge_id,recook_of),delete on public.club_posts to authenticated;

create policy club_member_public on public.club_members for select to anon,authenticated using(state='approved');
create policy club_member_own on public.club_members for select to authenticated
using((select auth.uid())=owner_id and (select kitchen_private.is_verified_email_user()));
create policy club_member_insert on public.club_members for insert to authenticated
with check ((select auth.uid())=owner_id and state='pending' and (select kitchen_private.is_verified_email_user()));
create policy club_member_edit_pending on public.club_members for update to authenticated
using((select auth.uid())=owner_id and state='pending' and (select kitchen_private.is_verified_email_user()))
with check((select auth.uid())=owner_id and state='pending' and (select kitchen_private.is_verified_email_user()));
create policy club_member_delete on public.club_members for delete to authenticated
using((select auth.uid())=owner_id and (select kitchen_private.is_verified_email_user()));

create policy club_challenge_read on public.club_challenges for select to anon,authenticated using(published);
create policy club_post_public on public.club_posts for select to anon,authenticated using(state='approved'
 and exists(select 1 from public.club_members m where m.id=member_id and m.state='approved'));
create policy club_post_own on public.club_posts for select to authenticated
using((select kitchen_private.is_verified_email_user()) and kitchen_private.owns_club_member(member_id));
create policy club_post_submit on public.club_posts for insert to authenticated
with check(state='pending' and (select kitchen_private.is_verified_email_user())
  and kitchen_private.can_submit_club_post(member_id,challenge_id,recook_of));
create policy club_post_delete on public.club_posts for delete to authenticated
using((select kitchen_private.is_verified_email_user()) and kitchen_private.owns_club_member(member_id));

-- Upcoming editorial theme, not a fabricated user post or winner.
insert into public.club_challenges(slug,title,description,opens_at,closes_at,published)
values('ilk-3-malzeme-meydan-okumasi','Üç malzemeyle yaratıcı bir tabak',
'Evdeki üç farklı malzemeyle kendi tabağını oluştur. Fotoğrafını ve kısa püf noktanı paylaş. Katılım, paylaşım özelliği açıldığında başlayacak.',
'2027-01-04 09:00:00+03','2027-01-08 23:59:00+03',true);
commit;
