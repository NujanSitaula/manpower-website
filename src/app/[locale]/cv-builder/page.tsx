import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TopBar } from "@/components/home/TopBar";
import { CvBuilderClient } from "@/components/cv/CvBuilderClient";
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
    title: locale === "ne" ? "सीभी बिल्डर" : "CV Builder",
    description:
      locale === "ne"
        ? "व्यावसायिक सीभी तयार गर्नुहोस्, ड्राफ्ट सेभ गर्नुहोस् र PDF डाउनलोड गर्नुहोस्।"
        : "Build a professional CV, save drafts, and download as PDF.",
    pathname: `/${locale}/cv-builder`,
  });
}

export default async function CvBuilderPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const cvBuilder = dictionary.cvBuilderPage;

  return (
    <main>
      <TopBar dictionary={dictionary.topBar} locale={locale} langLabel={dictionary.nav.langLabel} />
      <Header locale={locale} dictionary={dictionary.nav} />

      <section className="bg-[#123a7d] py-16 text-white">
        <Container>
          <h1 className="text-4xl font-semibold md:text-5xl">{cvBuilder.heroTitle}</h1>
          <p className="mt-4 max-w-3xl text-white/85">{cvBuilder.heroSubtitle}</p>
        </Container>
      </section>

      <section className="bg-[#f4f7fc] py-10">
        <Container>
          <CvBuilderClient locale={locale} copy={cvBuilder} />
        </Container>
      </section>

      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}
