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
import { getDictionary } from "@/lib/i18n/getDictionary";
import { isLocale, locales } from "@/lib/i18n/config";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocalePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <main>
      <TopBar
        dictionary={dictionary.topBar}
        locale={locale}
        langLabel={dictionary.nav.langLabel}
      />
      <Header locale={locale} dictionary={dictionary.nav} />
      <HeroSection
        dictionary={{
          hero: dictionary.hero,
          search: dictionary.search,
          chips: dictionary.chips,
        }}
      />
      <RecruitmentProcessSection dictionary={dictionary.process} />
      <GlobalReachSection dictionary={dictionary.globalReach} />
      <TestimonialsSection dictionary={dictionary.testimonials} />
      <CtaSection dictionary={dictionary.cta} />
      <NewsletterSection dictionary={dictionary.newsletter} />
      <FooterSection dictionary={dictionary.footer} />
    </main>
  );
}
