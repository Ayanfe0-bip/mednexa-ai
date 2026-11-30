create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  title text not null default 'New conversation',

  status text not null default 'active'
    check (
      status in (
        'active',
        'archived'
      )
    ),

  created_at timestamptz
    not null default now(),

  updated_at timestamptz
    not null default now()
);

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),

  conversation_id uuid not null
    references public.ai_conversations(id)
    on delete cascade,

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  role text not null
    check (
      role in (
        'user',
        'assistant'
      )
    ),

  content text not null,

  model_name text,

  safety_flag boolean
    not null default false,

  created_at timestamptz
    not null default now()
);

create index if not exists ai_conversations_user_idx
on public.ai_conversations(user_id);

create index if not exists ai_conversations_updated_idx
on public.ai_conversations(updated_at desc);

create index if not exists ai_messages_conversation_idx
on public.ai_messages(conversation_id, created_at);

create index if not exists ai_messages_user_idx
on public.ai_messages(user_id);

alter table public.ai_conversations
enable row level security;

alter table public.ai_messages
enable row level security;

drop policy if exists "Users can view own conversations"
on public.ai_conversations;

create policy "Users can view own conversations"
on public.ai_conversations
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can create own conversations"
on public.ai_conversations;

create policy "Users can create own conversations"
on public.ai_conversations
for insert
to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own conversations"
on public.ai_conversations;

create policy "Users can update own conversations"
on public.ai_conversations
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own conversations"
on public.ai_conversations;

create policy "Users can delete own conversations"
on public.ai_conversations
for delete
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can view own messages"
on public.ai_messages;

create policy "Users can view own messages"
on public.ai_messages
for select
to authenticated
using (
  (select auth.uid()) = user_id
  and exists (
    select 1
    from public.ai_conversations c
    where c.id = conversation_id
    and c.user_id = (select auth.uid())
  )
);

drop policy if exists "Users can create own messages"
on public.ai_messages;

create policy "Users can create own messages"
on public.ai_messages
for insert
to authenticated
with check (
  (select auth.uid()) = user_id
  and exists (
    select 1
    from public.ai_conversations c
    where c.id = conversation_id
    and c.user_id = (select auth.uid())
  )
);

drop policy if exists "Users can delete own messages"
on public.ai_messages;

create policy "Users can delete own messages"
on public.ai_messages
for delete
to authenticated
using (
  (select auth.uid()) = user_id
  and exists (
    select 1
    from public.ai_conversations c
    where c.id = conversation_id
    and c.user_id = (select auth.uid())
  )
);

grant select, insert, update, delete
on public.ai_conversations
to authenticated;

grant select, insert, delete
on public.ai_messages
to authenticated;
