import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TopBar } from "@/components/home/TopBar";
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
    title: locale === "ne" ? "हाम्रो बारेमा" : "About Us",
    description:
      locale === "ne"
        ? "HR International Nepal को परिचय, दृष्टिकोण, उद्देश्य र नेतृत्व सन्देश।"
        : "Learn about HR International Nepal, our vision, mission, and leadership message.",
    pathname: `/${locale}/about-us`,
  });
}

export default async function AboutUsPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const about = dictionary.aboutPage;

  return (
    <main>
      <TopBar
        dictionary={dictionary.topBar}
        locale={locale}
        langLabel={dictionary.nav.langLabel}
      />
      <Header locale={locale} dictionary={dictionary.nav} />

      <section className="bg-[#123a7d] py-16 text-white">
        <Container>
          <h1 className="text-4xl font-semibold md:text-5xl">{about.heroTitle}</h1>
          <p className="mt-4 max-w-3xl text-white/85">{about.heroSubtitle}</p>
        </Container>
      </section>

      <section className="bg-[#f4f7fc] py-16">
        <Container>
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-semibold text-[var(--foreground)]">{about.introTitle}</h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">{about.introBody}</p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-14">
            <article>
              <h2 className="text-3xl font-semibold text-[var(--foreground)]">{about.visionTitle}</h2>
              <p className="mt-5 leading-8 text-slate-700">{about.visionBody}</p>
            </article>
            <article className="md:border-l md:border-[var(--color-border)] md:pl-10">
              <h2 className="text-3xl font-semibold text-[var(--foreground)]">{about.missionTitle}</h2>
              <p className="mt-5 leading-8 text-slate-700">{about.missionBody}</p>
            </article>
          </div>
        </Container>
      </section>

      <section className="bg-[#f4f7fc] py-16">
        <Container>
          <div className="grid gap-8 rounded-3xl border border-[var(--color-border)] bg-white p-8 md:grid-cols-[360px_1fr] md:p-10">
            <div className="overflow-hidden rounded-3xl border border-[var(--color-border)]">
              <Image
                src="/chairman-placeholder.svg"
                alt="Chairman portrait"
                width={900}
                height={1200}
                className="h-full min-h-[420px] w-full object-cover"
                priority
              />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-primary)]">
                {about.chairmanTitle}
              </p>
              <h3 className="mt-3 text-3xl font-semibold text-[var(--foreground)]">
                {about.chairmanMessageTitle}
              </h3>
              <p className="mt-5 max-w-3xl leading-8 text-slate-700">{about.chairmanMessage}</p>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)] text-lg font-semibold text-white">
                  {about.chairmanName
                    .split(" ")
                    .slice(0, 2)
                    .map((value) => value[0])
                    .join("")
                    .toUpperCase()}
                </div>
                <div>
                  <p className="text-lg font-semibold text-[var(--foreground)]">
                    {about.chairmanName}
                  </p>
                  <p className="text-sm text-slate-600">{about.chairmanRole}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}
