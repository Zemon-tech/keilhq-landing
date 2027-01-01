import type { Metadata } from "next";
import { PricingClient } from "./pricing-client";

const PAGE_TITLE = "Pricing - Simple Plans for Every Team";
const PAGE_DESCRIPTION =
  "Explore Personal Pro, Teams Pro and Enterprise pricing, with a 7-day trial for eligible accounts.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://keilhq.in/pricing",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in/pricing",
    siteName: "KeilHQ",
    images: [
      {
        url: "/api/og?eyebrow=Pricing&title=AI+Native+Operating+System+for+Work&cta=Get+started",
        width: 1200,
        height: 630,
        alt: "KeilHQ Pricing",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/api/og?eyebrow=Pricing&title=AI+Native+Operating+System+for+Work&cta=Get+started"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://keilhq.in" },
    { "@type": "ListItem", position: 2, name: "Pricing", item: "https://keilhq.in/pricing" },
  ],
};

const softwarePricingSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://keilhq.in/#software",
  name: "KeilHQ",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web (Desktop-First)",
  description: PAGE_DESCRIPTION,
  offers: [
    { "@type": "Offer", name: "Personal Pro", price: "2000", priceCurrency: "INR", description: "Monthly, excluding tax. One seat." },
    { "@type": "Offer", name: "Teams Pro", price: "10000", priceCurrency: "INR", description: "Monthly, excluding tax. Five seats." },
    { "@type": "Offer", name: "Enterprise", description: "Custom pricing and allowances." },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwarePricingSchema) }}
      />
      <PricingClient />
    </>
  );
}
