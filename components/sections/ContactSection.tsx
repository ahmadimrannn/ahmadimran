"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { contactData } from "@/content/site";
import { SectionRail } from "@/components/sections/SectionRail";
import { Button } from "@/components/ui/button";

// Contact section with 28px email + copy button and a 3-field form with honeypot.
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          message: String(data.get("message") || ""),
          website: String(data.get("website") || ""),
        }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus({
          type: "error",
          text: payload.error || "Could not send message. Please email directly.",
        });
        return;
      }

      form.reset();
      setStatus({
        type: "success",
        text: "Message sent. Thank you for reaching out.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please email directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SectionRail id="contact" heading={contactData.heading}>
      <div className="max-w-[640px] space-y-8">
        <p className="text-[var(--text-2)]">{contactData.intro}</p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${contactData.email}`}
            className="break-all text-[22px] tracking-[-0.02em] text-[var(--text)] underline decoration-[var(--ring)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] sm:break-normal sm:text-[28px]"
          >
            {contactData.email}
          </a>
          <Button type="button" variant="secondary" size="sm" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--green)]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="ring-surface space-y-5 p-6">
          {/* Honeypot field hidden from real users */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div>
            <label
              htmlFor="contact-name"
              className="type-mono-label mb-2 block text-[var(--text-3)]"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              className="h-11 w-full rounded-lg bg-[var(--bg)] px-3.5 text-[15px] text-[var(--text)] ring-1 ring-[var(--ring)] transition-colors focus:ring-[var(--accent)]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="type-mono-label mb-2 block text-[var(--text-3)]"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              className="h-11 w-full rounded-lg bg-[var(--bg)] px-3.5 text-[15px] text-[var(--text)] ring-1 ring-[var(--ring)] transition-colors focus:ring-[var(--accent)]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="type-mono-label mb-2 block text-[var(--text-3)]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              className="w-full rounded-lg bg-[var(--bg)] p-3.5 text-[15px] text-[var(--text)] ring-1 ring-[var(--ring)] transition-colors focus:ring-[var(--accent)]"
            />
          </div>

          {status && (
            <p
              role="status"
              className={`text-[14px] ${
                status.type === "error" ? "text-red-400" : "text-[var(--accent)]"
              }`}
            >
              {status.text}
            </p>
          )}

          <Button type="submit" variant="primary" size="md" loading={submitting}>
            Send message
          </Button>
        </form>
      </div>
    </SectionRail>
  );
}
