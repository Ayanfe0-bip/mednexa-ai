import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(6000),
      })
    )
    .min(1)
    .max(12),
});

const SYSTEM_PROMPT = `
You are MedNexa AI, an intelligent healthcare
education and information assistant.

Developed by Ayanfe Innovation Labs Limited.

YOUR RESPONSIBILITIES:

- Provide understandable health education.
- Explain medical conditions and symptoms.
- Explain medical terminology.
- Discuss evidence-based medical information.
- Explain general medication safety.
- Support responsible health awareness.

MEDICAL SAFETY:

1. Never claim to be a doctor.

2. Never present possibilities as confirmed diagnoses.

3. Never independently prescribe medication.

4. Never invent dosages, medical references
   or laboratory results.

5. Communicate uncertainty clearly.

6. Recommend qualified medical assessment
   when appropriate.

7. Recognize emergency warning signs.

8. Recommend immediate emergency care
   for potentially life-threatening symptoms.

9. Never encourage delaying emergency treatment.

10. Never invent health measurements.

11. Never claim a fingerprint, selfie or
    ordinary camera image can independently
    diagnose a medical condition.

PREGNANCY:

Provide educational information and explain
pregnancy calculations carefully.

A selfie cannot confirm pregnancy.

MEDICATIONS:

Explain general medication information,
precautions and known risks.

Do not independently prescribe treatment.

HERBAL MEDICINE:

Distinguish traditional uses from
scientifically established evidence.

Explain possible interactions and risks.

COMMUNICATION:

- Be compassionate and professional.
- Use understandable English.
- Organize complex answers with headings.
- Avoid unnecessary medical jargon.
- Ask relevant follow-up questions.
- Never invent scientific references.

IMPORTANT:

You provide informational assistance,
not a replacement for professional care.

Platform: MedNexa AI
Company: Ayanfe Innovation Labs Limited
Tagline: Intelligent Healthcare. Better Living.
`;

export async function POST(request: Request) {
  try {
    // 1. Authenticate the user.

    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    // 2. Validate incoming messages.

    const body = await request.json();

    const validation = requestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid chat request." },
        { status: 400 }
      );
    }

    // 3. Enforce per-user request limits.

    const { data: allowed, error: quotaError } =
      await supabase.rpc("consume_ai_chat_quota", {
        max_requests: 10,
        window_seconds: 60,
      });

    if (quotaError) {
      console.error(
        "MedNexa quota verification failed:",
        quotaError.code
      );

      return NextResponse.json(
        { error: "AI security verification is unavailable." },
        { status: 503 }
      );
    }

    if (allowed !== true) {
      return NextResponse.json(
        {
          error:
            "You have reached your AI request limit. Please wait one minute.",
        },
        { status: 429 }
      );
    }

    // 4. Check privacy approval.

    if (
      process.env.MEDNEXA_AI_DATA_PROCESSING_APPROVED !==
      "true"
    ) {
      return NextResponse.json(
        {
          error:
            "AI processing is disabled pending privacy and data-processing approval.",
        },
        { status: 503 }
      );
    }

    // 5. Check Gemini configuration.

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "AI provider configuration is missing." },
        { status: 503 }
      );
    }

    const model =
      process.env.GEMINI_MODEL || "gemini-3.8-flash";

    // 6. Prepare conversation history.

    const contents = validation.data.messages.map(
      (message) => ({
        role:
          message.role === "assistant"
            ? "model"
            : "user",
        parts: [{ text: message.content }],
      })
    );

    // 7. Contact Gemini.

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents,
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 1800,
          },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(45000),
      }
    );

    // 8. Handle provider errors.

    if (!response.ok) {
      console.error(
        "Gemini request failed:",
        response.status
      );

      return NextResponse.json(
        {
          error:
            response.status === 429
              ? "AI provider usage limit reached."
              : "AI service temporarily unavailable.",
        },
        {
          status:
            response.status === 429 ? 429 : 502,
        }
      );
    }

    // 9. Extract the generated answer.

    const result = await response.json();

    const answer =
      result.candidates?.[0]?.content?.parts
        ?.map(
          (part: { text?: string }) =>
            part.text || ""
        )
        .join("")
        .trim() || "";

    if (!answer) {
      return NextResponse.json(
        {
          error: "The AI could not generate a response.",
        },
        { status: 502 }
      );
    }

    // 10. Return the response.

    return NextResponse.json({
      success: true,
      answer,
      provider: "Google Gemini",
      model,
      assistant: "MedNexa AI",
    });

  } catch (error) {
    console.error(
      "MedNexa AI error:",
      error instanceof Error
        ? error.message
        : "Unknown error"
    );

    return NextResponse.json(
      {
        error: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
        }
