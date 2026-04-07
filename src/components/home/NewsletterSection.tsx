import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type NewsletterSectionProps = {
  dictionary: HomeDictionary["newsletter"];
};

export function NewsletterSection({ dictionary }: NewsletterSectionProps) {
  return (
    <section className="w-full bg-white py-14">
      <Container>
        <div className="rounded-3xl bg-gradient-to-r from-[#123a7d] to-[#1b4d9b] px-6 py-10 text-white md:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[#ffd36d]">
              {dictionary.badge}
            </span>
            <h3 className="mt-4 text-2xl font-semibold md:text-3xl">{dictionary.title}</h3>
            <p className="mt-3 text-white/85">{dictionary.subtitle}</p>
          </div>

          <form className="mx-auto mt-7 grid w-full max-w-2xl gap-3 sm:grid-cols-[1fr_auto]">
            <Input
              type="email"
              placeholder={dictionary.placeholder}
              className="border-white/25 bg-white text-[var(--foreground)]"
            />
            <Button type="submit" variant="accent" className="w-full sm:w-auto">
              {dictionary.button}
            </Button>
          </form>

          <p className="mt-4 text-center text-xs text-white/75">{dictionary.note}</p>
        </div>
      </Container>
    </section>
  );
}
