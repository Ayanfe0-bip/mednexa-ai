create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  appointment_title text not null,

  healthcare_provider text,

  specialty text,

  facility_name text,

  facility_address text,

  appointment_type text
    not null default 'consultation'
    check (
      appointment_type in (
        'consultation',
        'follow_up',
        'laboratory',
        'imaging',
        'vaccination',
        'screening',
        'other'
      )
    ),

  appointment_date timestamptz not null,

  duration_minutes integer
    check (
      duration_minutes is null
      or duration_minutes between 5 and 600
    ),

  status text
    not null default 'scheduled'
    check (
      status in (
        'scheduled',
        'completed',
        'cancelled',
        'rescheduled',
        'missed'
      )
    ),

  reminder_enabled boolean
    not null default true,

  reminder_minutes integer
    not null default 60
    check (
      reminder_minutes between 0 and 10080
    ),

  consultation_notes text,

  follow_up_date date,

  created_at timestamptz
    not null default now(),

  updated_at timestamptz
    not null default now()
);

create index if not exists appointments_user_idx
on public.appointments(user_id);

create index if not exists appointments_date_idx
on public.appointments(appointment_date);

create index if not exists appointments_status_idx
on public.appointments(status);

alter table public.appointments
enable row level security;

drop policy if exists "Users can view own appointments"
on public.appointments;

create policy "Users can view own appointments"
on public.appointments
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can create own appointments"
on public.appointments;

create policy "Users can create own appointments"
on public.appointments
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own appointments"
on public.appointments;

create policy "Users can update own appointments"
on public.appointments
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own appointments"
on public.appointments;

create policy "Users can delete own appointments"
on public.appointments
for delete
to authenticated
using ((select auth.uid()) = user_id);

drop trigger if exists appointments_updated_at
on public.appointments;

create trigger appointments_updated_at
before update on public.appointments
for each row
execute procedure public.update_updated_at();

grant select, insert, update, delete
on public.appointments
to authenticated;
