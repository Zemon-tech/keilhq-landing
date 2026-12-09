import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { USE_CASES, getUseCaseBySlug } from "@/_lib/use-cases";
import { WAITLIST_URL } from "@/_lib/site-content";
import { UseCaseBestPractices } from "@/_components/landing/use-case-best-practices";
import {
  FeatureBentoShowcase,
  RichFeatureSectionRenderer,
} from "@/_components/landing/feature-sections";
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

  const title = `${useCase.title} — Use Case`;
  const canonicalUrl = `https://keilhq.in/use-cases/${useCase.slug}`;

  return {
    title,
    description: useCase.subtitle,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | KeilHQ`,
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

function MockupScreenshot({
  lightSrc,
  darkSrc,
  alt,
  priority = false,
}: {
  lightSrc: string;
  darkSrc: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <>
      <Image
        src={lightSrc}
        alt={alt}
        width={1600}
        height={1000}
        className="w-full h-auto object-cover object-top dark:hidden"
        priority={priority}
      />
      <Image
        src={darkSrc}
        alt={alt}
        width={1600}
        height={1000}
        className="w-full h-auto object-cover object-top hidden dark:block"
        priority={priority}
      />
    </>
  );
}

export default async function UseCaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const useCase = getUseCaseBySlug(slug);
  if (!useCase) notFound();

  return (
    <main className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-10 lg:pb-16 text-left">
        <span className="inline-block text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground mb-4">
          {useCase.eyebrow}
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <h1
              className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium tracking-[-0.035em] leading-[1.08] text-foreground max-w-[18ch]"
              style={{ textWrap: "balance" }}
            >
              {useCase.headline}
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-muted-foreground text-pretty">
              {useCase.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={WAITLIST_URL}
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-primary text-primary-foreground text-[13px] font-medium hover:opacity-90 transition-opacity"
              >
                Start Free
              </a>
              <Link
                href={useCase.featureHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-background hover:bg-card text-[13px] font-medium text-foreground transition-colors"
              >
                <span>Feature Deep Dive</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Mockup Frame */}
        <div className="w-full rounded-sm border border-border bg-card overflow-hidden shadow-[0_12px_40px_rgba(23,21,20,0.06)] dark:shadow-none">
          <MockupScreenshot
            lightSrc={useCase.heroMockup.light}
            darkSrc={useCase.heroMockup.dark}
            alt={useCase.heroMockup.alt}
            priority
          />
        </div>
      </section>

      {/* Core Features via FeatureBentoShowcase */}
      <FeatureBentoShowcase data={useCase.bentoSection} />

      {/* Best Practices in Action (always-visible alternating layouts with screenshots) */}
      <UseCaseBestPractices
        title={`How top teams structure ${useCase.title}`}
        items={useCase.bestPractices}
      />

      {/* Additional Interactive Feature Components (TabbedStage, Segmented, VisualGrid) */}
      {useCase.extraSections.map((section, idx) => (
        <RichFeatureSectionRenderer
          key={`${useCase.slug}-extra-${idx}`}
          section={section}
        />
      ))}

      <FinalCta />
    </main>
  );
}
