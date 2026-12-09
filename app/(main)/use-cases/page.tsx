import type { Metadata } from "next";
import { USE_CASES } from "@/_lib/use-cases";
import { UseCasesClient } from "./use-cases-client";
import { FinalCta } from "@/_components/landing/final-cta";

const PAGE_TITLE = "Use Cases - How modern teams run on KeilHQ";
const PAGE_DESCRIPTION =
  "Explore how teams use KeilHQ for Project & Team Management, CRM, Finance, Knowledge Base, Conversations + Collaboration, and AI Intelligence.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://keilhq.in/use-cases",
  },
  openGraph: {
    title: `${PAGE_TITLE} | KeilHQ`,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in/use-cases",
    siteName: "KeilHQ",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: PAGE_TITLE }],
    locale: "en_US",
    type: "website",
  },
};

// Same background library the case-study covers use.
const COVER_BACKGROUNDS = [
  "/backgrounds/01-arctic-aurora.png",
  "/backgrounds/02-monsoon-forest.png",
  "/backgrounds/06-golden-hour.png",
  "/backgrounds/04-deep-ocean.png",
  "/backgrounds/12-amber-rose-classic.png",
  "/backgrounds/08-emerald-champagne.png",
  "/backgrounds/07-glacier-glass.png",
  "/backgrounds/10-fluted-copper-gold.png",
  "/backgrounds/03-violet-nebula.png",
  "/backgrounds/09-fluted-cobalt-amber.png",
  "/backgrounds/11-streaks-indigo-rose.png",
  "/backgrounds/13-amber-coral-violet.png",
  "/backgrounds/14-slate-reed-obsidian.png",
  "/backgrounds/05-crimson-pulse.png",
] as const;

export default function UseCasesIndexPage() {
  const cards = USE_CASES.map((uc, i) => ({
    slug: uc.slug,
    title: uc.title,
    shortTitle: uc.shortTitle,
    summary: uc.summary,
    mockupLight: uc.heroMockup.light,
    mockupDark: uc.heroMockup.dark,
    alt: uc.heroMockup.alt,
    bgImage: COVER_BACKGROUNDS[i % COVER_BACKGROUNDS.length],
  }));
  return (
    <main className="flex-1 flex flex-col">
      <UseCasesClient cards={cards} />
      <FinalCta />
    </main>
  );
}
