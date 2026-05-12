export type NamedOption = { id: number; name: string };

export type JobListItem = {
  id: number;
  title: string;
  lot_number: string | null;
  vacancy_count: number;
  basic_salary: string;
  estimated_gross_salary: string;
  currency: string;
  work_hours_per_day: number;
  work_days_per_month: number;
  overtime_allowed: boolean;
  demand_image_url: string | null;
  company?: NamedOption | null;
  country?: NamedOption | null;
  category?: NamedOption | null;
  type?: NamedOption | null;
};

export type JobDetail = JobListItem & {
  description: string;
  requirements: string | null;
  benefits: string | null;
  overtime_rate: string | null;
  published_at: string | null;
  expires_at: string | null;
};

type LaravelPaginatedResponse<T> = {
  data?: T[];
  meta?: {
    current_page?: number;
    last_page?: number;
  };
};

type LaravelResourceResponse<T> = {
  data?: T;
};

export type ListJobsInput = {
  search?: string;
  show_expired?: string;
  country_id?: string;
  category_id?: string;
  type_id?: string;
  company_id?: string;
  page?: string;
};

function getApiBaseUrl() {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api";
}

export async function listJobs(filters: ListJobsInput) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });

  const baseUrl = getApiBaseUrl().replace(/\/$/, "");
  const response = await fetch(`${baseUrl}/jobs?${params.toString()}`, { cache: "no-store" });
  if (!response.ok) {
    return { jobs: [] as JobListItem[], currentPage: 1, lastPage: 1 };
  }

  const payload = (await response.json()) as LaravelPaginatedResponse<JobListItem>;
  return {
    jobs: payload.data ?? [],
    currentPage: payload.meta?.current_page ?? 1,
    lastPage: payload.meta?.last_page ?? 1,
  };
}

export async function getJobDetail(id: string) {
  const response = await fetch(`${getApiBaseUrl()}/jobs/${id}`, { cache: "no-store" });
  if (!response.ok) return null;

  const payload = (await response.json()) as LaravelResourceResponse<JobDetail>;
  return payload.data ?? null;
}
