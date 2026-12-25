import type { Metadata } from "next";
import { getUseCaseTheme, getUseCaseBySlug } from "@/_lib/use-cases";
import { UseCasesClient } from "./use-cases-client";
import { UseCaseHeroCardVisual, hasHeroVisual } from "@/_components/landing/use-case-hero-visuals";
import type { UseCaseCard } from "./use-cases-client";
import { FinalCta } from "@/_components/landing/final-cta";

const PAGE_TITLE = "Use Cases - How modern teams run on KeilHQ";
const PAGE_DESCRIPTION =
  "See how teams use KeilHQ to run projects, manage clients, and share progress.";

const FEATURED_USE_CASE_SLUGS = [
  "project-management",
  "client-management",
  "engineer-agent-tracking",
  "roadmap-planning",
  "daily-scheduling",
  "conversations-collaboration",
  "team-brainstorming",
  "file-management",
  "email-accounts",
  "inbox-triage",
  "ai-email-writing",
  "email-to-action",
  "lead-generation",
  "ai-prospecting",
  "crm",
  "lead-enrichment",
  "finance-books",
  "recurring-bills",
  "bank-statement-import",
  "finance",
  "project-and-team-budgets",
  "receipt-photo-expenses",
  "revenue-forecasting",
  "knowledge-base",
  "ai-research",
  "ai-updates-and-reports",
  "intelligence",
  "custom-ai-agents",
] as const;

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

export default function UseCasesIndexPage() {
  const cards = FEATURED_USE_CASE_SLUGS.flatMap<UseCaseCard>((slug) => {
    const uc = getUseCaseBySlug(slug);
    if (!uc) return [];

    return [
      {
        slug: uc.slug,
        shortTitle: uc.shortTitle,
        headline: uc.headline,
        subtitle: uc.subtitle,
        mockupLight: uc.heroMockup.light,
        mockupDark: uc.heroMockup.dark,
        alt: uc.heroMockup.alt,
        heroBackground: getUseCaseTheme(uc).hero,
        // Same hero as the detail page: the faux UI when the use case has one.
        heroVisual: hasHeroVisual(uc.heroVisual) ? <UseCaseHeroCardVisual visualKey={uc.heroVisual} /> : undefined,
      },
    ];
  });
  return (
    <main className="flex-1 flex flex-col">
      <UseCasesClient cards={cards} />
      <FinalCta />
    </main>
  );
}
