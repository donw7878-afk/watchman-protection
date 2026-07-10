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

async function sendLeadEmail(data: QuotePayload): Promise<void> {
  const accessKey = process.env.WEB3FORMS_KEY;
  if (!accessKey) {
    console.warn("WEB3FORMS_KEY is not set — lead email skipped.");
    return;
  }
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New Quote Request — ${data.service} (${data.location})`,
      from_name: "Watchman Protection Website",
      name: data.name,
      phone: data.phone,
      email: data.email,
      city_state: data.location,
      type_of_security: data.service,
      message: data.message || "(none)",
    }),
  });
  if (!res.ok) throw new Error(`Web3Forms responded ${res.status}`);
}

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

  // Run AI confirmation and email delivery in parallel; neither failure
  // should make the form appear broken to the visitor.
  const [confirmation, emailResult] = await Promise.allSettled([
    generateConfirmation(data),
    sendLeadEmail(data),
  ]);

  if (emailResult.status === "rejected") {
    console.error("Lead email delivery failed:", emailResult.reason);
  }
  if (confirmation.status === "rejected") {
    console.error("AI confirmation failed:", confirmation.reason);
  }

  return NextResponse.json({
    message: confirmation.status === "fulfilled" ? confirmation.value : FALLBACK_MESSAGE,
  });
}
