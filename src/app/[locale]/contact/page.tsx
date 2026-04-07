import { notFound } from "next/navigation";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TopBar } from "@/components/home/TopBar";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { isLocale } from "@/lib/i18n/config";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const contact = dictionary.contactPage;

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
          <h1 className="text-4xl font-semibold md:text-5xl">{contact.heroTitle}</h1>
          <p className="mt-4 max-w-3xl text-white/85">{contact.heroSubtitle}</p>
        </Container>
      </section>

      <section className="bg-[#f4f7fc] py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-3xl border border-[var(--color-border)] bg-white p-8">
              <h2 className="text-2xl font-semibold text-[var(--foreground)]">
                {contact.detailsTitle}
              </h2>
              <dl className="mt-6 space-y-4 text-slate-700">
                <div>
                  <dt className="text-sm font-semibold text-slate-500">{contact.phoneLabel}</dt>
                  <dd className="mt-1">+977-1-5901234, 015901235</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-500">{contact.emailLabel}</dt>
                  <dd className="mt-1">info@hrinternational.com.np</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-500">{contact.officeLabel}</dt>
                  <dd className="mt-1">{contact.officeValue}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-500">{contact.hoursLabel}</dt>
                  <dd className="mt-1">{contact.hoursValue}</dd>
                </div>
              </dl>

              <div className="mt-8 rounded-2xl border border-[var(--color-border)] bg-[#f8fbff] p-5">
                <h3 className="text-lg font-semibold text-[var(--foreground)]">{contact.mapTitle}</h3>
                <div className="mt-3 flex h-40 items-center justify-center rounded-xl border border-dashed border-[var(--color-border)] bg-white text-sm text-slate-500">
                  {contact.mapNote}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--color-border)] bg-white p-8">
              <h2 className="text-2xl font-semibold text-[var(--foreground)]">{contact.formTitle}</h2>
              <p className="mt-2 text-slate-600">{contact.formSubtitle}</p>

              <form className="mt-6 space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    {contact.nameLabel}
                  </label>
                  <Input placeholder={contact.nameLabel} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    {contact.emailInputLabel}
                  </label>
                  <Input type="email" placeholder={contact.emailInputLabel} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    {contact.subjectLabel}
                  </label>
                  <Input placeholder={contact.subjectLabel} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    {contact.messageLabel}
                  </label>
                  <textarea
                    className="w-full rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--foreground)] outline-none placeholder:text-slate-400 focus:border-[var(--color-primary)]"
                    rows={6}
                    placeholder={contact.messageLabel}
                  />
                </div>
                <Button type="submit" variant="primary">
                  {contact.submitLabel}
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </section>

      <NewsletterSection dictionary={dictionary.newsletter} />
      <FooterSection dictionary={dictionary.footer} />
    </main>
  );
}
