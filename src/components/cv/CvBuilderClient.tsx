"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { SectionCard } from "@/components/ui/SectionCard";
import { Textarea } from "@/components/ui/Textarea";
import {
  createOrResumeDraft,
  getDraft,
  getOrCreateGuestToken,
  submitDraft,
  updateDraftMeta,
  upsertEntry,
  getPdfUrl,
} from "@/lib/api/cv";

type Locale = "en" | "ne";
type CvBuilderCopy = {
  heroTitle: string;
  heroSubtitle: string;
  saveDraft: string;
  submitCv: string;
  downloadPdf: string;
  livePreview: string;
  sectionsTitle: string;
};

type Item = { id: string; values: Record<string, string> };

type CvForm = {
  full_name: string;
  headline: string;
  email: string;
  phone: string;
  address: string;
  summary: string;
  skills: string;
  languages: string;
  experience: Item[];
  education: Item[];
  certifications: Item[];
  projects: Item[];
  references: Item[];
  custom: Item[];
};

const SECTIONS = [
  "personal",
  "summary",
  "skills",
  "experience",
  "education",
  "languages",
  "certifications",
  "projects",
  "references",
  "custom",
] as const;
const LOCAL_FORM_KEY = "cv_builder_form_v1";
const LOCAL_ACTIVE_SECTION_KEY = "cv_builder_active_section_v1";

const emptyItem = (values: Record<string, string>): Item => ({ id: crypto.randomUUID(), values });

function getDefaultForm(): CvForm {
  return {
    full_name: "",
    headline: "",
    email: "",
    phone: "",
    address: "",
    summary: "",
    skills: "",
    languages: "",
    experience: [emptyItem({ role: "", company: "", start_date: "", end_date: "", description: "" })],
    education: [emptyItem({ degree: "", institution: "", start_date: "", end_date: "" })],
    certifications: [emptyItem({ name: "", issuer: "" })],
    projects: [emptyItem({ name: "", description: "" })],
    references: [emptyItem({ name: "", contact: "" })],
    custom: [emptyItem({ title: "", content: "" })],
  };
}

function loadInitialForm(): CvForm {
  if (typeof window === "undefined") return getDefaultForm();
  const saved = window.localStorage.getItem(LOCAL_FORM_KEY);
  if (!saved) return getDefaultForm();
  try {
    return JSON.parse(saved) as CvForm;
  } catch {
    return getDefaultForm();
  }
}

function loadInitialSection(): (typeof SECTIONS)[number] {
  if (typeof window === "undefined") return "personal";
  const saved = window.localStorage.getItem(LOCAL_ACTIVE_SECTION_KEY);
  if (saved && SECTIONS.includes(saved as (typeof SECTIONS)[number])) {
    return saved as (typeof SECTIONS)[number];
  }
  return "personal";
}

