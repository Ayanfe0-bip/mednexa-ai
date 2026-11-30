create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  role text not null
    check (
      role in (
        'admin',
        'medical_reviewer',
        'healthcare_professional',
        'user'
      )
    ),

  created_at timestamptz
    not null default now(),

  unique(user_id, role)
);

create index if not exists user_roles_user_idx
on public.user_roles(user_id);

create index if not exists user_roles_role_idx
on public.user_roles(role);

alter table public.user_roles
enable row level security;


-- Users may view their own assigned roles.

drop policy if exists "Users can view own roles"
on public.user_roles;

create policy "Users can view own roles"
on public.user_roles
for select
to authenticated
using (
  (select auth.uid()) = user_id
);


-- No browser-based role creation or modification.

revoke insert, update, delete
on public.user_roles
from anon, authenticated;


-- Secure role verification function.

create or replace function public.has_mednexa_role(
  required_role text
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role = required_role
  );
$$;

revoke all
on function public.has_mednexa_role(text)
from public;

grant execute
on function public.has_mednexa_role(text)
to authenticated;


-- Only administrators can manage medical knowledge.

drop policy if exists "Administrators manage medical knowledge"
on public.medical_knowledge;

create policy "Administrators manage medical knowledge"
on public.medical_knowledge
for all
to authenticated
using (
  (select public.has_mednexa_role('admin'))
)
with check (
  (select public.has_mednexa_role('admin'))
);
