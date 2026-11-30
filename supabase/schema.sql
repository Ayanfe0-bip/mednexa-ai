-- =====================================================
-- MEDNEXA AI
-- INITIAL USER DATABASE
-- Created by Ayanfe Innovation Labs Limited
-- =====================================================

create extension if not exists pgcrypto;

-- =====================================================
-- USER PROFILES
-- =====================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users(id)
    on delete cascade,

  full_name text,

  avatar_url text,

  phone_number text,

  date_of_birth date,

  gender text check (
    gender is null or gender in (
      'male',
      'female',
      'other',
      'prefer_not_to_say'
    )
  ),

  country text default 'Nigeria',

  timezone text default 'Africa/Lagos',

  onboarding_completed boolean default false
    not null,

  created_at timestamptz default now()
    not null,

  updated_at timestamptz default now()
    not null
);

-- =====================================================
-- AUTOMATIC PROFILE CREATION
-- =====================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (
    id,
    full_name
  )
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name'
  );

  return new;
end;
$$;

drop trigger if exists on_auth_user_created
on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute procedure public.handle_new_user();

-- =====================================================
-- AUTOMATIC UPDATED_AT TIMESTAMP
-- =====================================================

create or replace function public.update_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists update_profiles_updated_at
on public.profiles;

create trigger update_profiles_updated_at
before update on public.profiles
for each row
execute procedure public.update_updated_at();

-- =====================================================
-- ROW LEVEL SECURITY
-- =====================================================

alter table public.profiles
enable row level security;

-- Users can read their own profile.

drop policy if exists "Users can view own profile"
on public.profiles;

create policy "Users can view own profile"
on public.profiles
for select
to authenticated
using (
  (select auth.uid()) = id
);

-- Users can update their own profile.

drop policy if exists "Users can update own profile"
on public.profiles;

create policy "Users can update own profile"
on public.profiles
for update
to authenticated
using (
  (select auth.uid()) = id
)
with check (
  (select auth.uid()) = id
);

-- Users cannot directly insert profiles.
-- The database trigger creates profiles automatically.

-- =====================================================
-- PERMISSIONS
-- =====================================================

grant select, update
on public.profiles
to authenticated;

grant usage on schema public
to authenticated;

-- =====================================================
-- END OF INITIAL MEDNEXA DATABASE
-- =====================================================
