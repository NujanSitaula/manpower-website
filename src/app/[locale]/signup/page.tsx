import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TopBar } from "@/components/home/TopBar";
import { AuthClient } from "@/components/account/AuthClient";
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
    title: locale === "ne" ? "साइन अप" : "Sign Up",
    description:
      locale === "ne"
        ? "नयाँ खाता बनाउनुहोस् र आवेदन तथा सीभी ड्राफ्ट व्यवस्थापन सुरु गर्नुहोस्।"
        : "Create your account and start managing applications and CV drafts.",
    pathname: `/${locale}/signup`,
  });
}

export default async function SignupPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);

  return (
    <main>
      <TopBar dictionary={dictionary.topBar} locale={locale} langLabel={dictionary.nav.langLabel} />
      <Header locale={locale} dictionary={dictionary.nav} />
      <section className="bg-[#f4f7fc] py-14">
        <Container className="max-w-xl">
          <AuthClient mode="signup" locale={locale} />
        </Container>
      </section>
      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}
