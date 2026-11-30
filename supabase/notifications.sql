create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  title text not null,

  message text not null,

  notification_type text not null
    check (
      notification_type in (
        'medication',
        'pregnancy',
        'appointment',
        'health_reminder',
        'medical_report',
        'health_alert',
        'system',
        'other'
      )
    ),

  priority text
    not null default 'normal'
    check (
      priority in (
        'low',
        'normal',
        'high',
        'urgent'
      )
    ),

  is_read boolean
    not null default false,

  action_url text,

  scheduled_for timestamptz,

  delivered_at timestamptz,

  created_at timestamptz
    not null default now()
);

create index if not exists notifications_user_idx
on public.notifications(user_id);

create index if not exists notifications_unread_idx
on public.notifications(user_id, is_read);

create index if not exists notifications_scheduled_idx
on public.notifications(scheduled_for);

alter table public.notifications
enable row level security;

drop policy if exists "Users can view own notifications"
on public.notifications;

create policy "Users can view own notifications"
on public.notifications
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can update own notifications"
on public.notifications;

create policy "Users can update own notifications"
on public.notifications
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own notifications"
on public.notifications;

create policy "Users can delete own notifications"
on public.notifications
for delete
to authenticated
using ((select auth.uid()) = user_id);

grant select, update, delete
on public.notifications
to authenticated;
