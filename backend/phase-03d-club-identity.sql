-- Add a narrowly scoped, invoker-rights RPC; leave the existing policies unchanged.
begin;
create function public.my_club_member()
returns table(id uuid,nickname text,bio text,state text,created_at timestamptz)
language sql stable security invoker set search_path=''
as $$
  select m.id,m.nickname,m.bio,m.state,m.created_at
  from public.club_members m
  where (select kitchen_private.is_verified_email_user())
    and kitchen_private.owns_club_member(m.id);
$$;
revoke all on function public.my_club_member() from public,anon,authenticated;
grant execute on function public.my_club_member() to authenticated;
commit;
