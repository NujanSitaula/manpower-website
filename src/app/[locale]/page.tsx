import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/home/CtaSection";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { GlobalReachSection } from "@/components/home/GlobalReachSection";
import { HeroSection } from "@/components/home/HeroSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { RecruitmentProcessSection } from "@/components/home/RecruitmentProcessSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TopBar } from "@/components/home/TopBar";
import { listJobs } from "@/lib/api/jobs";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { isLocale, locales } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const title = locale === "ne" ? "होम" : "Home";
  const description =
    locale === "ne"
      ? "HR International Nepal को आधिकारिक पोर्टल, जहाँबाट अन्तर्राष्ट्रिय रोजगारी अवसर खोज्न सकिन्छ।"
      : "Official HR International Nepal portal to explore international job opportunities.";

  return buildPageMetadata({
    locale,
    title,
    description,
    pathname: `/${locale}`,
  });
}

export default async function LocalePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const optionsResponse = await listJobs({});
  const countriesMap = new Map<number, string>();

  optionsResponse.jobs.forEach((job) => {
    if (job.country) countriesMap.set(job.country.id, job.country.name);
  });

  const countries = Array.from(countriesMap.entries()).map(([id, name]) => ({ id, name }));

  return (
    <main>
      <TopBar
        dictionary={dictionary.topBar}
        locale={locale}
        langLabel={dictionary.nav.langLabel}
      />
      <Header locale={locale} dictionary={dictionary.nav} />
      <HeroSection
        locale={locale}
        dictionary={{
          hero: dictionary.hero,
          search: dictionary.search,
          chips: dictionary.chips,
        }}
        countries={countries}
      />
      <RecruitmentProcessSection dictionary={dictionary.process} />
      <GlobalReachSection dictionary={dictionary.globalReach} />
      <TestimonialsSection dictionary={dictionary.testimonials} />
      <CtaSection locale={locale} dictionary={dictionary.cta} />
      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}
