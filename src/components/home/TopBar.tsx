import Link from "next/link";
import { Container } from "@/components/layout/Container";
import type { Locale } from "@/lib/i18n/config";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";
import { TopBarAuthLinks } from "./TopBarAuthLinks";

type TopBarProps = {
  dictionary: HomeDictionary["topBar"];
  locale: Locale;
  langLabel: string;
};

export function TopBar({ dictionary, locale, langLabel }: TopBarProps) {
  const oppositeLocale = locale === "en" ? "ne" : "en";

  return (
    <div className="border-b border-white/10 bg-[#f7f9ff] text-xs text-slate-600">
      <Container className="flex min-h-9 items-center justify-between gap-3 py-1">
        <div className="flex items-center gap-3">
          <span>{dictionary.license}</span>
          <Link
            href={`/${oppositeLocale}`}
            className="rounded-full border border-[var(--color-border)] bg-white px-2.5 py-1 font-semibold uppercase tracking-wide text-slate-700 transition-colors hover:bg-slate-50"
          >
            {langLabel}: {oppositeLocale}
          </Link>
        </div>
        <div className="flex items-center gap-3 text-right">
          <span className="hidden sm:inline">{dictionary.phone}</span>
          <span>{dictionary.mobile}</span>
          <TopBarAuthLinks locale={locale} />
        </div>
      </Container>
    </div>
  );
}
