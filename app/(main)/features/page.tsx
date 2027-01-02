import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getManualFeatures, FEATURE_FALLBACK_IMAGES } from "@/_lib/features";
import { StagedProductShot } from "@/_components/landing/staged-product-shot";
import { STAGE_COLORS } from "@/_components/landing/screenshot-stage";
import { ShowcaseRow } from "@/_components/landing/showcase-row";
import { Hero } from "@/_components/landing/hero";

export const metadata: Metadata = {
  title: "KeilHQ features",
  description: "Explore KeilHQ projects, Motion, team communication, CRM, finance and AI in one workspace.",
  alternates: { canonical: "https://keilhq.in/features" },
};

export default function FeaturesPage() {
  return (
    <main>
      <Hero heroTitle="Explore your workspace"
        heroSubtitle="Explore the tools that connect your team’s work in KeilHQ."
        heroLightImage="/mockups/home-dash-light.png" heroDarkImage="/mockups/home-dash-dark.png" />
      <section className="flex flex-col gap-24 py-16 sm:gap-36 sm:py-24" aria-label="Explore features">
        {getManualFeatures().map(({ slug, entry }, index) => {
          const fallback = FEATURE_FALLBACK_IMAGES[slug];
          const light = entry.lightImage || fallback?.light;
          const dark = entry.darkImage || fallback?.dark;

          return (
            <ShowcaseRow
              key={slug}
              reverse={Boolean(light && dark) && index % 2 === 1}
              title={
                <Link href={`/features/${slug}`} className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
                  {entry.eyebrowText}{" "}
                  <ArrowUpRight aria-hidden="true" className="inline size-4 align-baseline text-muted-foreground" />
                </Link>
              }
              description={entry.subHeroTitle}
              visual={light && dark ? (
                <StagedProductShot
                  showcase
                  lightSrc={light}
                  darkSrc={dark}
                  alt={`KeilHQ ${entry.eyebrowText} preview`}
                  color={STAGE_COLORS[index % STAGE_COLORS.length]}
                />
              ) : null}
            />
          );
        })}
      </section>
    </main>
  );
}
