import type { Metadata } from "next";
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
    title: locale === "ne" ? "हाम्रा सेवाहरू" : "Our Services",
    description:
      locale === "ne"
        ? "रोजगारदाता र वैदेशिक रोजगार खोज्नेका लागि HR International को पूर्ण म्यानपावर सेवाहरू।"
        : "End-to-end manpower and recruitment services for employers and overseas job seekers.",
    pathname: `/${locale}/services`,
  });
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const services = dictionary.servicesPage;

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
          <h1 className="text-4xl font-semibold md:text-5xl">{services.heroTitle}</h1>
          <p className="mt-4 max-w-3xl text-white/85">{services.heroSubtitle}</p>
        </Container>
      </section>

      <section className="bg-[#f4f7fc] py-16">
        <Container>
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-semibold text-[var(--foreground)]">
              {services.sectionTitle}
            </h2>
            <p className="mt-4 text-slate-600">{services.sectionSubtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.services.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-[var(--color-border)] bg-white p-7"
              >
                <h3 className="text-xl font-semibold text-[var(--foreground)]">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-14">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--foreground)]">
                {services.industriesTitle}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {services.industries.map((industry) => (
                  <span
                    key={industry}
                    className="rounded-full border border-[var(--color-border)] bg-[#f7faff] px-4 py-1.5 text-sm text-slate-700"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:border-l md:border-[var(--color-border)] md:pl-10">
              <h3 className="text-2xl font-semibold text-[var(--foreground)]">
                {services.processTitle}
              </h3>
              <ol className="mt-5 space-y-3">
                {services.processSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-semibold text-white">
                      {idx + 1}
                    </span>
                    <span className="leading-7 text-slate-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#eef3fb] py-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h3 className="text-3xl font-semibold text-[var(--foreground)]">
              {services.closingTitle}
            </h3>
            <p className="mt-4 leading-8 text-slate-700">{services.closingBody}</p>
          </div>
        </Container>
      </section>

      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}
