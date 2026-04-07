"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

type ContactFormProps = {
  locale: "en" | "ne";
  copy: {
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    emailInputLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitLabel: string;
  };
};

export function ContactForm({ locale, copy }: ContactFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const text =
    locale === "ne"
      ? {
          success: "तपाईंको सन्देश सफलतापूर्वक पठाइयो।",
          failed: "सन्देश पठाउन सकिएन। कृपया फेरि प्रयास गर्नुहोस्।",
        }
      : {
          success: "Your message has been sent successfully.",
          failed: "Could not send your message. Please try again.",
        };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setFeedback("");

    try {
      const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
      const response = await fetch(`${apiBase}/contact/inquiries`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (response.ok) {
        setState("success");
        setFeedback(payload.message ?? text.success);
        setFullName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      if (payload.errors) {
        const firstError = Object.values(payload.errors).flat()[0];
        if (firstError) {
          setState("error");
          setFeedback(firstError);
          return;
        }
      }

      setState("error");
      setFeedback(payload.message ?? text.failed);
    } catch {
      setState("error");
      setFeedback(text.failed);
    }
  }

  return (
    <div className="rounded-3xl border border-[var(--color-border)] bg-white p-8">
      <h2 className="text-2xl font-semibold text-[var(--foreground)]">{copy.formTitle}</h2>
      <p className="mt-2 text-slate-600">{copy.formSubtitle}</p>

      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">{copy.nameLabel}</label>
          <Input
            placeholder={copy.nameLabel}
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">{copy.emailInputLabel}</label>
          <Input
            type="email"
            placeholder={copy.emailInputLabel}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">{copy.subjectLabel}</label>
          <Input
            placeholder={copy.subjectLabel}
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">{copy.messageLabel}</label>
          <Textarea
            rows={6}
            placeholder={copy.messageLabel}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
          />
        </div>
        {feedback ? (
          <p className={`text-sm ${state === "success" ? "text-emerald-600" : "text-red-600"}`}>{feedback}</p>
        ) : null}
        <Button type="submit" variant="primary" disabled={state === "submitting"}>
          {copy.submitLabel}
        </Button>
      </form>
    </div>
  );
}
