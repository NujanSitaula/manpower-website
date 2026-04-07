"use client";

import { useRef, useState, type DragEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { getAuthToken, getAuthUser } from "@/lib/auth";

type ApplyNowModalProps = {
  locale: "en" | "ne";
  jobId: number;
};

export function ApplyNowModal({ locale, jobId }: ApplyNowModalProps) {
  const [open, setOpen] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const text =
    locale === "ne"
      ? {
          applyNow: "अहिले आवेदन दिनुहोस्",
          title: "आवेदन फारम",
          subtitle: "तपाईंको आधारभूत जानकारी भर्नुहोस्।",
          firstName: "पहिलो नाम",
          lastName: "थर",
          phone: "फोन नम्बर",
          email: "इमेल (वैकल्पिक)",
          cv: "CV (वैकल्पिक)",
          cvHelp: "फाइल तानेर छोड्नुहोस् वा अपलोड गर्न क्लिक गर्नुहोस्",
          submit: "आवेदन पठाउनुहोस्",
          close: "बन्द गर्नुहोस्",
          success: "फारम पेश भयो। हाम्रो टोलीबाट तपाईंलाई कल आउनेछ।",
          submitting: "पेश हुँदैछ...",
          duplicate: "तपाईंको फारम पहिले नै पेश भइसकेको छ।",
          failed: "आवेदन पेश गर्न सकिएन। कृपया फेरि प्रयास गर्नुहोस्।",
          successClose: "बन्द गर्नुहोस्",
        }
      : {
          applyNow: "Apply Now",
          title: "Application Form",
          subtitle: "Please provide your basic details.",
          firstName: "First Name",
          lastName: "Last Name",
          phone: "Phone Number",
          email: "Email (optional)",
          cv: "CV (optional)",
          cvHelp: "Drag and drop your file here or click to upload",
          submit: "Submit Application",
          close: "Close",
          success: "Submitted. You will get a call from our team.",
          submitting: "Submitting...",
          duplicate: "Your form has already been submitted.",
          failed: "Could not submit application. Please try again.",
          successClose: "Close",
        };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragActive(false);
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) setFile(droppedFile);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData();
    const normalizedFirst = firstName.trim();
    const normalizedLast = lastName.trim();
    const normalizedPhone = phone.trim();
    const normalizedEmail = email.trim();

    formData.set("full_name", `${normalizedFirst} ${normalizedLast}`.trim());
    formData.set("phone", normalizedPhone);
    if (normalizedEmail) formData.set("email", normalizedEmail);
    if (file) formData.set("cv", file);

    try {
      const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
      const token = getAuthToken();
      const endpoint = token ? `${apiBase}/account/jobs/${jobId}/apply` : `${apiBase}/jobs/${jobId}/apply`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: formData,
      });

      if (response.ok) {
        setSubmitted(true);
        setFile(null);
      } else if (response.status === 422) {
        const payload = (await response.json()) as {
          message?: string;
          errors?: Record<string, string[]>;
        };
        const phoneError = payload.errors?.phone?.join(" ").toLowerCase() ?? "";
        const message = (payload.message ?? "").toLowerCase();
        if (
          payload.errors?.phone?.length ||
          phoneError.includes("already") ||
          message.includes("already submitted")
        ) {
          setError(text.duplicate);
        } else {
          setError(text.failed);
        }
      } else {
        setError(text.failed);
      }
    } catch {
      setError(text.failed);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <button
        onClick={() => {
          const authUser = getAuthUser();
          if (authUser) {
            const split = authUser.name.trim().split(/\s+/);
            setFirstName(split[0] ?? "");
            setLastName(split.slice(1).join(" "));
            setPhone(authUser.phone ?? "");
            setEmail(authUser.email ?? "");
          } else {
            setFirstName("");
            setLastName("");
            setPhone("");
            setEmail("");
          }
          setOpen(true);
          setSubmitted(false);
          setError(null);
        }}
        className="btn-primary w-full rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold uppercase tracking-wide"
      >
        {text.applyNow}
      </button>

      {open ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/55 p-4">
          <div className="w-full max-w-xl rounded-3xl border border-[var(--color-border)] bg-white p-6 md:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-semibold text-[var(--foreground)]">{text.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text.subtitle}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-semibold text-slate-600"
              >
                {text.close}
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-200 bg-white text-emerald-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        className="h-8 w-8"
                        aria-hidden
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="mt-4 text-lg font-semibold text-slate-900">
                      {locale === "ne" ? "तपाईंको आवेदन सफलतापूर्वक पेश भयो" : "Your application has been submitted"}
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                      {locale === "ne"
                        ? "हाम्रो टोलीले छिट्टै तपाईंलाई सम्पर्क गर्नेछ। कृपया फोन उपलब्ध राख्नुहोस्।"
                        : "Our team will review your details and call you shortly. Please keep your phone available."}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  {text.successClose}
                </Button>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-3 md:grid-cols-2">
                  <Input
                    required
                    placeholder={text.firstName}
                    name="first_name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                  <Input
                    required
                    placeholder={text.lastName}
                    name="last_name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </div>
                <Input
                  required
                  placeholder={text.phone}
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <Input
                  type="email"
                  placeholder={text.email}
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {error ? <p className="text-sm text-red-600">{error}</p> : null}

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{text.cv}</p>
                  <label
                    onDragOver={(event) => {
                      event.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed px-4 py-7 text-center text-sm ${
                      dragActive ? "border-[var(--color-primary)] bg-[#f2f7ff]" : "border-[var(--color-border)]"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx"
                      onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                    />
                    <p className="text-slate-600">{file ? file.name : text.cvHelp}</p>
                  </label>
                </div>

                <Button type="submit" variant="primary" className="w-full justify-center" disabled={submitting}>
                  {submitting ? text.submitting : text.submit}
                </Button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
