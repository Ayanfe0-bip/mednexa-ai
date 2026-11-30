create table if not exists public.pregnancy_records (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  pregnancy_status text
    not null default 'active'
    check (
      pregnancy_status in (
        'active',
        'completed',
        'ended',
        'archived'
      )
    ),

  last_menstrual_period date,

  estimated_due_date date,

  conception_date date,

  pregnancy_start_date date,

  cycle_length_days integer
    check (
      cycle_length_days is null
      or cycle_length_days between 20 and 45
    ),

  ultrasound_date date,

  ultrasound_gestational_weeks integer
    check (
      ultrasound_gestational_weeks is null
      or ultrasound_gestational_weeks between 1 and 45
    ),

  ultrasound_gestational_days integer
    check (
      ultrasound_gestational_days is null
      or ultrasound_gestational_days between 0 and 6
    ),

  healthcare_provider text,

  healthcare_facility text,

  notes text,

  created_at timestamptz
    not null default now(),

  updated_at timestamptz
    not null default now()
);

create index if not exists pregnancy_records_user_idx
on public.pregnancy_records(user_id);

create index if not exists pregnancy_records_status_idx
on public.pregnancy_records(pregnancy_status);

alter table public.pregnancy_records
enable row level security;

drop policy if exists "Users can view own pregnancy records"
on public.pregnancy_records;

create policy "Users can view own pregnancy records"
on public.pregnancy_records
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can add own pregnancy records"
on public.pregnancy_records;

create policy "Users can add own pregnancy records"
on public.pregnancy_records
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own pregnancy records"
on public.pregnancy_records;

create policy "Users can update own pregnancy records"
on public.pregnancy_records
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own pregnancy records"
on public.pregnancy_records;

create policy "Users can delete own pregnancy records"
on public.pregnancy_records
for delete
to authenticated
using ((select auth.uid()) = user_id);

create or replace function public.update_pregnancy_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists pregnancy_records_updated_at
on public.pregnancy_records;

create trigger pregnancy_records_updated_at
before update on public.pregnancy_records
for each row
execute procedure public.update_pregnancy_updated_at();

grant select, insert, update, delete
on public.pregnancy_records
to authenticated;
