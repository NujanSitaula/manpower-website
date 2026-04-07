import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

function getLanguageAlternates(pathname: string) {
  const cleaned = pathname.replace(/^\/+/, "");
  const pathWithoutLocale = cleaned.replace(/^(en|ne)(\/|$)/, "");
  const suffix = pathWithoutLocale ? `/${pathWithoutLocale}` : "";

  return locales.reduce<Record<string, string>>((acc, locale) => {
    acc[locale] = `${getSiteUrl()}/${locale}${suffix}`;
    return acc;
  }, {});
}

export function buildPageMetadata({
  locale,
  title,
  description,
  pathname,
}: {
  locale: Locale;
  title: string;
  description: string;
  pathname: string;
}): Metadata {
  const url = `${getSiteUrl()}${pathname}`;
  const languages = getLanguageAlternates(pathname);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...languages,
        "x-default": `${getSiteUrl()}/${defaultLocale}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "HR International Nepal",
      locale: locale === "ne" ? "ne_NP" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
