import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TopBar } from "@/components/home/TopBar";
import { Container } from "@/components/layout/Container";
import { listJobs, type JobListItem } from "@/lib/api/jobs";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value ?? "";
}

function buildPageHref(
  locale: string,
  currentParams: Record<string, string | string[] | undefined>,
  page: number,
) {
  const params = new URLSearchParams();
  const keys = ["search", "country_id", "category_id", "type_id", "company_id", "show_expired"];

  keys.forEach((key) => {
    const value = getParam(currentParams[key]);
    if (value) params.set(key, value);
  });

  params.set("page", String(page));

  return `/${locale}/jobs?${params.toString()}`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  return buildPageMetadata({
    locale,
    title: locale === "ne" ? "रोजगारी अवसरहरू" : "Job Opportunities",
    description:
      locale === "ne"
        ? "देश, श्रेणी, प्रकार र कम्पनी अनुसार फिल्टर गरेर उपयुक्त जागिर खोज्नुहोस्।"
        : "Find manpower jobs by country, category, type, and company filters.",
    pathname: `/${locale}/jobs`,
  });
}

export default async function JobsPage({ params, searchParams }: PageProps) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);

  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const text =
    locale === "ne"
      ? {
          title: "रोजगारी अवसरहरू",
          subtitle: "देश, श्रेणी, प्रकार र कम्पनी अनुसार फिल्टर गरेर उपयुक्त जागिर खोज्नुहोस्।",
          searchLabel: "खोज",
          searchPlaceholder: "जागिर शीर्षक वा lot number...",
          country: "देश",
          category: "श्रेणी",
          type: "प्रकार",
          company: "कम्पनी",
          all: "सबै",
          applyFilters: "फिल्टर लागू गर्नुहोस्",
          clearFilters: "फिल्टर हटाउनुहोस्",
          showExpired: "म्याद सकिएको जागिर देखाउनुहोस्",
          lotNumber: "Lot Number",
          vacancies: "कोटा",
          work: "कार्य समय",
          overtime: "ओभरटाइम",
          basicSalary: "आधार तलब",
          grossSalary: "अनुमानित ग्रस तलब",
          allowed: "अनुमति छ",
          notAllowed: "अनुमति छैन",
          noJobs: "यो फिल्टर अनुसार हाल कुनै जागिर भेटिएन।",
          prev: "अघिल्लो",
          next: "अर्को",
        }
      : {
          title: "Job Opportunities",
          subtitle: "Find manpower jobs using country, category, type, and company filters.",
          searchLabel: "Search",
          searchPlaceholder: "Job title or lot number...",
          country: "Country",
          category: "Category",
          type: "Type",
          company: "Company",
          all: "All",
          applyFilters: "Apply Filters",
          clearFilters: "Clear Filters",
          showExpired: "Show expired jobs",
          lotNumber: "Lot Number",
          vacancies: "Vacancies",
          work: "Work",
          overtime: "Overtime",
          basicSalary: "Basic Salary",
          grossSalary: "Estimated Gross Salary",
          allowed: "Allowed",
          notAllowed: "Not allowed",
          noJobs: "No jobs found for the selected filters.",
          prev: "Previous",
          next: "Next",
        };

  const selectedSearch = getParam(query.search);
  const selectedCountry = getParam(query.country_id);
  const selectedCategory = getParam(query.category_id);
  const selectedType = getParam(query.type_id);
  const selectedCompany = getParam(query.company_id);
  const selectedShowExpired = getParam(query.show_expired);
  const selectedPage = getParam(query.page) || "1";

  const [jobsResponse, optionsResponse] = await Promise.all([
    listJobs({
      search: selectedSearch,
      country_id: selectedCountry,
      category_id: selectedCategory,
      type_id: selectedType,
      company_id: selectedCompany,
      show_expired: selectedShowExpired,
      page: selectedPage,
    }),
    listJobs({}),
  ]);

  const jobs = jobsResponse.jobs;
  const optionsSource = optionsResponse.jobs;
  const countries = new Map<number, string>();
  const categories = new Map<number, string>();
  const types = new Map<number, string>();
  const companies = new Map<number, string>();

  optionsSource.forEach((job) => {
    if (job.country) countries.set(job.country.id, job.country.name);
    if (job.category) categories.set(job.category.id, job.category.name);
    if (job.type) types.set(job.type.id, job.type.name);
    if (job.company) companies.set(job.company.id, job.company.name);
  });

  const currentPage = jobsResponse.currentPage;
  const lastPage = jobsResponse.lastPage;

  return (
    <main>
      <TopBar dictionary={dictionary.topBar} locale={locale} langLabel={dictionary.nav.langLabel} />
      <Header locale={locale} dictionary={dictionary.nav} />

      <section className="bg-[#123a7d] py-16 text-white">
        <Container>
          <h1 className="text-4xl font-semibold md:text-5xl">{text.title}</h1>
          <p className="mt-4 max-w-3xl text-white/85">{text.subtitle}</p>
        </Container>
      </section>

      <section className="bg-[#f4f7fc] py-10">
        <Container>
          <form className="grid gap-3 rounded-3xl border border-[var(--color-border)] bg-white p-5 md:grid-cols-6 md:p-6">
            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                {text.searchLabel}
              </label>
              <input
                name="search"
                defaultValue={selectedSearch}
                placeholder={text.searchPlaceholder}
                className="w-full rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)]"
              />
            </div>

            <FilterSelect name="country_id" label={text.country} value={selectedCountry} items={countries} allLabel={text.all} />
            <FilterSelect name="category_id" label={text.category} value={selectedCategory} items={categories} allLabel={text.all} />
            <FilterSelect name="type_id" label={text.type} value={selectedType} items={types} allLabel={text.all} />
            <FilterSelect name="company_id" label={text.company} value={selectedCompany} items={companies} allLabel={text.all} />
            <label className="md:col-span-6 inline-flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                name="show_expired"
                value="1"
                defaultChecked={selectedShowExpired === "1"}
                className="size-4 rounded border-slate-300"
              />
              {text.showExpired}
            </label>

            <div className="flex items-end gap-2 md:col-span-6">
              <button
                type="submit"
                className="btn-primary inline-flex items-center justify-center rounded-[var(--radius-pill)] px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-colors"
              >
                {text.applyFilters}
              </button>
              <a
                href={`/${locale}/jobs`}
                className="inline-flex items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border)] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-700 transition-colors hover:bg-slate-50"
              >
                {text.clearFilters}
              </a>
            </div>
          </form>
        </Container>
      </section>

      <section className="bg-[#f4f7fc] pb-16">
        <Container>
          {jobs.length === 0 ? (
            <div className="rounded-3xl border border-[var(--color-border)] bg-white p-10 text-center text-slate-600">
              {text.noJobs}
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {jobs.map((job: JobListItem) => (
                <article key={job.id} className="rounded-3xl border border-[var(--color-border)] bg-white p-6">
                  {job.demand_image_url ? (
                    <img
                      src={job.demand_image_url}
                      alt={job.title}
                      className="mb-4 h-44 w-full rounded-2xl border border-[var(--color-border)] object-cover"
                    />
                  ) : null}
                  <h2 className="text-2xl font-semibold text-[var(--foreground)]">{job.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {job.company?.name ?? "-"} / {job.country?.name ?? "-"}
                  </p>
                  {job.lot_number ? (
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
                      {text.lotNumber}: {job.lot_number}
                    </p>
                  ) : null}

                  <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-slate-700">
                    <p>
                      <span className="font-semibold">{text.vacancies}: </span>
                      {job.vacancy_count}
                    </p>
                    <p>
                      <span className="font-semibold">{text.work}: </span>
                      {job.work_hours_per_day}h / {job.work_days_per_month}d
                    </p>
                    <p>
                      <span className="font-semibold">{text.basicSalary}: </span>
                      {job.currency} {job.basic_salary}
                    </p>
                    <p>
                      <span className="font-semibold">{text.grossSalary}: </span>
                      {job.currency} {job.estimated_gross_salary}
                    </p>
                    <p className="col-span-2">
                      <span className="font-semibold">{text.overtime}: </span>
                      {job.overtime_allowed ? text.allowed : text.notAllowed}
                    </p>
                  </div>
                  <div className="mt-5">
                    <Link
                      href={`/${locale}/jobs/${job.id}`}
                      className="btn-primary inline-flex items-center justify-center rounded-[var(--radius-pill)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wide transition-colors"
                    >
                      {locale === "ne" ? "विस्तार हेर्नुहोस्" : "View Details"}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-8 flex items-center justify-center gap-2">
            {currentPage > 1 ? (
              <a
                href={buildPageHref(locale, query, currentPage - 1)}
                className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-2 text-sm text-slate-700 hover:bg-white"
              >
                {text.prev}
              </a>
            ) : null}
            <span className="rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-white px-4 py-2 text-sm text-slate-700">
              {currentPage} / {lastPage}
            </span>
            {currentPage < lastPage ? (
              <a
                href={buildPageHref(locale, query, currentPage + 1)}
                className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-2 text-sm text-slate-700 hover:bg-white"
              >
                {text.next}
              </a>
            ) : null}
          </div>
        </Container>
      </section>

      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}

function FilterSelect({
  name,
  label,
  value,
  items,
  allLabel,
}: {
  name: string;
  label: string;
  value: string;
  items: Map<number, string>;
  allLabel: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</label>
      <select
        name={name}
        defaultValue={value}
        className="w-full rounded-[var(--radius-pill)] border border-[var(--color-border)] px-4 py-3 text-sm outline-none focus:border-[var(--color-primary)]"
      >
        <option value="">{allLabel}</option>
        {Array.from(items.entries()).map(([id, itemName]) => (
          <option key={id} value={id}>
            {itemName}
          </option>
        ))}
      </select>
    </div>
  );
}