function toLabel(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function isSection(value: string | null): value is (typeof SECTIONS)[number] {
  return Boolean(value && SECTIONS.includes(value as (typeof SECTIONS)[number]));
}

function mapDraftToForm(draft: {
  entries: Array<{ section: string; entry_key: string; payload: Record<string, unknown> }>;
}): CvForm {
  const next = getDefaultForm();
  const bySection = draft.entries.reduce<Record<string, Array<{ entry_key: string; payload: Record<string, unknown> }>>>(
    (acc, entry) => {
      acc[entry.section] = [...(acc[entry.section] ?? []), { entry_key: entry.entry_key, payload: entry.payload }];
      return acc;
    },
    {},
  );

  const personal = bySection.personal?.[0]?.payload ?? {};
  next.full_name = String(personal.full_name ?? "");
  next.headline = String(personal.headline ?? "");
  next.email = String(personal.email ?? "");
  next.phone = String(personal.phone ?? "");
  next.address = String(personal.address ?? "");

  const summary = bySection.summary?.[0]?.payload ?? {};
  next.summary = String(summary.text ?? "");
  next.skills = (bySection.skills ?? []).map((item) => String(item.payload.name ?? "")).filter(Boolean).join(", ");
  next.languages = (bySection.languages ?? []).map((item) => String(item.payload.name ?? "")).filter(Boolean).join(", ");

  const toItems = (section: string, fallback: Record<string, string>): Item[] => {
    const rows = bySection[section] ?? [];
    if (!rows.length) return [emptyItem(fallback)];
    return rows.map((row) => ({
      id: row.entry_key || crypto.randomUUID(),
      values: Object.fromEntries(
        Object.entries(row.payload).map(([key, value]) => [key, typeof value === "string" ? value : String(value ?? "")]),
      ),
    }));
  };

  next.experience = toItems("experience", { role: "", company: "", start_date: "", end_date: "", description: "" });
  next.education = toItems("education", { degree: "", institution: "", start_date: "", end_date: "" });
  next.certifications = toItems("certifications", { name: "", issuer: "" });
  next.projects = toItems("projects", { name: "", description: "" });
  next.references = toItems("references", { name: "", contact: "" });
  next.custom = toItems("custom", { title: "", content: "" });

  return next;
}

export function CvBuilderClient({ locale, copy }: { locale: Locale; copy: CvBuilderCopy }) {
  const searchParams = useSearchParams();
  const draftFromQuery = searchParams.get("draft");
  const t = locale === "ne"
    ? {
        title: copy.heroTitle,
        subtitle: copy.heroSubtitle,
        save: copy.saveDraft,
        submit: copy.submitCv,
        download: copy.downloadPdf,
        submitted: "पेश भइसकेको छ",
        section: copy.sectionsTitle,
        saved: "ड्राफ्ट सेभ भयो",
        failed: "सेभ गर्न सकिएन",
      }
    : {
        title: copy.heroTitle,
        subtitle: copy.heroSubtitle,
        save: copy.saveDraft,
        submit: copy.submitCv,
        download: copy.downloadPdf,
        submitted: "Submitted",
        section: copy.sectionsTitle,
        saved: "Draft saved",
        failed: "Could not save draft",
      };

  const [draftId, setDraftId] = useState<string>("");
  const [guestToken, setGuestToken] = useState<string>("");
  const [activeSection, setActiveSection] = useState<(typeof SECTIONS)[number]>(() => loadInitialSection());
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<CvForm>(() => loadInitialForm());

  useEffect(() => {
    (async () => {
      const token = getOrCreateGuestToken();
      setGuestToken(token);
      const draft = draftFromQuery ? await getDraft(token, draftFromQuery) : await createOrResumeDraft(token);
      setDraftId(draft.id);
      setSubmitted(draft.status === "submitted");
      if (draft.entries?.length) {
        setForm(mapDraftToForm(draft));
      }
      if (isSection(draft.last_step)) {
        setActiveSection(draft.last_step);
      }
    })();
  }, [draftFromQuery]);

  useEffect(() => {
    window.localStorage.setItem(LOCAL_FORM_KEY, JSON.stringify(form));
  }, [form]);

  useEffect(() => {
    window.localStorage.setItem(LOCAL_ACTIVE_SECTION_KEY, activeSection);
  }, [activeSection]);

  const completion = useMemo(() => {
    const fields = [form.full_name, form.email, form.phone, form.summary];
    const score = Math.round((fields.filter(Boolean).length / fields.length) * 100);
    return score;
  }, [form]);

  async function saveAll() {
    if (!draftId || !guestToken) return;
    setStatus("saving");
    try {
      await upsertEntry(guestToken, draftId, {
        section: "personal",
        entry_key: "primary",
        is_primary: true,
        payload: {
          full_name: form.full_name,
          headline: form.headline,
          email: form.email,
          phone: form.phone,
          address: form.address,
        },
      });

      await upsertEntry(guestToken, draftId, {
        section: "summary",
        entry_key: "primary",
        payload: { text: form.summary },
      });

      await Promise.all(
        form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .map((name, idx) =>
            upsertEntry(guestToken, draftId, {
              section: "skills",
              entry_key: `skill-${idx}`,
              sort_order: idx,
              payload: { name },
            }),
          ),
      );

      await Promise.all(
        form.languages
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .map((name, idx) =>
            upsertEntry(guestToken, draftId, {
              section: "languages",
              entry_key: `lang-${idx}`,
              sort_order: idx,
              payload: { name },
            }),
          ),
      );

      await saveItems("experience", form.experience);
      await saveItems("education", form.education);
      await saveItems("certifications", form.certifications);
      await saveItems("projects", form.projects);
      await saveItems("references", form.references);
      await saveItems("custom", form.custom);

      await updateDraftMeta(guestToken, draftId, {
        completion_percent: completion,
        last_step: activeSection,
      });

      setStatus("saved");
      setTimeout(() => setStatus("idle"), 1200);
    } catch {
      setStatus("error");
    }
  }

  async function saveItems(section: string, items: Item[]) {
    if (!draftId || !guestToken) return;
    for (let i = 0; i < items.length; i += 1) {
      await upsertEntry(guestToken, draftId, {
        section,
        entry_key: items[i].id,
        sort_order: i,
        payload: items[i].values,
      });
    }
  }

  async function handleSubmitDraft() {
    await saveAll();
    if (!draftId || !guestToken) return;
    const response = await submitDraft(guestToken, draftId);
    if (response.ok) setSubmitted(true);
  }

  async function handleDownloadPdf() {
    if (!draftId || !guestToken) return;
    const response = await fetch(getPdfUrl(draftId), {
      headers: { Accept: "application/pdf", "X-Guest-Token": guestToken },
    });
    if (!response.ok) return;
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "professional-cv.pdf";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <aside className="rounded-3xl border border-[var(--color-border)] bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.section}</p>
        <ul className="mt-3 space-y-1">
          {SECTIONS.map((section) => (
            <li key={section}>
              <button
                className={`w-full rounded-xl px-3 py-2 text-left text-sm ${
                  activeSection === section ? "bg-[#edf3ff] text-[var(--color-primary)]" : "hover:bg-slate-50"
                }`}
                onClick={() => setActiveSection(section)}
                type="button"
              >
                {toLabel(section)}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="space-y-4">
        <SectionCard title={t.title} description={t.subtitle}>
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={saveAll}>{t.save}</Button>
            <Button type="button" variant="outline" onClick={handleSubmitDraft} disabled={submitted}>
              {submitted ? t.submitted : t.submit}
            </Button>
            <Button type="button" variant="accent" onClick={handleDownloadPdf}>{t.download}</Button>
          </div>
          <p className="mt-3 text-sm text-slate-600">
            {status === "saved" ? t.saved : status === "error" ? t.failed : null}
          </p>
        </SectionCard>

        <SectionCard title={toLabel(activeSection)}>
          {activeSection === "personal" ? (
            <div className="grid gap-3 md:grid-cols-2">
              <FormField label="Full Name"><Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} /></FormField>
              <FormField label="Headline"><Input value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} /></FormField>
              <FormField label="Email"><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></FormField>
              <FormField label="Phone"><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></FormField>
              <div className="md:col-span-2"><FormField label="Address"><Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></FormField></div>
            </div>
          ) : null}
          {activeSection === "summary" ? (
            <FormField label="Summary"><Textarea rows={6} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></FormField>
          ) : null}
          {activeSection === "skills" ? (
            <FormField label="Skills (comma separated)"><Textarea rows={5} value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} /></FormField>
          ) : null}
          {activeSection === "languages" ? (
            <FormField label="Languages (comma separated)"><Textarea rows={4} value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} /></FormField>
          ) : null}
          {["experience", "education", "certifications", "projects", "references", "custom"].includes(activeSection) ? (
            <RepeatableEditor
              section={activeSection}
              items={form[activeSection as keyof CvForm] as Item[]}
              onChange={(items) => setForm({ ...form, [activeSection]: items })}
            />
          ) : null}
        </SectionCard>
      </div>

    </div>
  );
}

