"use client";

import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type NewsletterSectionProps = {
  dictionary: HomeDictionary["newsletter"];
  locale: "en" | "ne";
};

export function NewsletterSection({ dictionary, locale }: NewsletterSectionProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const copy =
    locale === "ne"
      ? {
          success: "धन्यवाद! तपाईं सफलतापूर्वक सब्सक्राइब हुनुभयो।",
          already: "यो इमेल पहिले नै सब्सक्राइब गरिएको छ।",
          failed: "सब्सक्राइब गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।",
        }
      : {
          success: "Thanks! You have subscribed successfully.",
          already: "This email is already subscribed.",
          failed: "Could not subscribe right now. Please try again.",
        };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setState("submitting");
    setMessage("");

    try {
      const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
      const response = await fetch(`${apiBase}/newsletter/subscribe`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (response.ok) {
        setState("success");
        setMessage(copy.success);
        setEmail("");
        return;
      }

      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (response.status === 422) {
        if (payload.errors?.email?.length) {
          setState("error");
          setMessage(copy.already);
          return;
        }
      }

      setState("error");
      setMessage(payload.message ?? copy.failed);
    } catch {
      setState("error");
      setMessage(copy.failed);
    }
  }

  return (
    <section className="w-full bg-white py-14">
      <Container>
        <div className="rounded-3xl bg-gradient-to-r from-[#123a7d] to-[#1b4d9b] px-6 py-10 text-white md:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[#ffd36d]">
              {dictionary.badge}
            </span>
            <h3 className="mt-4 text-2xl font-semibold md:text-3xl">{dictionary.title}</h3>
            <p className="mt-3 text-white/85">{dictionary.subtitle}</p>
          </div>

          <form className="mx-auto mt-7 grid w-full max-w-2xl gap-3 sm:grid-cols-[1fr_auto]" onSubmit={onSubmit}>
            <Input
              type="email"
              placeholder={dictionary.placeholder}
              className="border-white/25 bg-white text-[var(--foreground)]"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <Button type="submit" variant="accent" className="w-full sm:w-auto" disabled={state === "submitting"}>
              {dictionary.button}
            </Button>
          </form>

          {message ? <p className="mt-3 text-center text-sm text-white">{message}</p> : null}
          <p className="mt-4 text-center text-xs text-white/75">{dictionary.note}</p>
        </div>
      </Container>
    </section>
  );
}
