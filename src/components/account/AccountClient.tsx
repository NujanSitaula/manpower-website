"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { clearAuthSession, getAuthToken, getAuthUser, type AuthUser } from "@/lib/auth";

type AccountClientProps = {
  locale: "en" | "ne";
};

type Application = {
  id: number;
  status: string;
  created_at: string;
  job?: { title?: string; company?: { name?: string } };
};

type CvDraft = {
  id: string;
  status: string;
  updated_at: string;
  completion_percent: number;
};

function formatStatus(status: string) {
  return status
    .split("_")
    .join(" ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatDate(value: string, locale: "en" | "ne") {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString(locale === "ne" ? "ne-NP" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function applicationStatusBadgeClass(status: string) {
  const normalized = status.toLowerCase();
  if (normalized === "received") return "bg-sky-100 text-sky-700";
  if (normalized === "screening") return "bg-amber-100 text-amber-700";
  if (normalized === "shortlisted") return "bg-emerald-100 text-emerald-700";
  if (normalized === "rejected") return "bg-rose-100 text-rose-700";
  if (normalized === "hired") return "bg-green-100 text-green-700";
  return "bg-slate-100 text-slate-700";
}

export function AccountClient({ locale }: AccountClientProps) {
  const router = useRouter();
  const [user] = useState<AuthUser | null>(() => getAuthUser());
  const [applications, setApplications] = useState<Application[]>([]);
  const [drafts, setDrafts] = useState<CvDraft[]>([]);
  const [loading, setLoading] = useState<boolean>(() => Boolean(getAuthToken() && getAuthUser()));
  const [phone, setPhone] = useState("");
  const [linkMessage, setLinkMessage] = useState("");

  const t =
    locale === "ne"
      ? {
          title: "मेरो खाता",
          apps: "जागिर आवेदन ट्र्याकिङ",
          drafts: "सीभी ड्राफ्टहरू",
          noApps: "अहिलेसम्म कुनै आवेदन छैन।",
          noDrafts: "अहिलेसम्म कुनै CV ड्राफ्ट छैन।",
          linkTitle: "फोन नम्बरबाट पुराना आवेदन लिंक गर्नुहोस्",
          linkButton: "लिंक गर्नुहोस्",
          logout: "लगआउट",
          loginRequired: "खाता हेर्न लगइन आवश्यक छ।",
          continueDraft: "ड्राफ्ट खोल्नुहोस्",
          downloadPdf: "PDF डाउनलोड",
          status: "स्थिति",
          completion: "पूर्णता",
          updated: "अन्तिम अपडेट",
        }
      : {
          title: "My Account",
          apps: "Job Application Tracking",
          drafts: "CV Drafts",
          noApps: "No job applications yet.",
          noDrafts: "No CV drafts yet.",
          linkTitle: "Link previous applications by phone number",
          linkButton: "Link Applications",
          logout: "Logout",
          loginRequired: "Login is required to view account.",
          continueDraft: "Continue Draft",
          downloadPdf: "Download PDF",
          status: "Status",
          completion: "Completion",
          updated: "Last updated",
        };

  const loadAccountData = useCallback(async () => {
    const token = getAuthToken();
    if (!token || !user) return;
    const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");

    const [appsRes, draftsRes] = await Promise.all([
      fetch(`${apiBase}/account/applications`, {
        headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      }),
      fetch(`${apiBase}/account/cv-drafts`, {
        headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      }),
    ]);

    const appsJson = (await appsRes.json()) as { data?: Application[] };
    const draftsJson = (await draftsRes.json()) as { data?: CvDraft[] };
    setApplications(appsJson.data ?? []);
    setDrafts(draftsJson.data ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    const token = getAuthToken();
    if (!token || !user) {
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadAccountData();
  }, [user, loadAccountData]);

  async function linkByPhone(event: React.FormEvent) {
    event.preventDefault();
    const token = getAuthToken();
    if (!token || !phone.trim()) return;

    const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
    const response = await fetch(`${apiBase}/account/link-applications-by-phone`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ phone: phone.trim() }),
    });
    const payload = (await response.json()) as { linked_count?: number };
    if (response.ok) {
      setLinkMessage(`${payload.linked_count ?? 0} application(s) linked.`);
      await loadAccountData();
    } else {
      setLinkMessage("Could not link applications.");
    }
  }

  async function logout() {
    const token = getAuthToken();
    const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
    if (token) {
      await fetch(`${apiBase}/auth/logout`, {
        method: "POST",
        headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      });
    }
    clearAuthSession();
    router.push(`/${locale}/login`);
    router.refresh();
  }

  async function downloadDraftPdf(draftId: string) {
    const token = getAuthToken();
    if (!token) return;
    const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
    const response = await fetch(`${apiBase}/cv/drafts/${draftId}/pdf`, {
      headers: { Accept: "application/pdf", Authorization: `Bearer ${token}` },
    });
    if (!response.ok) return;
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "professional-cv.pdf";
    link.click();
    URL.revokeObjectURL(url);
  }

  if (loading) return <p className="text-slate-600">Loading...</p>;
  if (!user) {
    return (
      <div className="rounded-3xl border border-[var(--color-border)] bg-white p-8">
        <p className="text-slate-700">{t.loginRequired}</p>
        <a href={`/${locale}/login`} className="mt-3 inline-flex text-sm text-[var(--color-primary)]">
          Login
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold text-[var(--foreground)]">{t.title}</h1>
            <p className="mt-1 text-sm text-slate-600">{user.name} / {user.email}</p>
          </div>
          <Button variant="outline" onClick={logout}>{t.logout}</Button>
        </div>
      </div>

      <div className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">{t.linkTitle}</h2>
        <form onSubmit={linkByPhone} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Input
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="sm:max-w-sm"
          />
          <Button type="submit">{t.linkButton}</Button>
        </form>
        {linkMessage ? <p className="mt-3 text-sm text-slate-600">{linkMessage}</p> : null}
      </div>

      <div className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">{t.apps}</h2>
        <div className="mt-4 space-y-3">
          {applications.length === 0 ? <p className="text-sm text-slate-600">{t.noApps}</p> : null}
          {applications.map((app) => (
            <article
              key={app.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-[var(--color-border)] p-4"
            >
              <div className="min-w-0">
                <p className="font-semibold">{app.job?.title ?? "-"}</p>
                <p className="text-sm text-slate-600">{app.job?.company?.name ?? "-"}</p>
              </div>
              <p
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${applicationStatusBadgeClass(
                  app.status,
                )}`}
              >
                {formatStatus(app.status)}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">{t.drafts}</h2>
        <div className="mt-4 space-y-3">
          {drafts.length === 0 ? <p className="text-sm text-slate-600">{t.noDrafts}</p> : null}
          {drafts.map((draft) => (
            <article key={draft.id} className="rounded-2xl border border-[var(--color-border)] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 text-sm text-slate-600">
                  <p>
                    {t.status}:{" "}
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-slate-700">
                      {formatStatus(draft.status)}
                    </span>
                  </p>
                  <p>{t.completion}: {draft.completion_percent}%</p>
                  <p>{t.updated}: {formatDate(draft.updated_at, locale)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {draft.status !== "submitted" ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.push(`/${locale}/cv-builder?draft=${encodeURIComponent(draft.id)}`)}
                    >
                      {t.continueDraft}
                    </Button>
                  ) : null}
                  <Button type="button" variant="accent" onClick={() => downloadDraftPdf(draft.id)}>
                    {t.downloadPdf}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
