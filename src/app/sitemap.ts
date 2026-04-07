import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { getSiteUrl } from "@/lib/seo";

const localizedPaths = [
  "",
  "/about-us",
  "/services",
  "/contact",
  "/jobs",
  "/cv-builder",
  "/login",
  "/signup",
  "/account",
  "/info/submit-demand-form",
  "/info/how-it-works",
  "/info/testimonials",
  "/info/licenses-certificates",
  "/info/privacy-policy",
  "/info/general-application",
  "/info/request-manpower",
  "/info/countries",
  "/info/uae",
  "/info/qatar",
  "/info/saudi-arabia",
  "/info/malaysia",
  "/info/romania",
  "/info/recruitment-procedure",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const baseUrl = getSiteUrl();

  return locales.flatMap((locale) =>
    localizedPaths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
  );
}
