import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TopBar } from "@/components/home/TopBar";
import { SubmitDemandFormClient } from "@/components/info/SubmitDemandFormClient";
import { Container } from "@/components/layout/Container";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  return buildPageMetadata({
    locale,
    title: locale === "ne" ? "डिमान्ड फारम" : "Submit Demand Form",
    description:
      locale === "ne"
        ? "रोजगारदाताले जनशक्ति आवश्यकताको डिमान्ड फारम पेश गर्न सक्नुहुन्छ।"
        : "Employer form to submit manpower demand and hiring requirements.",
    pathname: `/${locale}/info/submit-demand-form`,
  });
}

export default async function SubmitDemandFormPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);

  return (
    <main>
      <TopBar dictionary={dictionary.topBar} locale={locale} langLabel={dictionary.nav.langLabel} />
      <Header locale={locale} dictionary={dictionary.nav} />

      <section className="bg-[#f4f7fc] py-12">
        <Container>
          <SubmitDemandFormClient locale={locale} />
        </Container>
      </section>

      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}
