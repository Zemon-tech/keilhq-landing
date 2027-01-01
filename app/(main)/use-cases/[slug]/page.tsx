import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getUseCaseTheme, USE_CASES, getUseCaseBySlug } from "@/_lib/use-cases";
import { Hero } from "@/_components/landing/hero";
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
      {/* Hero, same as the homepage */}
      <Hero
        eyebrow={
          <Link href="/use-cases" className="hover:text-foreground transition-colors">
            Use cases / {useCase.shortTitle}
          </Link>
        }
        heroTitle={useCase.headline}
        heroSubtitle={useCase.subtitle}
        heroLightImage={useCase.heroMockup.light}
        heroDarkImage={useCase.heroMockup.dark}
        heroAlt={useCase.heroMockup.alt}
        crop={useCase.heroMockup.light.startsWith("/use-cases-mockups/") ? "screen" : "window"}
      >
        {hasHeroVisual(useCase.heroVisual) ? (
          <UseCaseHeroFrame mockup={useCase.heroMockup} background={theme.hero} priority hero>
            <UseCaseHeroVisual visualKey={useCase.heroVisual} />
          </UseCaseHeroFrame>
        ) : undefined}
      </Hero>

      <section className="site-container pt-6 flex flex-col items-center gap-3 text-center">
        <p className="text-[14px] sm:text-[15px] text-muted-foreground max-w-[65ch]">
          <span className="font-medium text-foreground">Best for: </span>
          {useCase.audience}
        </p>
        <Link
          href={useCase.feature.href}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>{useCase.feature.label}</span>
          <ArrowRight className="size-3.5" />
        </Link>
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
