-- Prevent direct browser insertion of AI messages.
-- Trusted server-side services will handle message creation.

drop policy if exists "Users can create own messages"
on public.ai_messages;


-- Keep conversation timestamps updated when messages arrive.

create or replace function public.update_conversation_activity()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.ai_conversations
  set updated_at = now()
  where id = new.conversation_id
    and user_id = new.user_id;

  return new;
end;
$$;

drop trigger if exists ai_message_activity
on public.ai_messages;

create trigger ai_message_activity
after insert on public.ai_messages
for each row
execute procedure public.update_conversation_activity();


-- Add an index for efficient conversation ownership checks.

create index if not exists ai_messages_conversation_owner_idx
on public.ai_messages(conversation_id, user_id);


-- Ensure authenticated users cannot update AI messages directly.

revoke update on public.ai_messages
from authenticated;
