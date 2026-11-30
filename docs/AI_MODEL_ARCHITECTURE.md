MedNexa AI — AI Model Architecture

Company: Ayanfe Innovation Labs Limited
Product: MedNexa AI
Tagline: Intelligent Healthcare. Better Living.

1. Architecture Overview

MedNexa AI will use a multi-model AI architecture.

Instead of depending on one AI model for everything, the platform will assign different responsibilities to specialized AI services.

The architecture will prioritize:

- Medical information accuracy.
- Patient safety.
- Reliable knowledge retrieval.
- Privacy and data protection.
- Fast response times.
- Free-tier and open-source technologies where practical.
- Provider independence.

2. Primary AI Models

A. Google Gemini

Primary responsibilities:

- Health education conversations.
- Understanding user questions.
- Medical document explanation.
- Medical image understanding.
- Pregnancy test image interpretation.
- Summarizing medical information.
- Explaining laboratory reports.

Gemini must not independently confirm diagnoses or prescribe medications.

B. Groq

Secondary AI inference provider.

Responsibilities:

- Fast conversational responses.
- Secondary model processing.
- Summarization.
- Classification.
- Backup inference when available.

The application must support alternative models because model availability and rate limits can change.

C. Cloudflare Workers AI

Responsibilities:

- Additional image and vision processing.
- Supporting AI classification.
- Embedding generation where suitable models are available.
- Other lightweight AI operations.

D. BGE-M3

Medical knowledge retrieval and semantic search.

Responsibilities:

- Converting medical knowledge into embeddings.
- Finding relevant medical information.
- Matching questions with relevant medical documents.
- Supporting retrieval-augmented generation.

Embeddings must be generated using a compatible model and stored with the appropriate vector dimensions.

E. Llama Guard

Safety classification layer where supported.

Responsibilities:

- Identifying potentially unsafe requests.
- Detecting dangerous medical instructions.
- Supporting AI response safety checks.

It is an additional safety layer, not a replacement for medical review or application-level safeguards.

3. AI Processing Architecture

The intended request flow is:

1. User submits a question.
2. Backend authenticates the user.
3. Input is checked for safety and sensitive information.
4. Relevant medical knowledge is retrieved from Supabase.
5. The appropriate AI provider is selected.
6. Retrieved knowledge is supplied as context.
7. The AI generates an informational response.
8. Output passes safety checks.
9. Emergency warning signs receive appropriate escalation guidance.
10. The response is returned to the user.
11. Conversation history is stored securely.

4. Medical Knowledge Retrieval

Supabase PostgreSQL will store the medical knowledge base.

The platform will use pgvector for semantic retrieval when configured.

The retrieval system should prioritize:

- Approved medical content.
- Relevant medical references.
- Current review dates.
- Appropriate disease categories.
- Severity information.
- Medication safety information.

Unreviewed content must never be treated as approved medical guidance.

5. Provider Selection and Failover

The AI backend must use a provider abstraction layer.

This allows the application to switch providers without rewriting the entire application.

Example responsibilities:

- Primary provider: Gemini.
- Secondary provider: Groq.
- Additional processing: Cloudflare Workers AI.

Provider selection must consider:

- Availability.
- Model capabilities.
- Rate limits.
- Response time.
- Cost.
- Privacy requirements.

Failover must not silently turn an unavailable model into an unverified medical answer.

6. AI Security

All provider API keys must remain on the server.

The system must:

- Never expose API keys in browser code.
- Authenticate protected API requests.
- Validate incoming data.
- Apply request limits.
- Restrict access to private medical records.
- Avoid unnecessary transmission of personal health information.
- Log technical errors without unnecessarily storing sensitive medical details.

Free AI services must not receive identifiable patient information until their data-processing terms and privacy suitability have been assessed.

7. Specialized Medical Intelligence

MedNexa AI will eventually contain specialized modules.

Disease Intelligence

Provides structured educational information about medical conditions.

Medication Intelligence

Explains medicines, precautions, side effects and known interactions using verified references.

Pregnancy Intelligence

Provides pregnancy education, gestational-age calculations and pregnancy-related warning signs.

Symptom Intelligence

Collects symptom information and provides cautious guidance about possible causes and appropriate care.

Medical Report Intelligence

Helps explain uploaded laboratory reports and medical documents.

Herbal Medicine Intelligence

Separates traditional uses from scientifically established evidence and highlights safety concerns.

8. Deterministic Medical Calculations

Not every medical operation should use an AI language model.

Calculations must use tested application logic where appropriate.

Examples:

- Pregnancy gestational age.
- Estimated due date.
- Body mass index.
- Health measurement trends.
- Medication reminder schedules.

Camera-based heart-rate estimation must use signal-processing algorithms and appropriate quality checks, not an LLM.

No unvalidated camera feature may claim to diagnose a disease.

9. Emergency Safety System

The platform must identify serious warning signs and provide appropriate urgent-care guidance.

Examples:

- Severe breathing difficulty.
- Stroke warning signs.
- Severe uncontrolled bleeding.
- Loss of consciousness.
- Severe allergic reactions.
- Concerning chest pain.
- Serious pregnancy complications.

AI responses must never delay emergency medical assistance.

10. Development Strategy

Development will proceed in stages.

Stage 1: AI backend foundation.

Stage 2: Gemini integration.

Stage 3: Medical knowledge retrieval.

Stage 4: AI safety and response validation.

Stage 5: Image understanding.

Stage 6: Specialized medical intelligence modules.

Stage 7: Secondary provider integration and failover.

Stage 8: Testing, medical review and security assessment.

11. Cost Strategy

The initial architecture will prioritize free-tier services and open-source technologies.

However:

- Free usage limits may change.
- Providers may impose rate limits.
- Some models may become unavailable.
- Production usage may eventually require paid infrastructure.

The application must monitor usage and avoid unexpected costs.

12. Final Architecture Principle

MedNexa AI will combine artificial intelligence, medically reviewed knowledge, deterministic calculations and professional healthcare oversight.

Its purpose is to make reliable health information more accessible while respecting patient safety, privacy and medical uncertainty.

---

Created by Ayanfe Innovation Labs Limited.
