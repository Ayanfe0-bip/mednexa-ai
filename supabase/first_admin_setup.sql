-- MedNexa AI: First Administrator Setup
-- Run this only from the trusted Supabase SQL Editor.

do $$
declare
  founder_email text := 'REPLACE_WITH_YOUR_REGISTERED_EMAIL';
  founder_id uuid;
begin

  select id
  into founder_id
  from auth.users
  where lower(email) = lower(founder_email)
  limit 1;

  if founder_id is null then
    raise exception
      'No registered account found for the supplied email.';
  end if;

  insert into public.user_roles (
    user_id,
    role
  )
  values (
    founder_id,
    'admin'
  )
  on conflict (user_id, role)
  do nothing;

  raise notice
    'MedNexa AI administrator role assigned successfully.';

end $$;
