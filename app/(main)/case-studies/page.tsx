import type { Metadata } from "next";
import { CASE_STUDIES } from "@/_lib/case-studies";
import { CaseStudiesClient } from "./case-studies-client";
import { FinalCta } from "@/_components/landing/final-cta";

const PAGE_TITLE = "Case Studies - Customer stories on KeilHQ";
const PAGE_DESCRIPTION =
  "Read how engineering, operations, and product teams run projects, CRM, finance, and AI workflows on KeilHQ.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://keilhq.in/case-studies",
  },
  openGraph: {
    title: `${PAGE_TITLE} | KeilHQ`,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in/case-studies",
    siteName: "KeilHQ",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: PAGE_TITLE }],
    locale: "en_US",
    type: "website",
  },
};

export default function CaseStudiesPage() {
  return (
    <main className="flex-1 flex flex-col">
      <CaseStudiesClient stories={CASE_STUDIES} />
      <FinalCta />
    </main>
  );
}

