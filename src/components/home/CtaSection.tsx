import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n/config";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type CtaSectionProps = {
  locale: Locale;
  dictionary: HomeDictionary["cta"];
};

export function CtaSection({ locale, dictionary }: CtaSectionProps) {
  return (
    <section className="w-full bg-[#eaf1ff] pb-24 pt-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-[var(--color-border)] bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
            {dictionary.badge}
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-[var(--foreground)] md:text-4xl">
            {dictionary.title}
          </h2>
          <p className="mt-4 text-slate-600">{dictionary.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <article className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-[#edf3ff] p-7">
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[var(--color-primary)]/8" />
            <h3 className="text-xl font-semibold text-[var(--foreground)]">
              {dictionary.recruiter.title}
            </h3>
            <p className="mt-3 max-w-md leading-7 text-slate-600">
              {dictionary.recruiter.description}
            </p>
            <div className="mt-6">
              <Link href={`/${locale}/info/submit-demand-form`}>
                <Button variant="primary">{dictionary.recruiter.button}</Button>
              </Link>
            </div>
          </article>

          <article className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-[#fff7e6] p-7">
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[var(--color-accent)]/15" />
            <h3 className="text-xl font-semibold text-[var(--foreground)]">
              {dictionary.jobSeeker.title}
            </h3>
            <p className="mt-3 max-w-md leading-7 text-slate-600">
              {dictionary.jobSeeker.description}
            </p>
            <div className="mt-6">
              <Link href={`/${locale}/jobs`}>
                <Button variant="accent">{dictionary.jobSeeker.button}</Button>
              </Link>
            </div>
          </article>
        </div>

        <div className="mt-12">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent" />
          <p className="mt-4 text-center text-sm text-slate-500">
            Designed for both employers and job seekers.
          </p>
        </div>
      </Container>
    </section>
  );
}
