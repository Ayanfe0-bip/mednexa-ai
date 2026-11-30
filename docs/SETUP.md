# MedNexa AI — Setup Guide

Created by Ayanfe Innovation Labs Limited.

## 1. Project Overview

MedNexa AI is an intelligent healthcare platform
for medical education, health information,
personal health tracking and AI assistance.

Tagline: Intelligent Healthcare. Better Living.

## 2. Technology Stack

- Next.js 15
- React 19
- TypeScript
- Supabase Authentication
- Supabase PostgreSQL
- Supabase Storage
- Framer Motion
- Recharts
- Lucide React

## 3. Environment Variables

Copy the variables in `.env.example`.

Configure the actual values in your local
environment or Vercel project settings.

Required Supabase variables:

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY

Server-only secrets:

- SUPABASE_SERVICE_ROLE_KEY
- GEMINI_API_KEY
- GROQ_API_KEY

Never expose server-only secrets in browser code.

## 4. Database Migration Order

Run these SQL files in the Supabase SQL Editor
in the following order:

1. schema.sql
2. medical_records.sql
3. health_measurements.sql
4. medications.sql
5. pregnancy_records.sql
6. medical_knowledge.sql
7. notifications.sql
8. ai_conversations.sql
9. symptom_assessments.sql
10. appointments.sql
11. health_goals.sql
12. notification_settings.sql
13. storage.sql
14. ai_security.sql
15. user_roles.sql

Review each migration before executing it.

Do not run migrations repeatedly without checking
whether they are safe to rerun.

## 5. First Administrator

After creating and confirming the founder's account:

1. Open Supabase SQL Editor.
2. Open first_admin_setup.sql.
3. Replace the email placeholder with the
   founder's registered email.
4. Execute the SQL.
5. Verify the assigned administrator role.

Do not expose administrator privileges
through public registration.

## 6. Medical Safety

MedNexa AI provides health education and
health information support.

It must not:

- Claim to replace a qualified doctor.
- Automatically prescribe medication.
- Present unverified readings as real measurements.
- Present AI-generated conclusions as confirmed diagnoses.

Medical knowledge must undergo qualified
review before publication.

Emergency symptoms must receive appropriate
urgent-care guidance.

## 7. Security

- Keep API keys server-side.
- Enable Row Level Security on user data.
- Restrict access to medical records.
- Protect administrator permissions.
- Use private storage for medical documents.
- Collect only necessary personal information.

## 8. Development Status

The project is being developed in stages.

Database migrations, authentication,
medical knowledge, AI services and
health monitoring features must be tested
before production release.

---

Created by Ayanfe Innovation Labs Limited.
