import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TopBar } from "@/components/home/TopBar";
import { ApplyNowModal } from "@/components/jobs/ApplyNowModal";
import { Container } from "@/components/layout/Container";
import { getJobDetail } from "@/lib/api/jobs";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { isLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string; id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const job = await getJobDetail(id);
  const title = job?.title ?? (locale === "ne" ? "जागिर विवरण" : "Job Details");

  return buildPageMetadata({
    locale,
    title,
    description:
      locale === "ne"
        ? "जागिरको पूर्ण विवरण, तलब र आवेदन जानकारी हेर्नुहोस्।"
        : "View complete job details, salary breakdown, and apply information.",
    pathname: `/${locale}/jobs/${id}`,
  });
}

export default async function JobDetailPage({ params }: PageProps) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const text =
    locale === "ne"
      ? {
          pageTitle: "जागिर विवरण",
          back: "सबै जागिरमा फर्कनुहोस्",
          company: "कम्पनी",
          country: "देश",
          category: "श्रेणी",
          type: "प्रकार",
          lotNumber: "लट नम्बर",
          vacancies: "कोटा",
          workHours: "कार्य घण्टा/दिन",
          workDays: "कार्य दिन/महिना",
          overtime: "ओभरटाइम",
          basicSalary: "आधार तलब",
          overtimeRate: "ओभरटाइम दर",
          grossSalary: "अनुमानित ग्रस तलब",
          description: "कामको विवरण",
          requirements: "आवश्यकता",
          benefits: "सुविधाहरू",
          publishedAt: "प्रकाशित मिति",
          expiresAt: "अन्तिम मिति",
          allowed: "अनुमति छ",
          notAllowed: "अनुमति छैन",
          notAvailable: "उपलब्ध छैन",
          applyNow: "अहिले आवेदन दिनुहोस्",
        }
      : {
          pageTitle: "Job Details",
          back: "Back to all jobs",
          company: "Company",
          country: "Country",
          category: "Category",
          type: "Type",
          lotNumber: "Lot Number",
          vacancies: "Vacancies",
          workHours: "Work Hours/Day",
          workDays: "Work Days/Month",
          overtime: "Overtime",
          basicSalary: "Basic Salary",
          overtimeRate: "Overtime Rate",
          grossSalary: "Estimated Gross Salary",
          description: "Job Description",
          requirements: "Requirements",
          benefits: "Benefits",
          publishedAt: "Published At",
          expiresAt: "Expires At",
          allowed: "Allowed",
          notAllowed: "Not allowed",
          notAvailable: "Not available",
          applyNow: "Apply Now",
        };

  const job = await getJobDetail(id);
  if (!job) notFound();

  return (
    <main>
      <TopBar dictionary={dictionary.topBar} locale={locale} langLabel={dictionary.nav.langLabel} />
      <Header locale={locale} dictionary={dictionary.nav} />

      <section className="bg-[#123a7d] py-16 text-white">
        <Container>
          <p className="text-sm text-white/80">{text.pageTitle}</p>
          <h1 className="mt-2 text-4xl font-semibold md:text-5xl">{job.title}</h1>
          <Link href={`/${locale}/jobs`} className="mt-4 inline-flex text-sm text-white/90 hover:text-white">
            {text.back}
          </Link>
        </Container>
      </section>

      <section className="bg-[#f4f7fc] py-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.95fr]">
            <article className="rounded-3xl border border-[var(--color-border)] bg-white p-7">
              {job.demand_image_url ? (
                <div className="mb-6 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-slate-50">
                  <img
                    src={job.demand_image_url}
                    alt={job.title}
                    className="h-64 w-full object-cover md:h-72"
                  />
                </div>
              ) : null}

              <h2 className="text-2xl font-semibold text-[var(--foreground)]">{text.description}</h2>
              <p className="mt-3 leading-8 text-slate-700">{job.description}</p>

              <h3 className="mt-8 text-xl font-semibold text-[var(--foreground)]">{text.requirements}</h3>
              <p className="mt-3 leading-8 text-slate-700">
                {job.requirements || text.notAvailable}
              </p>

              <h3 className="mt-8 text-xl font-semibold text-[var(--foreground)]">{text.benefits}</h3>
              <p className="mt-3 leading-8 text-slate-700">{job.benefits || text.notAvailable}</p>
            </article>

            <aside className="rounded-3xl border border-[var(--color-border)] bg-white p-7">
              <dl className="space-y-3 text-sm text-slate-700">
                <Row label={text.company} value={job.company?.name} />
                <Row label={text.country} value={job.country?.name} />
                <Row label={text.category} value={job.category?.name} />
                <Row label={text.type} value={job.type?.name} />
                <Row label={text.lotNumber} value={job.lot_number || text.notAvailable} />
                <Row label={text.vacancies} value={String(job.vacancy_count)} />
                <Row label={text.workHours} value={String(job.work_hours_per_day)} />
                <Row label={text.workDays} value={String(job.work_days_per_month)} />
                <Row label={text.overtime} value={job.overtime_allowed ? text.allowed : text.notAllowed} />
                <Row label={text.basicSalary} value={`${job.currency} ${job.basic_salary}`} />
                <Row
                  label={text.overtimeRate}
                  value={job.overtime_rate ? `${job.currency} ${job.overtime_rate}` : text.notAvailable}
                />
                <Row label={text.grossSalary} value={`${job.currency} ${job.estimated_gross_salary}`} />
                <Row
                  label={text.publishedAt}
                  value={job.published_at ? new Date(job.published_at).toLocaleDateString() : text.notAvailable}
                />
                <Row
                  label={text.expiresAt}
                  value={job.expires_at ? new Date(job.expires_at).toLocaleDateString() : text.notAvailable}
                />
              </dl>

              <div className="mt-6">
                <ApplyNowModal locale={locale} jobId={job.id} />
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}

function Row({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-2">
      <dt className="font-semibold text-slate-500">{label}</dt>
      <dd className="text-right text-[var(--foreground)]">{value || "-"}</dd>
    </div>
  );
}
