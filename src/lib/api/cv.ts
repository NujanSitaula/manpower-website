import { getAuthToken } from "@/lib/auth";

export type CvEntry = {
  id: number;
  section: string;
  entry_key: string;
  sort_order: number;
  is_primary: boolean;
  payload: Record<string, unknown>;
};

export type CvDraft = {
  id: string;
  status: string;
  completion_percent: number;
  last_step: string | null;
  template_key: string;
  meta: Record<string, unknown> | null;
  entries: CvEntry[];
};

const GUEST_TOKEN_KEY = "cv_guest_token_v1";

function getApiBase() {
  return (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
}

export function getOrCreateGuestToken() {
  if (typeof window === "undefined") return "";
  const existing = window.localStorage.getItem(GUEST_TOKEN_KEY);
  if (existing) return existing;
  const token = crypto.randomUUID();
  window.localStorage.setItem(GUEST_TOKEN_KEY, token);
  return token;
}

function headers(guestToken: string) {
  const token = getAuthToken();
  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Guest-Token": guestToken,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function createOrResumeDraft(guestToken: string) {
  const response = await fetch(`${getApiBase()}/cv/drafts`, {
    method: "POST",
    headers: headers(guestToken),
    body: JSON.stringify({ template_key: "professional_v1" }),
  });
  const payload = (await response.json()) as { data: CvDraft };
  return payload.data;
}

export async function getDraft(guestToken: string, draftId: string) {
  const token = getAuthToken();
  const response = await fetch(`${getApiBase()}/cv/drafts/${draftId}`, {
    headers: {
      Accept: "application/json",
      "X-Guest-Token": guestToken,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });
  const payload = (await response.json()) as { data: CvDraft };
  return payload.data;
}

export async function updateDraftMeta(
  guestToken: string,
  draftId: string,
  data: Partial<Pick<CvDraft, "last_step" | "completion_percent">> & { meta?: Record<string, unknown> },
) {
  const response = await fetch(`${getApiBase()}/cv/drafts/${draftId}`, {
    method: "PATCH",
    headers: headers(guestToken),
    body: JSON.stringify(data),
  });
  const payload = (await response.json()) as { data: CvDraft };
  return payload.data;
}

export async function upsertEntry(
  guestToken: string,
  draftId: string,
  data: {
    section: string;
    entry_key: string;
    sort_order?: number;
    is_primary?: boolean;
    payload: Record<string, unknown>;
  },
) {
  const response = await fetch(`${getApiBase()}/cv/drafts/${draftId}/entries`, {
    method: "POST",
    headers: headers(guestToken),
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function submitDraft(guestToken: string, draftId: string) {
  const response = await fetch(`${getApiBase()}/cv/drafts/${draftId}/submit`, {
    method: "POST",
    headers: headers(guestToken),
    body: JSON.stringify({ confirm: true }),
  });
  return response;
}

export function getPdfUrl(draftId: string) {
  return `${getApiBase()}/cv/drafts/${draftId}/pdf`;
}
