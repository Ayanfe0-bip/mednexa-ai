create table if not exists public.health_goals (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  title text not null,

  description text,

  category text not null
    check (
      category in (
        'weight',
        'water',
        'exercise',
        'sleep',
        'blood_pressure',
        'blood_glucose',
        'nutrition',
        'wellness',
        'other'
      )
    ),

  target_value numeric,

  current_value numeric,

  unit text,

  start_date date,

  target_date date,

  status text not null default 'active'
    check (
      status in (
        'active',
        'completed',
        'paused',
        'cancelled'
      )
    ),

  notes text,

  created_at timestamptz
    not null default now(),

  updated_at timestamptz
    not null default now()
);

create index if not exists health_goals_user_idx
on public.health_goals(user_id);

create index if not exists health_goals_status_idx
on public.health_goals(status);

alter table public.health_goals
enable row level security;

drop policy if exists "Users can view own health goals"
on public.health_goals;

create policy "Users can view own health goals"
on public.health_goals
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can create own health goals"
on public.health_goals;

create policy "Users can create own health goals"
on public.health_goals
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own health goals"
on public.health_goals;

create policy "Users can update own health goals"
on public.health_goals
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own health goals"
on public.health_goals;

create policy "Users can delete own health goals"
on public.health_goals
for delete
to authenticated
using ((select auth.uid()) = user_id);

drop trigger if exists health_goals_updated_at
on public.health_goals;

create trigger health_goals_updated_at
before update on public.health_goals
for each row
execute procedure public.update_updated_at();

grant select, insert, update, delete
on public.health_goals
to authenticated;
