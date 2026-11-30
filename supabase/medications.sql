create table if not exists public.medications (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  medication_name text not null,

  generic_name text,

  dosage text,

  dosage_unit text,

  route text,

  frequency text,

  instructions text,

  prescribed_by text,

  start_date date,

  end_date date,

  reminder_enabled boolean
    not null default false,

  reminder_times jsonb
    not null default '[]'::jsonb,

  status text
    not null default 'active'
    check (
      status in (
        'active',
        'completed',
        'discontinued',
        'paused'
      )
    ),

  notes text,

  created_at timestamptz
    not null default now(),

  updated_at timestamptz
    not null default now()
);

create index if not exists medications_user_idx
on public.medications(user_id);

create index if not exists medications_status_idx
on public.medications(status);

alter table public.medications
enable row level security;

drop policy if exists "Users can view own medications"
on public.medications;

create policy "Users can view own medications"
on public.medications
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can add own medications"
on public.medications;

create policy "Users can add own medications"
on public.medications
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own medications"
on public.medications;

create policy "Users can update own medications"
on public.medications
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own medications"
on public.medications;

create policy "Users can delete own medications"
on public.medications
for delete
to authenticated
using ((select auth.uid()) = user_id);

create or replace function public.update_medications_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists medications_updated_at
on public.medications;

create trigger medications_updated_at
before update on public.medications
for each row
execute procedure public.update_medications_updated_at();

grant select, insert, update, delete
on public.medications
to authenticated;
