import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n/config";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";
import { CategoryChips } from "./CategoryChips";
import { JobSearchBar } from "./JobSearchBar";

type HeroSectionProps = {
  locale: Locale;
  dictionary: Pick<HomeDictionary, "hero" | "search" | "chips">;
  countries: Array<{ id: number; name: string }>;
};

export function HeroSection({ locale, dictionary, countries }: HeroSectionProps) {
  const { hero, search, chips } = dictionary;

  return (
    <section className="relative overflow-hidden bg-[#153a80] pb-20 pt-14 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(66,101,174,.35),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:80px_80px]" />

      <Container className="relative z-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Badge>{hero.badge}</Badge>
          <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight md:text-6xl">
            {hero.titleStart}{" "}
            <span className="text-[var(--color-accent)]">{hero.titleHighlight}</span>{" "}
            {hero.titleEnd}
          </h1>
          <p className="mt-5 max-w-2xl text-white/85">{hero.description}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={`/${locale}/jobs`}>
              <Button variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/20">
                {hero.applyCta}
              </Button>
            </Link>
            <Link href={`/${locale}/info/submit-demand-form`}>
              <Button variant="accent">{hero.hireCta}</Button>
            </Link>
          </div>

          <JobSearchBar locale={locale} dictionary={search} countries={countries} />
          <CategoryChips chips={chips} />
        </div>
      </Container>
    </section>
  );
}
