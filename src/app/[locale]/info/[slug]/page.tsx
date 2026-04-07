import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FooterSection } from "@/components/home/FooterSection";
import { Header } from "@/components/home/Header";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { TopBar } from "@/components/home/TopBar";
import { Container } from "@/components/layout/Container";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildPageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

type InfoContent = {
  title: string;
  subtitle: string;
  body: string[];
};

const enInfoPages: Record<string, InfoContent> = {
  "how-it-works": {
    title: "How It Works",
    subtitle: "Our recruitment flow from requirement to deployment.",
    body: [
      "We start with requirement analysis, role planning, and destination-country alignment.",
      "Next, our team sources candidates, conducts screening, and arranges interviews or trade tests.",
      "After selection, we support documentation, legal compliance, orientation, and deployment follow-up.",
    ],
  },
  testimonials: {
    title: "Testimonials",
    subtitle: "Feedback from employers and workforce partners.",
    body: [
      "Our clients value transparent communication, timely shortlisting, and quality candidates.",
      "We continuously improve our process using partner feedback across sourcing, screening, and mobilization.",
    ],
  },
  "licenses-certificates": {
    title: "Licenses & Certificates",
    subtitle: "Compliance credentials and organizational certifications.",
    body: [
      "HR International Nepal Pvt. Ltd. operates as a licensed recruitment agency in Nepal.",
      "The organization follows compliance and documentation standards aligned with foreign employment rules.",
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    subtitle: "How we collect, use, and protect personal data.",
    body: [
      "We collect only necessary candidate and employer information for recruitment operations and support.",
      "Data is handled with access control and process safeguards. Contact us for policy-specific requests.",
    ],
  },
  "general-application": {
    title: "General Application",
    subtitle: "Apply even when a specific vacancy is not selected.",
    body: [
      "To submit a general profile, use the CV Builder and keep your account details updated.",
      "Our team can match your profile with suitable opportunities when demand is available.",
    ],
  },
  "submit-demand-form": {
    title: "Submit Demand Form",
    subtitle: "For employers requesting manpower support.",
    body: [
      "Please contact our team with role details, quantity, timeline, and deployment destination.",
      "We will coordinate demand planning, candidate pipeline setup, and expected mobilization milestones.",
    ],
  },
  "request-manpower": {
    title: "Request Manpower",
    subtitle: "Start your workforce requirement with our team.",
    body: [
      "Share job categories, skill levels, contract terms, and deployment windows.",
      "We provide sourcing, screening, documentation, and placement support end to end.",
    ],
  },
  countries: {
    title: "Countries",
    subtitle: "Destinations where we support manpower deployment.",
    body: [
      "We support employer coordination and candidate deployment across Gulf, Europe, and Asian markets.",
      "Country-specific job opportunities are available from the Jobs page filters.",
    ],
  },
  uae: {
    title: "UAE",
    subtitle: "Opportunities and recruitment support for UAE roles.",
    body: [
      "The UAE remains a key destination for construction, hospitality, security, and technical roles.",
      "Browse current openings from the Jobs page and apply directly with required documents.",
    ],
  },
  qatar: {
    title: "Qatar",
    subtitle: "Current demand and hiring support for Qatar.",
    body: [
      "Qatar hiring commonly includes infrastructure, facility management, and service positions.",
      "Our process covers screening, documentation, and deployment coordination.",
    ],
  },
  "saudi-arabia": {
    title: "Saudi Arabia",
    subtitle: "Recruitment information and open opportunities.",
    body: [
      "Saudi Arabia is a major destination for technical, driving, construction, and service jobs.",
      "Apply from the Jobs section and track your application status from your account.",
    ],
  },
  malaysia: {
    title: "Malaysia",
    subtitle: "Manpower opportunities and application guidance.",
    body: [
      "Malaysia demand often includes manufacturing and production-related roles.",
      "Use the country filters on the Jobs page to find active listings.",
    ],
  },
  romania: {
    title: "Romania",
    subtitle: "Europe-focused roles and recruitment workflow.",
    body: [
      "Romania opportunities can include industrial, logistics, and hospitality sectors.",
      "Our team supports candidate readiness and documentation for smoother deployment.",
    ],
  },
  "recruitment-procedure": {
    title: "Recruitment Procedure",
    subtitle: "Step-by-step overview of our manpower process.",
    body: [
      "Requirement collection and role planning.",
      "Candidate sourcing, interviews, and trade tests.",
      "Documentation, visa processing, orientation, and deployment follow-up.",
    ],
  },
};

const neInfoPages: Record<string, InfoContent> = {
  "how-it-works": {
    title: "काम गर्ने प्रक्रिया",
    subtitle: "आवश्यकता विश्लेषणदेखि डिप्लोइमेन्टसम्मको प्रक्रिया।",
    body: [
      "पहिले रोजगारदाताको आवश्यकता, भूमिका, र गन्तव्य देशसम्बन्धी विवरण स्पष्ट गरिन्छ।",
      "त्यसपछि उम्मेदवार स्रोत खोजी, छनोट, अन्तर्वार्ता वा ट्रेड टेस्ट सञ्चालन गरिन्छ।",
      "अन्त्यमा कागजी प्रक्रिया, अनुपालन, अभिमुखीकरण, र डिप्लोइमेन्ट समन्वय गरिन्छ।",
    ],
  },
  testimonials: {
    title: "प्रतिक्रियाहरू",
    subtitle: "रोजगारदाता र साझेदारबाट प्राप्त अनुभवहरू।",
    body: [
      "हाम्रा सेवामा पारदर्शी समन्वय, समयमै उम्मेदवार छनोट, र गुणस्तर सुनिश्चितता प्राथमिकतामा हुन्छ।",
      "प्रतिक्रियालाई आधार बनाएर हामी भर्ती प्रक्रिया निरन्तर सुधार गर्दै लैजान्छौं।",
    ],
  },
  "licenses-certificates": {
    title: "इजाजतपत्र तथा प्रमाणपत्र",
    subtitle: "हाम्रो अनुपालन र संस्थागत प्रमाणिकरण जानकारी।",
    body: [
      "HR International Nepal Pvt. Ltd. नेपालमा इजाजतप्राप्त भर्ती संस्था हो।",
      "हामी वैदेशिक रोजगारी नियमअनुसार कागजी तथा अनुपालन प्रक्रिया पालना गर्छौं।",
    ],
  },
  "privacy-policy": {
    title: "गोपनीयता नीति",
    subtitle: "तपाईंको व्यक्तिगत जानकारीको प्रयोग र सुरक्षा।",
    body: [
      "भर्ती कार्यका लागि आवश्यक जानकारी मात्र संकलन र प्रयोग गरिन्छ।",
      "डाटा सुरक्षा उपायसहित व्यवस्थापन गरिन्छ। विशेष अनुरोधका लागि हामीलाई सम्पर्क गर्नुहोस्।",
    ],
  },
  "general-application": {
    title: "सामान्य आवेदन",
    subtitle: "विशेष जागिर नछानेर पनि प्रोफाइल पेश गर्न सकिने सुविधा।",
    body: [
      "सामान्य आवेदनका लागि CV Builder प्रयोग गरी आफ्नो विवरण अपडेट राख्नुहोस्।",
      "उपयुक्त अवसर उपलब्ध हुँदा हाम्रो टोलीले तपाईंलाई सम्पर्क गर्न सक्छ।",
    ],
  },
  "submit-demand-form": {
    title: "डिमान्ड फारम पठाउनुहोस्",
    subtitle: "रोजगारदाताका लागि जनशक्ति आवश्यकताको अनुरोध।",
    body: [
      "भूमिका, संख्या, समयरेखा, र गन्तव्य देश विवरणसहित हाम्रो टोलीलाई जानकारी दिनुहोस्।",
      "हामी डिमान्ड योजना, उम्मेदवार छनोट, र डिप्लोइमेन्ट चरण समन्वय गर्छौं।",
    ],
  },
  "request-manpower": {
    title: "जनशक्ति अनुरोध",
    subtitle: "तपाईंको जनशक्ति आवश्यकता सुरु गर्न हाम्रो टोलीसँग जोडिनुहोस्।",
    body: [
      "कामको प्रकार, सीप स्तर, र सम्झौता विवरण साझा गर्नुहोस्।",
      "हामी स्रोत खोजीदेखि नियुक्तिसम्म पूर्ण सहयोग प्रदान गर्छौं।",
    ],
  },
  countries: {
    title: "देशहरू",
    subtitle: "हामीले समर्थन गर्ने प्रमुख गन्तव्य देशहरू।",
    body: [
      "गल्फ, युरोप, र एसिया क्षेत्रका विभिन्न देशहरूमा हामी समन्वित डिप्लोइमेन्ट सहयोग दिन्छौं।",
      "देशअनुसारको अवसर हेर्न Jobs पेजका फिल्टर प्रयोग गर्नुहोस्।",
    ],
  },
  uae: {
    title: "युएई",
    subtitle: "युएई अवसर र भर्ती सहयोग जानकारी।",
    body: [
      "युएईमा निर्माण, हस्पिटालिटी, सुरक्षा, तथा प्राविधिक क्षेत्रका अवसर प्रायः उपलब्ध हुन्छन्।",
      "हालका अवसरहरू हेर्न Jobs पेजबाट सीधा आवेदन दिन सकिन्छ।",
    ],
  },
  qatar: {
    title: "कतार",
    subtitle: "कतारको माग र भर्ती प्रक्रिया जानकारी।",
    body: [
      "कतारमा पूर्वाधार, सेवा, र फ्यासिलिटी क्षेत्रका पदहरूमा माग रहन्छ।",
      "हामी छनोटदेखि कागजी प्रक्रिया र डिप्लोइमेन्टसम्म सहयोग गर्छौं।",
    ],
  },
  "saudi-arabia": {
    title: "साउदी अरेबिया",
    subtitle: "रोजगारी अवसर र आवेदन प्रक्रिया।",
    body: [
      "साउदी अरेबियामा प्राविधिक, ड्राइभिङ, निर्माण, र सेवा क्षेत्रका अवसरहरू उपलब्ध हुन्छन्।",
      "आवेदनपछि आफ्नो स्थिति Account पेजबाट ट्र्याक गर्न सकिन्छ।",
    ],
  },
  malaysia: {
    title: "मलेसिया",
    subtitle: "मलेसिया अवसर र आवेदन मार्गदर्शन।",
    body: [
      "मलेसियामा उत्पादन तथा म्यानुफ्याक्चरिङ क्षेत्रका पदहरूमा प्रायः माग रहन्छ।",
      "देश फिल्टर प्रयोग गरी Jobs पेजमा सक्रिय अवसरहरू हेर्नुहोस्।",
    ],
  },
  romania: {
    title: "रोमानिया",
    subtitle: "युरोप-केन्द्रित अवसर र भर्ती समन्वय।",
    body: [
      "रोमानियामा औद्योगिक, लजिस्टिक्स, र सेवा क्षेत्रका अवसर उपलब्ध हुन सक्छन्।",
      "हामी तयारी, कागजी प्रक्रिया, र डिप्लोइमेन्ट सहयोग प्रदान गर्छौं।",
    ],
  },
  "recruitment-procedure": {
    title: "भर्ती प्रक्रिया",
    subtitle: "हाम्रो भर्ती चरणहरूको सारांश।",
    body: [
      "आवश्यकता संकलन र योजना निर्माण।",
      "स्रोत खोजी, छनोट, अन्तर्वार्ता वा ट्रेड टेस्ट।",
      "कागजी प्रक्रिया, भिसा समन्वय, अभिमुखीकरण, र डिप्लोइमेन्ट।",
    ],
  },
};

export default async function FooterInfoPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = (locale === "ne" ? neInfoPages : enInfoPages)[slug];
  if (!copy) notFound();

  const ctaText =
    locale === "ne"
      ? { contact: "सम्पर्क", jobs: "जागिरहरू हेर्नुहोस्" }
      : { contact: "Contact Us", jobs: "Browse Jobs" };

  return (
    <main>
      <TopBar dictionary={dictionary.topBar} locale={locale} langLabel={dictionary.nav.langLabel} />
      <Header locale={locale} dictionary={dictionary.nav} />

      <section className="bg-[#123a7d] py-16 text-white">
        <Container>
          <h1 className="text-4xl font-semibold md:text-5xl">{copy.title}</h1>
          <p className="mt-4 max-w-3xl text-white/85">{copy.subtitle}</p>
        </Container>
      </section>

      <section className="bg-[#f4f7fc] py-14">
        <Container>
          <div className="mx-auto max-w-4xl rounded-3xl border border-[var(--color-border)] bg-white p-7 md:p-10">
            <div className="space-y-4 text-slate-700">
              {copy.body.map((paragraph) => (
                <p key={paragraph} className="leading-8">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/contact`}
                className="rounded-[var(--radius-pill)] bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
              >
                {ctaText.contact}
              </Link>
              <Link
                href={`/${locale}/jobs`}
                className="rounded-[var(--radius-pill)] border border-[var(--color-border)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)]"
              >
                {ctaText.jobs}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <NewsletterSection dictionary={dictionary.newsletter} locale={locale} />
      <FooterSection dictionary={dictionary.footer} locale={locale} />
    </main>
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const copy = (locale === "ne" ? neInfoPages : enInfoPages)[slug];
  if (!copy) {
    return {};
  }

  return buildPageMetadata({
    locale,
    title: copy.title,
    description: copy.subtitle,
    pathname: `/${locale}/info/${slug}`,
  });
}
