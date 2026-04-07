import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import type { HomeDictionary } from "@/lib/i18n/dictionaries/types";

type FooterSectionProps = {
  dictionary: HomeDictionary["footer"];
  locale: "en" | "ne";
};

function getFooterHref(locale: "en" | "ne", label: string) {
  const hrefMap: Record<string, string> = {
    "About Us": `/${locale}/about-us`,
    "हाम्रो बारेमा": `/${locale}/about-us`,
    "Our Services": `/${locale}/services`,
    "हाम्रा सेवाहरू": `/${locale}/services`,
    "Browse Jobs": `/${locale}/jobs`,
    "जागिर हेर्नुहोस्": `/${locale}/jobs`,
    "CV Builder": `/${locale}/cv-builder`,
    "सीभी बिल्डर": `/${locale}/cv-builder`,
    "How It Works": `/${locale}/info/how-it-works`,
    "काम गर्ने प्रक्रिया": `/${locale}/info/how-it-works`,
    Testimonials: `/${locale}/info/testimonials`,
    प्रतिक्रियाहरू: `/${locale}/info/testimonials`,
    "Licenses & Certificates": `/${locale}/info/licenses-certificates`,
    "इजाजतपत्र तथा प्रमाणपत्र": `/${locale}/info/licenses-certificates`,
    "Privacy Policy": `/${locale}/info/privacy-policy`,
    "गोपनीयता नीति": `/${locale}/info/privacy-policy`,
    "General Application": `/${locale}/info/general-application`,
    "सामान्य आवेदन": `/${locale}/info/general-application`,
    "Submit Demand Form": `/${locale}/info/submit-demand-form`,
    "डिमान्ड फारम पठाउनुहोस्": `/${locale}/info/submit-demand-form`,
    "Request Manpower": `/${locale}/info/request-manpower`,
    "जनशक्ति अनुरोध": `/${locale}/info/request-manpower`,
    Countries: `/${locale}/info/countries`,
    देशहरू: `/${locale}/info/countries`,
    UAE: `/${locale}/info/uae`,
    युएई: `/${locale}/info/uae`,
    Qatar: `/${locale}/info/qatar`,
    कतार: `/${locale}/info/qatar`,
    "Saudi Arabia": `/${locale}/info/saudi-arabia`,
    "साउदी अरेबिया": `/${locale}/info/saudi-arabia`,
    Malaysia: `/${locale}/info/malaysia`,
    मलेसिया: `/${locale}/info/malaysia`,
    Romania: `/${locale}/info/romania`,
    रोमानिया: `/${locale}/info/romania`,
    "Recruitment Procedure": `/${locale}/info/recruitment-procedure`,
    "भर्ती प्रक्रिया": `/${locale}/info/recruitment-procedure`,
  };

  return hrefMap[label] ?? "#";
}

export function FooterSection({ dictionary, locale }: FooterSectionProps) {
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
                    <Link href={getFooterHref(locale, link)}>{link}</Link>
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
