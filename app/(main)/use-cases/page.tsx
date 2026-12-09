import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { USE_CASES } from "@/_lib/use-cases";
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

export default function UseCasesIndexPage() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Hero */}
      <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-14 lg:pb-20 text-left">
        <span className="inline-block text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground mb-4">
          USE CASES
        </span>
        <h1
          className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium tracking-[-0.035em] leading-[1.06] text-foreground max-w-[20ch]"
          style={{ textWrap: "balance" }}
        >
          One connected workspace for every way your team works.
        </h1>
        <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.6] text-muted-foreground max-w-[58ch] text-pretty">
          Explore workflows, best practices, and live product walkthroughs across
          Project Management, CRM, Finance, Knowledge Base, Collaboration, and AI
          Intelligence.
        </p>
      </section>

      {/* 6 Use Cases Grid */}
      <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pb-20 lg:pb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {USE_CASES.map((uc) => (
            <Link
              key={uc.slug}
              href={`/use-cases/${uc.slug}`}
              className="group rounded-sm border border-border bg-background hover:bg-card/50 transition-colors overflow-hidden flex flex-col"
            >
              {/* Screenshot preview */}
              <div className="relative w-full h-[220px] bg-card border-b border-border overflow-hidden">
                <Image
                  src={uc.heroMockup.light}
                  alt={uc.heroMockup.alt}
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover object-top dark:hidden transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <Image
                  src={uc.heroMockup.dark}
                  alt={uc.heroMockup.alt}
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover object-top hidden dark:block transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              {/* Copy */}
              <div className="flex-1 flex flex-col p-6 sm:p-7">
                <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  {uc.shortTitle}
                </span>
                <h2 className="mt-2 font-display text-[19px] font-semibold tracking-tight text-foreground">
                  {uc.title}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                  {uc.summary}
                </p>
                <div className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground group-hover:text-copper transition-colors">
                  <span>Explore workflow &amp; best practices</span>
                  <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FinalCta />
    </main>
  );
}

