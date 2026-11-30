create table if not exists public.symptom_assessments (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null
    references auth.users(id)
    on delete cascade,

  chief_complaint text not null,

  symptoms text[] not null default '{}',

  affected_body_areas text[] not null default '{}',

  symptom_duration text,

  severity_level text
    check (
      severity_level is null
      or severity_level in (
        'mild',
        'moderate',
        'severe',
        'very_severe'
      )
    ),

  additional_information text,

  medical_history_context jsonb
    not null default '{}'::jsonb,

  assessment_status text
    not null default 'pending'
    check (
      assessment_status in (
        'pending',
        'processing',
        'completed',
        'failed'
      )
    ),

  ai_assessment text,

  possible_explanations jsonb
    not null default '[]'::jsonb,

  recommended_urgency text
    check (
      recommended_urgency is null
      or recommended_urgency in (
        'self_care_information',
        'routine_care',
        'prompt_medical_review',
        'urgent_care',
        'emergency'
      )
    ),

  safety_warnings text[] default '{}',

  model_name text,

  disclaimer text
    not null default
    'This assessment provides educational information and is not a medical diagnosis or a substitute for professional medical care.',

  created_at timestamptz
    not null default now(),

  completed_at timestamptz
);

create index if not exists symptom_assessments_user_idx
on public.symptom_assessments(user_id);

create index if not exists symptom_assessments_date_idx
on public.symptom_assessments(created_at desc);

create index if not exists symptom_assessments_status_idx
on public.symptom_assessments(assessment_status);

alter table public.symptom_assessments
enable row level security;

drop policy if exists "Users can view own assessments"
on public.symptom_assessments;

create policy "Users can view own assessments"
on public.symptom_assessments
for select
to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own assessments"
on public.symptom_assessments;

create policy "Users can delete own assessments"
on public.symptom_assessments
for delete
to authenticated
using ((select auth.uid()) = user_id);

grant select, delete
on public.symptom_assessments
to authenticated;
