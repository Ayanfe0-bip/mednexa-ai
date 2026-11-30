create table if not exists public.medical_knowledge (
  id uuid primary key default gen_random_uuid(),

  title text not null,

  slug text not null unique,

  category text not null
    check (
      category in (
        'disease',
        'condition',
        'symptom',
        'medication',
        'procedure',
        'prevention',
        'herbal_medicine',
        'health_topic',
        'emergency'
      )
    ),

  body_system text,

  summary text,

  description text,

  causes text[] default '{}',

  risk_factors text[] default '{}',

  symptoms text[] default '{}',

  warning_signs text[] default '{}',

  prevention text[] default '{}',

  treatment_information text,

  medication_information text,

  possible_complications text[] default '{}',

  severity_level text
    check (
      severity_level is null
      or severity_level in (
        'low',
        'moderate',
        'high',
        'critical'
      )
    ),

  urgency_level text
    check (
      urgency_level is null
      or urgency_level in (
        'routine',
        'soon',
        'urgent',
        'emergency'
      )
    ),

  evidence_level text
    check (
      evidence_level is null
      or evidence_level in (
        'high',
        'moderate',
        'limited',
        'insufficient',
        'traditional_use'
      )
    ),

  traditional_use text,

  safety_information text,

  drug_interactions text,

  dosage_uncertainty text,

  references jsonb
    not null default '[]'::jsonb,

  reviewed_by text,

  reviewed_at timestamptz,

  review_status text
    not null default 'draft'
    check (
      review_status in (
        'draft',
        'under_review',
        'approved',
        'rejected'
      )
    ),

  published boolean
    not null default false,

  created_at timestamptz
    not null default now(),

  updated_at timestamptz
    not null default now()
);

create index if not exists medical_knowledge_category_idx
on public.medical_knowledge(category);

create index if not exists medical_knowledge_system_idx
on public.medical_knowledge(body_system);

create index if not exists medical_knowledge_published_idx
on public.medical_knowledge(published);

create index if not exists medical_knowledge_search_idx
on public.medical_knowledge
using gin (
  to_tsvector(
    'english',
    coalesce(title, '') || ' ' ||
    coalesce(summary, '') || ' ' ||
    coalesce(description, '')
  )
);

alter table public.medical_knowledge
enable row level security;

drop policy if exists "Public can read approved medical knowledge"
on public.medical_knowledge;

create policy "Public can read approved medical knowledge"
on public.medical_knowledge
for select
to anon, authenticated
using (
  published = true
  and review_status = 'approved'
);

grant select
on public.medical_knowledge
to anon, authenticated;

create or replace function public.update_medical_knowledge_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists medical_knowledge_updated_at
on public.medical_knowledge;

create trigger medical_knowledge_updated_at
before update on public.medical_knowledge
for each row
execute procedure public.update_medical_knowledge_updated_at();
