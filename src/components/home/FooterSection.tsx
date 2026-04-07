import Image from "next/image";
import { Container } from "@/components/layout/Container";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type FooterSectionProps = {
  dictionary: HomeDictionary["footer"];
};

export function FooterSection({ dictionary }: FooterSectionProps) {
  return (
    <footer className="w-full border-t border-[var(--color-border)] bg-[#f4f7fc] pt-16 text-slate-700">
      <Container>
        <div className="grid gap-10 pb-10 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/HR%20INTL%20LOGO.png"
              alt="HR International logo"
              width={180}
              height={56}
              className="h-14 w-auto object-contain"
            />
            <p className="mt-4 text-sm">{dictionary.about.license}</p>
            <p className="mt-1 text-sm">{dictionary.about.certification}</p>
            <p className="mt-4 max-w-sm text-sm leading-7">{dictionary.about.description}</p>

            <h4 className="mt-6 text-base font-semibold text-[var(--foreground)]">
              {dictionary.about.officeTitle}
            </h4>
            <p className="mt-2 text-sm">{dictionary.about.officeAddress}</p>
            <p className="mt-1 text-sm">{dictionary.about.officeContact}</p>
            <p className="mt-1 text-sm">{dictionary.about.officeEmail}</p>
          </div>

          {dictionary.columns.map((column) => (
            <div key={column.title}>
              <h4 className="text-lg font-semibold text-[var(--foreground)]">{column.title}</h4>
              <ul className="mt-4 space-y-2 text-sm">
                {column.links.map((link) => (
                  <li key={link} className="transition-colors hover:text-[var(--color-primary)]">
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <div className="mt-6 border-t border-[var(--color-border)] py-4">
        <Container>
          <p className="text-center text-xs text-slate-500">{dictionary.copyright}</p>
        </Container>
      </div>
    </footer>
  );
}
