import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export const runtime = "nodejs";

const SYSTEM_PROMPT =
  "You are the intake assistant for Watchman Protection, a nationwide security consulting firm. Write a short, warm, confident 3-4 sentence personalized confirmation addressing the person by name, referencing their specific security need and location, confirming a specialist will contact them shortly, and reminding them they can call 323-410-0220 for urgent needs. No markdown.";

const FALLBACK_MESSAGE =
  "Thank you for reaching out to Watchman Protection. Your request has been received and a security specialist will contact you shortly. For urgent needs, call us any time at 323-410-0220 — we respond 24/7.";

type QuotePayload = {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  service?: string;
  message?: string;
};

async function generateConfirmation(data: QuotePayload): Promise<string> {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const response = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 300,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `New quote request:\nName: ${data.name}\nCity & State: ${data.location}\nType of Security: ${data.service}\nMessage: ${data.message || "(none)"}`,
      },
    ],
  });
  const text = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("")
    .trim();
  if (!text) throw new Error("Empty completion");
  return text;
}

// Lead email delivery happens client-side in QuoteForm.tsx — Web3Forms' free
// plan rejects server-originated submissions. This route only generates the
// personalized AI confirmation.
export async function POST(request: Request) {
  let data: QuotePayload;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!data.name || !data.phone || !data.email || !data.location || !data.service) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    const message = await generateConfirmation(data);
    return NextResponse.json({ message });
  } catch (err) {
    console.error("AI confirmation failed:", err);
    return NextResponse.json({ message: FALLBACK_MESSAGE });
  }
}
