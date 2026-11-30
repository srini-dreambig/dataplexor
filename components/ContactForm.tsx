"use client";

import { useState } from "react";
import { Arrow } from "@/components/ui";

const TOPICS = [
  "Data & Analytics",
  "Artificial Intelligence",
  "Agentic AI",
  "Products & demos",
  "Services & Consulting",
  "Careers",
  "Press & Other",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "h-[52px] w-full border border-rule bg-white px-4 text-[16px] text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";

  if (status === "sent") {
    return (
      <div className="border-l-2 border-brand bg-white p-8" role="status">
        <p className="display display-3">Thank you. Your message has reached us.</p>
        <p className="mt-3 text-[17px] text-ink-soft">
          You will hear from us within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-[14px] font-medium text-ink">
            Full name *
          </label>
          <input id="name" name="name" required maxLength={200} className={inputCls} placeholder="Jane Doe" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-[14px] font-medium text-ink">
            Work email *
          </label>
          <input id="email" name="email" type="email" required maxLength={200} className={inputCls} placeholder="jane@company.com" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-2 block text-[14px] font-medium text-ink">
            Company
          </label>
          <input id="company" name="company" maxLength={200} className={inputCls} placeholder="Company, Inc." />
        </div>
        <div>
          <label htmlFor="topic" className="mb-2 block text-[14px] font-medium text-ink">
            Topic *
          </label>
          <select id="topic" name="topic" required className={inputCls} defaultValue="">
            <option value="" disabled>
              Select a topic
            </option>
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-[14px] font-medium text-ink">
          How can we help? *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          className={`${inputCls} !h-auto py-3.5 leading-relaxed`}
          placeholder="Tell us about your project, timeline and goals"
        />
      </div>
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-[52px] items-center gap-4 bg-brand pl-5 pr-2 text-[17px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          <span>{status === "sending" ? "Sending…" : "Send message"}</span>
          <span className="inline-flex h-9 w-9 items-center justify-center bg-brand-dark group-hover:bg-ink" aria-hidden>
            <Arrow />
          </span>
        </button>
        {status === "error" ? (
          <p className="text-[15px] font-medium text-red-700">
            Your message was not sent. Please try again, or email us directly.
          </p>
        ) : null}
      </div>
      <p className="text-[14px] leading-relaxed text-ink-soft">
        By submitting this form you agree to our{" "}
        <a href="/legal/privacy" className="underline underline-offset-2">
          Privacy Policy
        </a>
        . We&apos;ll only use your details to respond to your enquiry.
      </p>
    </form>
  );
}
