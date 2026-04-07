import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TopBar } from "@/components/home/TopBar";
import { AccountClient } from "@/components/account/AccountClient";
import { Container } from "@/components/layout/Container";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { isLocale } from "@/lib/i18n/config";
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
    title: locale === "ne" ? "मेरो खाता" : "My Account",
    description:
      locale === "ne"
        ? "आवेदन स्थिति ट्र्याक गर्नुहोस् र आफ्नो CV ड्राफ्ट व्यवस्थापन गर्नुहोस्।"
        : "Track your job applications and manage saved CV drafts.",
    pathname: `/${locale}/account`,
  });
}

export default async function AccountPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);

  return (
    <main>
      <TopBar dictionary={dictionary.topBar} locale={locale} langLabel={dictionary.nav.langLabel} />
      <Header locale={locale} dictionary={dictionary.nav} />
      <section className="bg-[#f4f7fc] py-14">
        <Container>
          <AccountClient locale={locale} />
        </Container>
      </section>
      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}
