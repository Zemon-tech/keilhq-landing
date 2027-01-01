import type { Metadata } from "next";
import { Hero } from "@/_components/landing/hero";
import { IntegrationCloud } from "@/_components/landing/integration-cloud";
import { ConnectedWorkSection } from "@/_components/landing/connected-work";
import { Features, StickyScrollSection } from "@/_components/landing/features";
import { FinalCta } from "@/_components/landing/final-cta";
import { HOMEPAGE } from "@/_lib/site-content";

const PAGE_TITLE = "KeilHQ - Your team's work, all in one place";
const PAGE_DESCRIPTION =
  "KeilHQ brings docs, projects, CRM, chat, meetings and finance into one connected workspace, with AI that works across your team's work.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://keilhq.in",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in",
    siteName: "KeilHQ",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "KeilHQ - your team's work, all in one place",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/api/og"],
  },
};

export default function Home() {
  const homepageData = HOMEPAGE;

  // Construct features scroll sections dynamically
  const featureSections = homepageData?.featureSections || [];
  const featuresData: StickyScrollSection[] = featureSections.map((section: any) => ({
    id: section.id,
    badgeText: section.badgeText || undefined,
    title: section.title,
    description: section.description,
    lightImage: section.lightImage || "/mockups/home-dash-light.png",
    darkImage: section.darkImage || "/mockups/home-dash-dark.png",
    alt: section.alt || section.title,
  }));

  /* ── WebPage + Speakable JSON-LD ─────────────────────────────────────────
     Speakable tells Google which CSS selectors hold key spoken content -
     used by Google Assistant, voice search, and AI Overview answers.
     Docs: https://developers.google.com/search/docs/appearance/structured-data/speakable */
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://keilhq.in",
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in",
    isPartOf: { "@id": "https://keilhq.in/#website" },
    about: { "@id": "https://keilhq.in/#software" },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://keilhq.in/api/og",
      width: 1200,
      height: 630,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      // Target the hero heading and hero subtitle - the most important
      // content for voice and AI Overview answer extraction
      cssSelector: ["h1", "[data-speakable='hero']"],
    },
    inLanguage: "en-US",
  };

  return (
    <main className="flex-1 flex flex-col">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Hero
        trustedBy
        heroTitle={homepageData?.heroTitle || undefined}
        heroSubtitle={homepageData?.heroSubtitle || undefined}
        announcementEnabled={homepageData?.announcementEnabled || undefined}
        announcementText={homepageData?.announcementText || undefined}
        announcementLink={homepageData?.announcementLink || undefined}
        heroLightImage={homepageData?.heroLightImage || "/mockups/home-hero-light.png"}
        heroDarkImage={homepageData?.heroDarkImage || "/mockups/home-hero-dark.png"}
      />
      <ConnectedWorkSection />
      <Features data={featuresData} />
      <IntegrationCloud />
      <FinalCta
        finalCtaTitle={homepageData?.finalCtaTitle || undefined}
        finalCtaDescription={homepageData?.finalCtaDescription || undefined}
        finalCtaButtonLabel={homepageData?.finalCtaButtonLabel || undefined}
        finalCtaButtonLink={homepageData?.finalCtaButtonLink || undefined}
        finalCtaSecondaryButtonLabel={homepageData?.finalCtaSecondaryButtonLabel || undefined}
        finalCtaSecondaryButtonLink={homepageData?.finalCtaSecondaryButtonLink || undefined}
        finalCtaTrustText={homepageData?.finalCtaTrustText || undefined}
      />
    </main>
  );
}
