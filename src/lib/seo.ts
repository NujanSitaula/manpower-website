import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/lib/i18n/config";

/** Env keys tried in order (first wins). All are server-readable; use NEXT_PUBLIC_* if the value must exist in the browser bundle. */
const SITE_ORIGIN_ENV_KEYS = [
  "NEXT_PUBLIC_SITE_URL",
  "SITE_URL",
  "APP_URL",
] as const;

/**
 * Canonical site origin for sitemaps, robots.txt, metadata, and absolute URLs.
 * Set in Coolify (or any host), for example `SITE_URL=https://yourdomain.com` or `NEXT_PUBLIC_SITE_URL=...`.
 */
export function getSiteUrl() {
  for (const key of SITE_ORIGIN_ENV_KEYS) {
    const raw = process.env[key]?.trim();
    if (raw) return raw.replace(/\/$/, "");
  }
  return "http://localhost:3000".replace(/\/$/, "");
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
