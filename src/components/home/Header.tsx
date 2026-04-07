import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n/config";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type HeaderProps = {
  locale: Locale;
  dictionary: HomeDictionary["nav"];
};

const navHrefByIndex = (locale: Locale, index: number) => {
  if (index === 0) return `/${locale}`;
  if (index === 1) return `/${locale}/about-us`;
  if (index === 2) return `/${locale}/services`;
  return "#";
};

export function Header({ locale, dictionary }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-white/95 backdrop-blur">
      <Container className="flex min-h-18 items-center justify-between gap-3 md:gap-6">
        <Link href={`/${locale}`} className="flex items-center">
          <Image
            src="/HR%20INTL%20LOGO.png"
            alt="HR International logo"
            width={140}
            height={44}
            className="h-10 w-auto object-contain sm:h-11"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-700 xl:flex">
          {dictionary.links.map((link, index) => (
            <Link key={link} href={navHrefByIndex(locale, index)} className="hover:text-[var(--color-primary)]">
              {link}
            </Link>
          ))}
          <Link href={`/${locale}/contact`} className="hover:text-[var(--color-primary)]">
            {dictionary.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <Button variant="outline">{dictionary.cvBuilder}</Button>
            <Button variant="primary" className="px-4 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm">
              {dictionary.jobs}
            </Button>
          </div>

          <details className="relative xl:hidden">
            <summary className="list-none rounded-xl border border-[var(--color-border)] px-3 py-2 text-sm font-semibold text-slate-700">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden>☰</span>
                <span>Menu</span>
              </span>
            </summary>
            <div className="absolute right-0 top-12 w-64 rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[0_10px_24px_rgba(15,28,63,0.12)]">
              <ul className="space-y-2 text-sm text-slate-700">
                {dictionary.links.map((link, index) => (
                  <li key={link}>
                    <Link
                      href={navHrefByIndex(locale, index)}
                      className="block rounded-lg px-2 py-1.5 hover:bg-slate-50"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={`/${locale}/contact`}
                    className="block rounded-lg px-2 py-1.5 hover:bg-slate-50"
                  >
                    {dictionary.contact}
                  </Link>
                </li>
              </ul>
              <div className="mt-4 grid gap-2">
                <Button variant="outline" className="w-full justify-center">
                  {dictionary.cvBuilder}
                </Button>
                <Button variant="primary" className="w-full justify-center">
                  {dictionary.jobs}
                </Button>
              </div>
            </div>
          </details>
        </div>
      </Container>
    </header>
  );
}
