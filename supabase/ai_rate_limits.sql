-- MedNexa AI: AI request rate limiting

create table if not exists public.ai_rate_limits (
  user_id uuid primary key
    references auth.users(id)
    on delete cascade,

  window_started_at timestamptz
    not null default now(),

  request_count integer
    not null default 0
    check (request_count >= 0)
);

alter table public.ai_rate_limits
enable row level security;

-- No direct browser access.

revoke all on public.ai_rate_limits
from anon, authenticated;


-- Atomically consume an AI request allowance.

create or replace function public.consume_ai_chat_quota(
  max_requests integer,
  window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid;
  allowed boolean;
begin

  current_user_id := auth.uid();

  if current_user_id is null then
    return false;
  end if;

  if max_requests < 1
     or max_requests > 100
     or window_seconds < 1
     or window_seconds > 3600 then
    raise exception 'Invalid rate limit configuration.';
  end if;

  insert into public.ai_rate_limits (
    user_id,
    window_started_at,
    request_count
  )
  values (
    current_user_id,
    pg_catalog.clock_timestamp(),
    1
  )
  on conflict (user_id)
  do update set

    window_started_at =
      case
        when public.ai_rate_limits.window_started_at
          <= pg_catalog.clock_timestamp()
             - pg_catalog.make_interval(secs => window_seconds)
        then pg_catalog.clock_timestamp()
        else public.ai_rate_limits.window_started_at
      end,

    request_count =
      case
        when public.ai_rate_limits.window_started_at
          <= pg_catalog.clock_timestamp()
             - pg_catalog.make_interval(secs => window_seconds)
        then 1
        else public.ai_rate_limits.request_count + 1
      end

  returning request_count <= max_requests
  into allowed;

  return allowed;

end;
$$;


revoke all
on function public.consume_ai_chat_quota(integer, integer)
from public, anon;

grant execute
on function public.consume_ai_chat_quota(integer, integer)
to authenticated;
