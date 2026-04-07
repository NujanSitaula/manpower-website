import { Container } from "@/components/layout/Container";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type RecruitmentProcessSectionProps = {
  dictionary: HomeDictionary["process"];
};

export function RecruitmentProcessSection({
  dictionary,
}: RecruitmentProcessSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#f4f7fc] pb-20 pt-20">
      <div className="process-lines pointer-events-none absolute inset-0 opacity-40" />
      <Container>
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold text-[var(--foreground)] md:text-4xl">
            {dictionary.title}
          </h2>
          <p className="mt-4 text-slate-600">{dictionary.subtitle}</p>
          <button className="mt-5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]">
            {dictionary.viewAll} <span aria-hidden>→</span>
          </button>
        </div>

        <div className="relative z-10 mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2 md:auto-rows-fr">
          {dictionary.steps.map((step, index) => (
            <article
              key={step.title}
              className="flex h-full rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-[0_6px_16px_rgba(15,28,63,0.08)] transition-transform duration-300 hover:-translate-y-1 md:p-8"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-primary)]/10 text-xl font-bold text-[var(--color-primary)]">
                  <span>{index + 1}</span>
                </div>
                <div className="flex min-h-[8.5rem] flex-col">
                  <h3 className="text-xl font-semibold text-[var(--foreground)] md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-3xl leading-7 text-slate-600">{step.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
