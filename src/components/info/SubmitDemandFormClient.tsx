"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

type Locale = "en" | "ne";

type Role = {
  job_role: string;
  workers: string;
  gender: string;
  basic_salary: string;
};

const EMPTY_ROLE: Role = {
  job_role: "",
  workers: "",
  gender: "",
  basic_salary: "",
};

const BENEFIT_OPTIONS = ["Food", "Accommodation", "Joining Air Ticket"];

export function SubmitDemandFormClient({ locale }: { locale: Locale }) {
  const t =
    locale === "ne"
      ? {
          title: "रोजगारदाताको लागि डिमान्ड फारम",
          subtitle: "कम्पनी विवरण र आवश्यक जनशक्ति जानकारी पठाउनुहोस्।",
          clientInfo: "क्लाइन्ट जानकारी",
          companyName: "कम्पनी नाम",
          contactPerson: "सम्पर्क व्यक्ति",
          email: "इमेल ठेगाना",
          mobile1: "मोबाइल नम्बर १",
          mobile2: "मोबाइल नम्बर २ (वैकल्पिक)",
          country: "देश",
          requirements: "जनशक्ति आवश्यकता",
          requirementsHint: "एक वा बढी भूमिका थप्नुहोस् र आवश्यक संख्या उल्लेख गर्नुहोस्।",
          jobRole: "काम/क्याटेगोरी",
          workers: "संख्या",
          gender: "लिङ्ग",
          salary: "आधारभूत तलब",
          addRole: "अर्को काम थप्नुहोस्",
          benefits: "सुविधाहरू",
          benefitsHint: "लागु हुने सुविधाहरू चयन गर्नुहोस्।",
          notes: "थप विवरण",
          submit: "Hiring Request पठाउनुहोस्",
          success: "डिमान्ड फारम सफलतापूर्वक पठाइयो। हाम्रो टोलीले छिट्टै सम्पर्क गर्नेछ।",
          failed: "फारम पठाउन सकिएन। कृपया फेरि प्रयास गर्नुहोस्।",
        }
      : {
          title: "Submit Demand Form for Employers",
          subtitle: "Share your company details and workforce requirements.",
          clientInfo: "Client Information",
          companyName: "Company Name",
          contactPerson: "Contact Person",
          email: "Email Address",
          mobile1: "Mobile Number 1",
          mobile2: "Mobile Number 2 (Optional)",
          country: "Location (Country)",
          requirements: "Job Requirements",
          requirementsHint: "Add one or more roles with number of workers needed.",
          jobRole: "Job Role / Category",
          workers: "Workers",
          gender: "Gender",
          salary: "Basic Salary",
          addRole: "Add Another Job Type",
          benefits: "Benefits Provided",
          benefitsHint: "Select all that apply to this position.",
          notes: "Additional Notes",
          submit: "Submit Hiring Request",
          success: "Demand request submitted successfully. Our team will contact you shortly.",
          failed: "Could not submit the form. Please try again.",
        };

  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [mobile1, setMobile1] = useState("");
  const [mobile2, setMobile2] = useState("");
  const [country, setCountry] = useState("");
  const [roles, setRoles] = useState<Role[]>([{ ...EMPTY_ROLE }]);
  const [benefits, setBenefits] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function updateRole(index: number, key: keyof Role, value: string) {
    setRoles((prev) => prev.map((item, idx) => (idx === index ? { ...item, [key]: value } : item)));
  }

  function toggleBenefit(value: string) {
    setBenefits((prev) => (prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setFeedback("");

    try {
      const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
      const response = await fetch(`${apiBase}/demand-requests`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          company_name: companyName.trim(),
          contact_person: contactPerson.trim(),
          email: email.trim(),
          mobile_number_1: mobile1.trim(),
          mobile_number_2: mobile2.trim() || null,
          country: country.trim(),
          job_requirements: roles.map((role) => ({
            job_role: role.job_role.trim(),
            workers: Number(role.workers || 0),
            gender: role.gender.trim() || null,
            basic_salary: role.basic_salary ? Number(role.basic_salary) : null,
          })),
          benefits,
          notes: notes.trim() || null,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
        errors?: Record<string, string[]>;
      };
      if (response.ok) {
        setState("success");
        setFeedback(payload.message ?? t.success);
        setCompanyName("");
        setContactPerson("");
        setEmail("");
        setMobile1("");
        setMobile2("");
        setCountry("");
        setRoles([{ ...EMPTY_ROLE }]);
        setBenefits([]);
        setNotes("");
        return;
      }

      const firstError = payload.errors ? Object.values(payload.errors).flat()[0] : "";
      setState("error");
      setFeedback(firstError || payload.message || t.failed);
    } catch {
      setState("error");
      setFeedback(t.failed);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8 rounded-3xl border border-[var(--color-border)] bg-white p-6 md:p-8">
      <div>
        <h1 className="text-3xl font-semibold text-[var(--foreground)]">{t.title}</h1>
        <p className="mt-2 text-slate-600">{t.subtitle}</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">{t.clientInfo}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Input placeholder={t.companyName} value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
          <Input placeholder={t.contactPerson} value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} required />
          <Input type="email" placeholder={t.email} value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input placeholder={t.mobile1} value={mobile1} onChange={(e) => setMobile1(e.target.value)} required />
          <Input placeholder={t.mobile2} value={mobile2} onChange={(e) => setMobile2(e.target.value)} />
          <Input placeholder={t.country} value={country} onChange={(e) => setCountry(e.target.value)} required />
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-[var(--foreground)]">{t.requirements}</h2>
          <p className="text-sm text-slate-600">{t.requirementsHint}</p>
        </div>
        <div className="space-y-3">
          {roles.map((role, index) => (
            <div key={`${index}-${role.job_role}`} className="grid gap-3 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.9fr_auto]">
              <Input
                placeholder={t.jobRole}
                value={role.job_role}
                onChange={(e) => updateRole(index, "job_role", e.target.value)}
                required
              />
              <Input
                type="number"
                min={1}
                placeholder={t.workers}
                value={role.workers}
                onChange={(e) => updateRole(index, "workers", e.target.value)}
                required
              />
              <Input placeholder={t.gender} value={role.gender} onChange={(e) => updateRole(index, "gender", e.target.value)} />
              <Input
                type="number"
                min={0}
                step="0.01"
                placeholder={t.salary}
                value={role.basic_salary}
                onChange={(e) => updateRole(index, "basic_salary", e.target.value)}
              />
              {roles.length > 1 ? (
                <Button type="button" variant="ghost" onClick={() => setRoles((prev) => prev.filter((_, i) => i !== index))}>
                  Remove
                </Button>
              ) : (
                <span />
              )}
            </div>
          ))}
        </div>
        <Button type="button" variant="outline" onClick={() => setRoles((prev) => [...prev, { ...EMPTY_ROLE }])}>
          {t.addRole}
        </Button>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-[var(--foreground)]">{t.benefits}</h2>
          <p className="text-sm text-slate-600">{t.benefitsHint}</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {BENEFIT_OPTIONS.map((benefit) => (
            <label
              key={benefit}
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${
                benefits.includes(benefit) ? "border-[var(--color-primary)] bg-[#edf3ff]" : "border-[var(--color-border)]"
              }`}
            >
              <input type="checkbox" checked={benefits.includes(benefit)} onChange={() => toggleBenefit(benefit)} />
              <span className="text-sm text-[var(--foreground)]">{benefit}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">{t.notes}</h2>
        <Textarea rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </section>

      {feedback ? (
        <p className={`text-sm ${state === "success" ? "text-emerald-600" : "text-red-600"}`}>{feedback}</p>
      ) : null}
      <Button type="submit" className="w-full justify-center text-base" disabled={state === "submitting"}>
        {t.submit}
      </Button>
    </form>
  );
}
