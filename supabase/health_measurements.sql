create table if not exists public.health_measurements (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  measurement_type text not null
    check (
      measurement_type in (
        'blood_pressure',
        'heart_rate',
        'blood_glucose',
        'body_temperature',
        'oxygen_saturation',
        'body_weight',
        'respiratory_rate',
        'height',
        'other'
      )
    ),

  value numeric,
  secondary_value numeric,

  unit text not null,

  measured_at timestamptz
    not null default now(),

  measurement_source text
    check (
      measurement_source is null
      or measurement_source in (
        'manual',
        'medical_device',
        'laboratory',
        'imported'
      )
    ),

  notes text,

  metadata jsonb
    not null default '{}'::jsonb,

  created_at timestamptz
    not null default now()
);

create index if not exists health_measurements_user_idx
on public.health_measurements(user_id);

create index if not exists health_measurements_date_idx
on public.health_measurements(measured_at desc);

create index if not exists health_measurements_type_idx
on public.health_measurements(measurement_type);

alter table public.health_measurements
enable row level security;

drop policy if exists "Users can view own measurements"
on public.health_measurements;

create policy "Users can view own measurements"
on public.health_measurements
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can add own measurements"
on public.health_measurements;

create policy "Users can add own measurements"
on public.health_measurements
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own measurements"
on public.health_measurements;

create policy "Users can update own measurements"
on public.health_measurements
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own measurements"
on public.health_measurements;

create policy "Users can delete own measurements"
on public.health_measurements
for delete
to authenticated
using ((select auth.uid()) = user_id);

grant select, insert, update, delete
on public.health_measurements
to authenticated;
