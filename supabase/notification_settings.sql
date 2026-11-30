create table if not exists public.notification_preferences (
  user_id uuid primary key
    references auth.users(id)
    on delete cascade,

  medication_reminders boolean
    not null default true,

  pregnancy_updates boolean
    not null default true,

  appointment_reminders boolean
    not null default true,

  health_alerts boolean
    not null default true,

  wellness_reminders boolean
    not null default true,

  report_notifications boolean
    not null default true,

  push_notifications boolean
    not null default true,

  email_notifications boolean
    not null default false,

  quiet_hours_enabled boolean
    not null default false,

  quiet_hours_start time,

  quiet_hours_end time,

  timezone text
    not null default 'Africa/Lagos',

  created_at timestamptz
    not null default now(),

  updated_at timestamptz
    not null default now()
);

create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  endpoint text not null unique,

  p256dh_key text not null,

  auth_key text not null,

  expiration_time timestamptz,

  device_name text,

  last_used_at timestamptz,

  created_at timestamptz
    not null default now()
);

create index if not exists push_subscriptions_user_idx
on public.push_subscriptions(user_id);

alter table public.notification_preferences
enable row level security;

alter table public.push_subscriptions
enable row level security;

drop policy if exists "Users can view own notification preferences"
on public.notification_preferences;

create policy "Users can view own notification preferences"
on public.notification_preferences
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can create own notification preferences"
on public.notification_preferences;

create policy "Users can create own notification preferences"
on public.notification_preferences
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own notification preferences"
on public.notification_preferences;

create policy "Users can update own notification preferences"
on public.notification_preferences
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can view own push subscriptions"
on public.push_subscriptions;

create policy "Users can view own push subscriptions"
on public.push_subscriptions
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can add own push subscriptions"
on public.push_subscriptions;

create policy "Users can add own push subscriptions"
on public.push_subscriptions
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own push subscriptions"
on public.push_subscriptions;

create policy "Users can update own push subscriptions"
on public.push_subscriptions
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own push subscriptions"
on public.push_subscriptions;

create policy "Users can delete own push subscriptions"
on public.push_subscriptions
for delete
to authenticated
using ((select auth.uid()) = user_id);

drop trigger if exists notification_preferences_updated_at
on public.notification_preferences;

create trigger notification_preferences_updated_at
before update on public.notification_preferences
for each row
execute procedure public.update_updated_at();

grant select, insert, update
on public.notification_preferences
to authenticated;

grant select, insert, update, delete
on public.push_subscriptions
to authenticated;
