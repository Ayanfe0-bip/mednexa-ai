-- =====================================================
-- MEDNEXA AI
-- MEDICAL REVIEW WORKFLOW
-- Created by Ayanfe Innovation Labs Limited
-- =====================================================

-- 1. MEDICAL REVIEW HISTORY TABLE

create table if not exists public.medical_knowledge_reviews (
  id uuid primary key default gen_random_uuid(),

  article_id uuid not null
    references public.medical_knowledge(id)
    on delete cascade,

  reviewer_id uuid not null
    references auth.users(id)
    on delete restrict,

  decision text not null
    check (
      decision in (
        'approved',
        'changes_requested',
        'rejected'
      )
    ),

  review_notes text,

  created_at timestamptz
    not null default now()
);


-- 2. INDEXES

create index if not exists
medical_reviews_article_idx
on public.medical_knowledge_reviews(article_id);

create index if not exists
medical_reviews_reviewer_idx
on public.medical_knowledge_reviews(reviewer_id);

create index if not exists
medical_reviews_created_idx
on public.medical_knowledge_reviews(created_at desc);


-- 3. ENABLE ROW LEVEL SECURITY

alter table public.medical_knowledge_reviews
enable row level security;


-- 4. REVIEWERS CAN READ THEIR OWN REVIEWS

drop policy if exists
"Reviewers can read own review history"
on public.medical_knowledge_reviews;

create policy
"Reviewers can read own review history"
on public.medical_knowledge_reviews
for select
to authenticated
using (
  reviewer_id = (select auth.uid())
  or
  (select public.has_mednexa_role('admin'))
);


-- 5. REVIEWERS CAN ACCESS UNPUBLISHED ARTICLES

drop policy if exists
"Medical reviewers can read unpublished articles"
on public.medical_knowledge;

create policy
"Medical reviewers can read unpublished articles"
on public.medical_knowledge
for select
to authenticated
using (
  (
    select public.has_mednexa_role('medical_reviewer')
  )
  or
  (
    select public.has_mednexa_role('admin')
  )
);


-- 6. PREVENT DIRECT REVIEW HISTORY WRITES

revoke insert, update, delete
on public.medical_knowledge_reviews
from anon, authenticated;


-- 7. SUBMIT MEDICAL REVIEW FUNCTION

create or replace function
public.submit_medical_knowledge_review(
  p_article_id uuid,
  p_decision text,
  p_review_notes text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid;
  review_id uuid;
  mapped_status text;
begin

  current_user_id := auth.uid();

  if current_user_id is null then
    raise exception 'Authentication required.';
  end if;

  if not (
    public.has_mednexa_role('medical_reviewer')
    or
    public.has_mednexa_role('admin')
  ) then
    raise exception 'Medical reviewer permission required.';
  end if;

  if p_decision not in (
    'approved',
    'changes_requested',
    'rejected'
  ) then
    raise exception 'Invalid review decision.';
  end if;

  if p_review_notes is not null
     and char_length(p_review_notes) > 5000 then
    raise exception 'Review notes exceed the allowed length.';
  end if;

  -- Prevent reviewing a nonexistent article.

  perform 1
  from public.medical_knowledge
  where id = p_article_id
  for update;

  if not found then
    raise exception 'Medical article not found.';
  end if;

  -- Translate review decisions into article status.

  mapped_status := case
    when p_decision = 'approved'
      then 'approved'
    when p_decision = 'changes_requested'
      then 'under_review'
    when p_decision = 'rejected'
      then 'rejected'
  end;

  -- Record the review decision.

  insert into public.medical_knowledge_reviews (
    article_id,
    reviewer_id,
    decision,
    review_notes
  )
  values (
    p_article_id,
    current_user_id,
    p_decision,
    p_review_notes
  )
  returning id into review_id;

  -- Update review status.
  -- Approval does NOT publish the article.

  update public.medical_knowledge
  set
    review_status = mapped_status,
    reviewed_by = current_user_id::text,
    reviewed_at = now(),
    published = false
  where id = p_article_id;

  return review_id;

end;
$$;


-- 8. ADMINISTRATOR PUBLISHING FUNCTION

create or replace function
public.publish_medical_knowledge(
  p_article_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin

  if auth.uid() is null then
    raise exception 'Authentication required.';
  end if;

  if not public.has_mednexa_role('admin') then
    raise exception 'Administrator permission required.';
  end if;

  update public.medical_knowledge
  set published = true
  where id = p_article_id
    and review_status = 'approved';

  if not found then
    raise exception
      'Article must be approved before publication.';
  end if;

  return true;

end;
$$;


-- 9. ADMINISTRATOR UNPUBLISHING FUNCTION

create or replace function
public.unpublish_medical_knowledge(
  p_article_id uuid
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin

  if auth.uid() is null then
    raise exception 'Authentication required.';
  end if;

  if not public.has_mednexa_role('admin') then
    raise exception 'Administrator permission required.';
  end if;

  update public.medical_knowledge
  set published = false
  where id = p_article_id;

  if not found then
    raise exception 'Medical article not found.';
  end if;

  return true;

end;
$$;


-- 10. FUNCTION PERMISSIONS

revoke all on function
public.submit_medical_knowledge_review(uuid, text, text)
from public;

revoke all on function
public.publish_medical_knowledge(uuid)
from public;

revoke all on function
public.unpublish_medical_knowledge(uuid)
from public;


grant execute on function
public.submit_medical_knowledge_review(uuid, text, text)
to authenticated;

grant execute on function
public.publish_medical_knowledge(uuid)
to authenticated;

grant execute on function
public.unpublish_medical_knowledge(uuid)
to authenticated;


-- =====================================================
-- MEDICAL REVIEW WORKFLOW CREATED
-- =====================================================
