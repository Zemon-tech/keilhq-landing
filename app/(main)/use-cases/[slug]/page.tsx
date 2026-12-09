import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { USE_CASES, getUseCaseBySlug } from "@/_lib/use-cases";
import { WAITLIST_URL } from "@/_lib/site-content";
import {
  FeatureBentoShowcase,
  FeatureSegmentedShowcase,
  FeatureVisualGrid,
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
        <Link
          href="/use-cases"
          className="inline-block text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          Use cases / {useCase.shortTitle}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <h1
              className="font-display text-[clamp(1.875rem,5.5vw,4.25rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-foreground text-balance"
            >
              {useCase.headline}
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="text-[15px] sm:text-[17px] leading-[1.5] text-muted-foreground text-pretty">
              {useCase.subtitle}
            </p>
            <p className="text-[14px] text-muted-foreground">
              <span className="font-medium text-foreground">Best for: </span>
              {useCase.audience}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={WAITLIST_URL}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-[14px] font-medium hover:opacity-90 transition-[transform,opacity] duration-150 active:scale-[0.97] whitespace-nowrap"
              >
                Start free
              </a>
              <Link
                href={useCase.feature.href}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-muted hover:bg-muted/80 text-[14px] font-medium text-foreground transition-colors whitespace-nowrap"
              >
                <span>{useCase.feature.label}</span>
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

      {/* 1. The problem, in the buyer's words */}
      <FeatureVisualGrid data={useCase.problems} />

      {/* 2. How it works, one step at a time */}
      <FeatureSegmentedShowcase data={useCase.howItWorks} />

      {/* 3. What you get */}
      <FeatureBentoShowcase data={useCase.outcomes} />

      {/* 4. Honest limits */}
      <FeatureVisualGrid data={useCase.goodToKnow} />

      <FinalCta />
    </main>
  );
}
