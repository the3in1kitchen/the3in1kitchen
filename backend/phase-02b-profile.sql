-- Hosted migration create_verified_kitchen_profiles, applied 2026-12-28.
-- Reproducible schema source; do not apply a second time to the same project.
-- Profile snapshots are private to their email-verified account owner.
begin;

create schema kitchen_private;
revoke all on schema kitchen_private from public, anon, authenticated;
grant usage on schema kitchen_private to authenticated;

create function kitchen_private.is_verified_email_user()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from auth.users
    where id = (select auth.uid())
      and email is not null
      and email_confirmed_at is not null
  );
$$;
revoke all on function kitchen_private.is_verified_email_user() from public, anon, authenticated;
grant execute on function kitchen_private.is_verified_email_user() to authenticated;

-- Use a fixed envelope. Only a closed set of explicitly supported data may be stored.
-- This deliberately does not store passwords, email addresses, auth tokens or photos.
create table public.kitchen_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  snapshot jsonb not null,
  revision bigint not null default 1 check (revision >= 1),
  updated_at timestamptz not null default now(),
  constraint kitchen_profile_snapshot_size check (octet_length(snapshot::text) <= 1048576),
  constraint kitchen_profile_snapshot_shape check (
    case when jsonb_typeof(snapshot) = 'object' then
      snapshot ?& array['favorites','plan','cooked','dietPreferences','excludedIngredients','drafts','nickname']
      and snapshot - array['favorites','plan','cooked','dietPreferences','excludedIngredients','drafts','nickname'] = '{}'::jsonb
      and jsonb_typeof(snapshot->'favorites') = 'array'
      and jsonb_typeof(snapshot->'cooked') = 'object'
      and jsonb_typeof(snapshot->'dietPreferences') = 'array'
      and jsonb_typeof(snapshot->'excludedIngredients') = 'array'
      and jsonb_typeof(snapshot->'nickname') = 'string'
      and char_length(snapshot->>'nickname') <= 40
      and case when jsonb_typeof(snapshot->'plan') = 'array'
           then jsonb_array_length(snapshot->'plan') = 7 else false end
      and case when jsonb_typeof(snapshot->'drafts') = 'array'
           then jsonb_array_length(snapshot->'drafts') <= 50 else false end
    else false end
  )
);

create function kitchen_private.bump_profile_revision()
returns trigger language plpgsql
set search_path = ''
as $$
begin
  new.revision := old.revision + 1;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function kitchen_private.bump_profile_revision() from public, anon, authenticated;

create trigger kitchen_profile_revision
before update on public.kitchen_profiles
for each row execute function kitchen_private.bump_profile_revision();

revoke all on public.kitchen_profiles from public, anon, authenticated;
grant select, delete on public.kitchen_profiles to authenticated;
grant insert (user_id, snapshot), update (snapshot) on public.kitchen_profiles to authenticated;
alter table public.kitchen_profiles enable row level security;

create policy kitchen_profile_read on public.kitchen_profiles
for select to authenticated using (
 (select auth.uid()) = user_id and (select kitchen_private.is_verified_email_user())
);
create policy kitchen_profile_insert on public.kitchen_profiles
for insert to authenticated with check (
 (select auth.uid()) = user_id and (select kitchen_private.is_verified_email_user())
);
create policy kitchen_profile_update on public.kitchen_profiles
for update to authenticated using (
 (select auth.uid()) = user_id and (select kitchen_private.is_verified_email_user())
) with check (
 (select auth.uid()) = user_id and (select kitchen_private.is_verified_email_user())
);
create policy kitchen_profile_delete on public.kitchen_profiles
for delete to authenticated using (
 (select auth.uid()) = user_id and (select kitchen_private.is_verified_email_user())
);
commit;
