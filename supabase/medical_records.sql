create table if not exists public.medical_records (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  record_type text not null
    check (
      record_type in (
        'medical_history',
        'diagnosis',
        'laboratory_result',
        'prescription',
        'allergy',
        'vaccination',
        'surgery',
        'hospital_visit',
        'imaging',
        'other'
      )
    ),

  title text not null,
  description text,

  record_date date,
  healthcare_provider text,
  facility_name text,

  file_path text,

  metadata jsonb default '{}'::jsonb,

  created_at timestamptz
    not null default now(),

  updated_at timestamptz
    not null default now()
);

create index if not exists medical_records_user_id_idx
on public.medical_records(user_id);

create index if not exists medical_records_record_date_idx
on public.medical_records(record_date desc);

create index if not exists medical_records_type_idx
on public.medical_records(record_type);

alter table public.medical_records
enable row level security;

drop policy if exists "Users can view own medical records"
on public.medical_records;

create policy "Users can view own medical records"
on public.medical_records
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can add own medical records"
on public.medical_records;

create policy "Users can add own medical records"
on public.medical_records
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own medical records"
on public.medical_records;

create policy "Users can update own medical records"
on public.medical_records
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own medical records"
on public.medical_records;

create policy "Users can delete own medical records"
on public.medical_records
for delete
to authenticated
using ((select auth.uid()) = user_id);

drop trigger if exists update_medical_records_updated_at
on public.medical_records;

create trigger update_medical_records_updated_at
before update on public.medical_records
for each row
execute procedure public.update_updated_at();

grant select, insert, update, delete
on public.medical_records
to authenticated;
