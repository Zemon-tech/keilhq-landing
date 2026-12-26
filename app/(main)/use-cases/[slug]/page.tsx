import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getUseCaseTheme, USE_CASES, getUseCaseBySlug } from "@/_lib/use-cases";
import { WAITLIST_URL } from "@/_lib/site-content";
import { FeatureBentoShowcase } from "@/_components/landing/feature-sections/feature-bento-showcase";
import { FeatureSegmentedShowcase } from "@/_components/landing/feature-sections/feature-segmented-showcase";
import { FeatureVisualGrid } from "@/_components/landing/feature-sections/feature-visual-grid";
import { UseCaseHeroFrame } from "@/_components/landing/use-case-hero-frame";
import { UseCaseHeroVisual, hasHeroVisual } from "@/_components/landing/visuals/hero";
import { FeatureBentoGrid } from "@/_components/landing/feature-sections/feature-bento-grid";
import { FeatureShowcaseGrid } from "@/_components/landing/feature-sections/feature-showcase-grid";
import { FinalCta } from "@/_components/landing/final-cta";

export function generateStaticParams() {
  return USE_CASES.map((uc) => ({ slug: uc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const useCase = getUseCaseBySlug(slug);
  if (!useCase) return {};

  const canonicalUrl = `https://keilhq.in/use-cases/${useCase.slug}`;

  return {
    title: useCase.title,
    description: useCase.subtitle,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${useCase.title} | KeilHQ`,
      description: useCase.subtitle,
      url: canonicalUrl,
      siteName: "KeilHQ",
      images: [
        {
          url: useCase.heroMockup.light,
          width: 1600,
          height: 1000,
          alt: useCase.heroMockup.alt,
        },
      ],
      locale: "en_US",
      type: "website",
    },
  };
}

export default async function UseCaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const useCase = getUseCaseBySlug(slug);
  if (!useCase) notFound();

  const theme = getUseCaseTheme(useCase);
  const howItWorks = <FeatureSegmentedShowcase data={useCase.howItWorks} />;

  return (
    <main className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="site-container page-hero text-left">
        <Link
          href="/use-cases"
          className="inline-block type-eyebrow hover:text-foreground transition-colors mb-4"
        >
          Use cases / {useCase.shortTitle}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <h1 className="type-h1">
              {useCase.headline}
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="type-lead">
              {useCase.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={WAITLIST_URL}
                className="btn-pill-primary"
              >
                Start free
              </a>
              <Link
                href={useCase.feature.href}
                className="btn-pill-secondary gap-1.5"
              >
                <span>{useCase.feature.label}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Mockup Frame */}
        <UseCaseHeroFrame
          mockup={useCase.heroMockup}
          background={theme.hero}
          priority
        >
          {hasHeroVisual(useCase.heroVisual) && <UseCaseHeroVisual visualKey={useCase.heroVisual} />}
        </UseCaseHeroFrame>

        <p className="mt-6 text-[14px] sm:text-[15px] text-muted-foreground">
          <span className="font-medium text-foreground">Best for: </span>
          {useCase.audience}
        </p>
      </section>

 
      {useCase.highlights && <FeatureShowcaseGrid data={{ ...useCase.highlights, gradient: theme.fluted }} />}

      {/* 1. How it works, one step at a time (right below the highlights when a page has them) */}
      {useCase.highlights && howItWorks}

      {/* 1. The problem, in the buyer's words */}
      {useCase.problems && <FeatureVisualGrid data={useCase.problems} />}

      {useCase.showcase && <FeatureShowcaseGrid data={{ ...useCase.showcase, gradient: theme.fluted }} />}

      {!useCase.highlights && howItWorks}

      {/* 3. What you get */}
      {useCase.outcomes && !useCase.outcomesGrid && <FeatureBentoShowcase data={useCase.outcomes} />}

      {useCase.outcomes && useCase.outcomesGrid && (
        <FeatureBentoGrid data={useCase.outcomes} {...useCase.outcomesGrid} />
      )}

      {/* 4. Honest limits */}
      {useCase.goodToKnow && <FeatureVisualGrid data={useCase.goodToKnow} />}

      {/* Extra space before the closing call to action */}
      <div aria-hidden className="h-16 lg:h-24" />

      <FinalCta />
    </main>
  );
}