function RepeatableEditor({
  section,
  items,
  onChange,
}: {
  section: string;
  items: Item[];
  onChange: (items: Item[]) => void;
}) {
  const fieldSets: Record<string, string[]> = {
    experience: ["role", "company", "start_date", "end_date", "description"],
    education: ["degree", "institution", "start_date", "end_date"],
    certifications: ["name", "issuer"],
    projects: ["name", "description"],
    references: ["name", "contact"],
    custom: ["title", "content"],
  };

  return (
    <div className="space-y-4">
      {items.map((item, idx) => (
        <div key={item.id} className="rounded-2xl border border-[var(--color-border)] p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">{section} #{idx + 1}</p>
            <button
              type="button"
              className="text-xs text-red-600"
              onClick={() => onChange(items.filter((x) => x.id !== item.id))}
            >
              Remove
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {fieldSets[section].map((field) => (
              <div key={field} className={field.includes("description") || field === "content" ? "md:col-span-2" : ""}>
                <FormField label={field.replace("_", " ")}>
                  {field.includes("description") || field === "content" ? (
                    <Textarea
                      rows={4}
                      value={item.values[field] ?? ""}
                      onChange={(e) =>
                        onChange(
                          items.map((x) =>
                            x.id === item.id ? { ...x, values: { ...x.values, [field]: e.target.value } } : x,
                          ),
                        )
                      }
                    />
                  ) : (
                    <Input
                      value={item.values[field] ?? ""}
                      onChange={(e) =>
                        onChange(
                          items.map((x) =>
                            x.id === item.id ? { ...x, values: { ...x.values, [field]: e.target.value } } : x,
                          ),
                        )
                      }
                    />
                  )}
                </FormField>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        onClick={() => onChange([...items, emptyItem({})])}
      >
        Add {section}
      </Button>
    </div>
  );
}
