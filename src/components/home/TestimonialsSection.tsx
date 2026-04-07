import { Container } from "@/components/layout/Container";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type TestimonialsSectionProps = {
  dictionary: HomeDictionary["testimonials"];
};

function initialsFromName(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((part) => part[0]?.toUpperCase() ?? "").join("");
}

export function TestimonialsSection({ dictionary }: TestimonialsSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#0f2f6a] via-[#173f84] to-[#0c2b60] py-20 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.12),transparent_60%)]" />
      <Container>
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[#ffd36d]">
            {dictionary.badge}
          </span>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">{dictionary.title}</h2>
          <p className="mt-4 text-white/80">{dictionary.subtitle}</p>
        </div>

        <div className="relative z-10 mt-12 grid gap-6 md:grid-cols-3 md:auto-rows-fr">
          {dictionary.items.map((item) => (
            <article
              key={`${item.name}-${item.company}`}
              className="flex h-full flex-col rounded-3xl border border-white/15 bg-white/8 p-6 backdrop-blur-sm"
            >
              <div className="text-4xl leading-none text-[#ffd36d]">&ldquo;</div>
              <p className="mt-4 flex-1 leading-7 text-white/90">{item.quote}</p>

              <div className="mt-6 border-t border-white/15 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-sm font-semibold text-white">
                    {initialsFromName(item.name)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs uppercase tracking-wide text-[#ffd36d]">
                      {item.role}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs uppercase tracking-wide text-white/75">
                  {item.company}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
