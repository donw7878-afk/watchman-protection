"use client";

import { useState } from "react";
import { SERVICE_OPTIONS, SITE } from "@/lib/data";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full rounded bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-silver-dim focus:outline-none focus:border-blood focus:ring-1 focus:ring-blood transition-colors";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [confirmation, setConfirmation] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<
      string,
      string
    >;

    // Web3Forms only accepts browser-side submissions on the free plan, so the
    // lead email is sent directly from the client. The access key is public by
    // design — it can only be used to send email TO the site owner.
    const emailDelivery = process.env.NEXT_PUBLIC_WEB3FORMS_KEY
      ? fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
            subject: `New Quote Request — ${data.service} (${data.location})`,
            from_name: "Watchman Protection Website",
            name: data.name,
            phone: data.phone,
            email: data.email,
            city_state: data.location,
            type_of_security: data.service,
            message: data.message || "(none)",
          }),
        }).catch((err) => console.error("Lead email delivery failed:", err))
      : Promise.resolve();

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Request failed");
      await emailDelivery;
      setConfirmation(json.message);
      setStatus("success");
    } catch {
      await emailDelivery;
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg bg-ink-card border border-white/10 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-blood/15 text-blood">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true">
              <path d="M9.5 16.2l-4-4L4 13.7l5.5 5.5L21 7.7l-1.5-1.5-10 10z" />
            </svg>
          </span>
          <h3 className="font-heading text-xl uppercase tracking-wide">Request Received</h3>
        </div>
        <p className="text-silver leading-relaxed">{confirmation}</p>
        <a
          href={`tel:${SITE.phoneIntl}`}
          className="mt-6 inline-block bg-blood hover:bg-blood-dark transition-colors text-white font-heading uppercase tracking-wider text-sm px-6 py-3 rounded"
        >
          Call {SITE.phone}
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg bg-ink-card border border-white/10 p-6 sm:p-8 shadow-2xl"
      aria-label="Request a free security quote"
    >
      <h2 className="font-heading text-2xl uppercase tracking-wide mb-1">
        Get a <span className="text-blood">Free Quote</span>
      </h2>
      <p className="text-silver-dim text-sm mb-5">
        Tell us what you need protected. A specialist responds fast — 24/7.
      </p>

      <div className="grid gap-3.5">
        <input name="name" required placeholder="Full Name" autoComplete="name" className={inputClass} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <input name="phone" required type="tel" placeholder="Phone" autoComplete="tel" className={inputClass} />
          <input name="email" required type="email" placeholder="Email" autoComplete="email" className={inputClass} />
        </div>
        <input name="location" required placeholder="City & State" className={inputClass} />
        <select name="service" required defaultValue="" className={inputClass} aria-label="Type of security">
          <option value="" disabled>
            Type of Security
          </option>
          {SERVICE_OPTIONS.map((s) => (
            <option key={s} value={s} className="bg-ink-card">
              {s}
            </option>
          ))}
        </select>
        <textarea
          name="message"
          rows={3}
          placeholder="Tell us about your security needs (optional)"
          className={inputClass}
        />
      </div>

      {status === "error" && (
        <p className="mt-3 text-sm text-blood">
          Something went wrong. Please try again or call us at {SITE.phone}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 w-full bg-blood hover:bg-blood-dark disabled:opacity-60 transition-colors text-white font-heading uppercase tracking-wider px-6 py-3.5 rounded"
      >
        {status === "submitting" ? "Sending..." : "Get My Free Quote"}
      </button>
      <p className="mt-3 text-center text-xs text-silver-dim">
        No obligation. Licensed, insured &amp; bonded partners in all 50 states.
      </p>
    </form>
  );
}
