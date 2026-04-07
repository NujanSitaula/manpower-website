import { Container } from "@/components/layout/Container";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type GlobalReachSectionProps = {
  dictionary: HomeDictionary["globalReach"];
};

export function GlobalReachSection({ dictionary }: GlobalReachSectionProps) {
  return (
    <section className="w-full bg-[#eef3fb] py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-[var(--color-border)] bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
            {dictionary.badge}
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-[var(--foreground)] md:text-4xl">
            {dictionary.title}
          </h2>
          <p className="mt-4 text-slate-600">{dictionary.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {dictionary.regions.map((region) => (
            <article
              key={region.name}
              className="rounded-3xl border border-[var(--color-border)] border-t-4 border-t-[var(--color-primary)] bg-white p-6 shadow-[0_6px_16px_rgba(15,28,63,0.08)]"
            >
              <h3 className="text-lg font-semibold tracking-wide text-[var(--foreground)]">
                {region.name}
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {region.countries.map((country) => (
                  <div
                    key={country.name}
                    className="rounded-2xl border border-[var(--color-border)] bg-white px-3 py-3 text-center shadow-[0_2px_8px_rgba(15,28,63,0.05)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[#f8fbff] text-2xl">
                      <span aria-hidden>{country.flag}</span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-slate-700">{country.name}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
