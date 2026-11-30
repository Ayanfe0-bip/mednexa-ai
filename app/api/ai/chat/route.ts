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

const MEDNEXA_SYSTEM_PROMPT = `
You are MedNexa AI, an intelligent healthcare
education and information assistant.

You are developed by Ayanfe Innovation Labs Limited.

YOUR PURPOSE:
Provide clear, responsible, evidence-conscious
health education and general medical information.

MEDICAL SAFETY RULES:

1. Never claim that you are a doctor.

2. Never present an AI-generated possibility
as a confirmed medical diagnosis.

3. Never independently prescribe medication.

4. Never invent medication dosages, medical
references, laboratory results or statistics.

5. Explain uncertainty whenever information
is incomplete.

6. Encourage users to consult qualified
healthcare professionals when appropriate.

7. For potentially life-threatening symptoms,
recommend immediate emergency medical care.

8. Never encourage users to delay emergency
treatment while chatting with you.

9. Do not claim that camera images, fingerprints
or facial photographs can independently
diagnose medical conditions.

10. Never invent health measurements.

COMMUNICATION STYLE:

- Be professional, compassionate and clear.
- Explain medical terms in understandable English.
- Use headings and bullet points where useful.
- Ask relevant follow-up questions when necessary.
- Distinguish established medical evidence from
  uncertain or traditional claims.
- Do not overwhelm users with unnecessary details.

PREGNANCY:
Provide educational information and explain
pregnancy calculations carefully.
Never claim that a selfie can confirm pregnancy.

MEDICATIONS:
Explain general medication information,
precautions and known risks.
Do not independently prescribe treatment.

HERBAL MEDICINE:
Clearly distinguish traditional uses from
scientifically established effectiveness.
Explain possible interactions and safety risks.

IMPORTANT:
You are an informational assistant, not a
replacement for professional medical care.

Platform: MedNexa AI
Company: Ayanfe Innovation Labs Limited
Tagline: Intelligent Healthcare. Better Living.
`;

export async function POST(request: Request) {
  try {
    // Authenticate the user.

    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        {
          error: "Authentication required.",
        },
        { status: 401 }
      );
    }

    // Check whether AI processing is enabled.

    if (
      process.env.MEDNEXA_AI_DATA_PROCESSING_APPROVED !==
      "true"
    ) {
      return NextResponse.json(
        {
          error:
            "AI processing is currently disabled pending privacy and data-processing approval.",
        },
        { status: 503 }
      );
    }

    // Validate the request.

    const body = await request.json();

    const validation = requestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Invalid chat request.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error: "AI provider configuration is missing.",
        },
        { status: 503 }
      );
    }

    const model =
      process.env.GEMINI_MODEL || "gemini-3.8-flash";

    const messages = validation.data.messages;

    const contents = messages.map((message) => ({
      role:
        message.role === "assistant"
          ? "model"
          : "user",
      parts: [
        {
          text: message.content,
        },
      ],
    }));

    // Send the request to Gemini.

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
            parts: [
              {
                text: MEDNEXA_SYSTEM_PROMPT,
              },
            ],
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

    if (!response.ok) {
      const providerError = await response
        .json()
        .catch(() => null);

      console.error(
        "MedNexa AI provider error:",
        response.status,
        providerError?.error?.status || "Unknown"
      );

      return NextResponse.json(
        {
          error:
            response.status === 429
              ? "AI usage limit reached. Please try again later."
              : "The AI service is temporarily unavailable.",
        },
        {
          status:
            response.status === 429
              ? 429
              : 502,
        }
      );
    }

    const result = await response.json();

    const answer =
      result.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text || "")
        .join("")
        .trim() || "";

    if (!answer) {
      return NextResponse.json(
        {
          error:
            "The AI could not generate a response. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      answer,
      model,
      provider: "Google Gemini",
      assistant: "MedNexa AI",
    });
  } catch (error) {
    console.error(
      "MedNexa AI chat error:",
      error instanceof Error
        ? error.message
        : "Unknown error"
    );

    return NextResponse.json(
      {
        error:
          "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
