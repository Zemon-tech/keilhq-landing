import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Bug,
  FileCheck2,
  FileText,
  Lock,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { FinalCta } from "@/_components/landing/final-cta";

const PAGE_TITLE = "Legal, Privacy & Compliance";
const PAGE_DESCRIPTION =
  "Access KeilHQ's Privacy Policy, Terms of Service, Regional/RSA agreements, security audits, and compliance documentation in one place.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://keilhq.in/legal",
  },
  openGraph: {
    title: `${PAGE_TITLE} | KeilHQ`,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in/legal",
    siteName: "KeilHQ",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: PAGE_TITLE }],
    locale: "en_US",
    type: "website",
  },
};

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Defense in depth",
    description:
      "Workspace infrastructure runs on isolated cloud environments with TLS encryption in transit, AES-256 at rest, and strict access controls.",
    linkLabel: "Read our Privacy Policy",
    href: "/privacy",
  },
  {
    icon: FileText,
    title: "Transparent terms & RSA",
    description:
      "Clear service terms, regional service agreements (RSA), and data processing addendums written in plain language for teams of every size.",
    linkLabel: "Read Terms of Service",
    href: "/terms",
  },
  {
    icon: SlidersHorizontal,
    title: "Enterprise workspace controls",
    description:
      "Organizations support role-based access control, scoped guest spaces, active session management, and full workspace data export.",
    linkLabel: "Explore Workspace Controls",
    href: "/features/workspace",
  },
  {
    icon: Bug,
    title: "Independent audits & reporting",
    description:
      "We conduct regular security reviews and invite researchers to report vulnerabilities responsibly to our security team.",
    linkLabel: "Contact security@keilhq.in",
    href: "mailto:security@keilhq.in",
  },
] as const;

const LEGAL_DOCUMENTS = [
  {
    title: "Privacy Policy",
    subtitle: "How KeilHQ collects, stores, and protects your personal and workspace data.",
    bgImage: "/backgrounds/11-streaks-indigo-rose.png",
    icon: Lock,
    href: "/privacy",
  },
  {
    title: "Terms of Service",
    subtitle: "Customer terms, acceptable use, billing, and intellectual property rights.",
    bgImage: "/backgrounds/01-arctic-aurora.png",
    icon: Scale,
    href: "/terms",
  },
  {
    title: "RSA & Data Processing Addendum",
    subtitle: "Regional service agreements, GDPR/DPDP terms, and subprocessor commitments.",
    bgImage: "/backgrounds/04-deep-ocean.png",
    icon: FileCheck2,
    href: "mailto:legal@keilhq.in?subject=RSA%20%26%20DPA%20Request",
  },
  {
    title: "Security & Audit Overview",
    subtitle: "Encryption standards, third-party audit scope, and incident response protocols.",
    bgImage: "/backgrounds/03-violet-nebula.png",
    icon: ShieldCheck,
    href: "mailto:security@keilhq.in?subject=Security%20Audit%20Report%20Request",
  },
  {
    title: "Enterprise Privacy & RBAC",
    subtitle: "Organisation isolation, data residency, and admin connector policies.",
    bgImage: "/backgrounds/13-amber-coral-violet.png",
    icon: SlidersHorizontal,
    href: "/features/workspace",
  },
  {
    title: "Acceptable Use & AI Governance",
    subtitle: "Human-in-the-loop guarantees and boundaries for AI agents and MCP connectors.",
    bgImage: "/backgrounds/12-amber-rose-classic.png",
    icon: FileText,
    href: "/use-cases/intelligence",
  },
] as const;

export default function LegalPage() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Centered Compliance & Legal Hero */}
      <section className="w-full max-w-[960px] mx-auto px-6 sm:px-8 pt-28 sm:pt-36 pb-16 sm:pb-24 text-center">
        <h1
          className="font-display text-[clamp(2.25rem,4.6vw,3.5rem)] font-medium tracking-[-0.035em] leading-[1.08] text-foreground"
          style={{ textWrap: "balance" }}
        >
          Security, privacy &amp; legal
        </h1>
        <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.65] text-muted-foreground max-w-[60ch] mx-auto text-pretty">
          KeilHQ supports your organization&apos;s compliance with global privacy
          laws, including GDPR, CCPA, and India&apos;s DPDP Act, and provides clear
          Terms of Service, Regional Service Agreements (RSA), Data Processing
          Addendums, and independent audit documentation.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/privacy"
            className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-4 py-2 text-[13px] font-medium text-foreground hover:bg-muted transition-colors"
          >
            <span>Privacy Policy</span>
            <ArrowUpRight className="size-3.5 text-muted-foreground" />
          </Link>
          <Link
            href="/terms"
            className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-4 py-2 text-[13px] font-medium text-foreground hover:bg-muted transition-colors"
          >
            <span>Terms of Service</span>
            <ArrowUpRight className="size-3.5 text-muted-foreground" />
          </Link>
        </div>
      </section>

      {/* 4-Column "Security at every step" Pillars */}
      <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pb-20 sm:pb-28">
        <h2 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium tracking-[-0.03em] text-foreground text-center mb-10 sm:mb-12">
          Security at every step
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            const isExternal = item.href.startsWith("mailto:");
            return (
              <div
                key={item.title}
                className="rounded-sm border border-border bg-background p-6 flex flex-col gap-3.5 text-left"
              >
                <Icon className="size-4 text-foreground/80 shrink-0" />
                <h3 className="font-display text-[16px] font-medium tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-muted-foreground text-pretty">
                  {item.description}{" "}
                  {isExternal ? (
                    <a
                      href={item.href}
                      className="underline underline-offset-4 text-foreground/90 hover:text-copper transition-colors"
                    >
                      {item.linkLabel}.
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="underline underline-offset-4 text-foreground/90 hover:text-copper transition-colors"
                    >
                      {item.linkLabel}.
                    </Link>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3-Column Legal Documents & Resources */}
      <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pb-20 sm:pb-28">
        <h2 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium tracking-[-0.03em] text-foreground text-center mb-10 sm:mb-12">
          Legal documents &amp; policies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEGAL_DOCUMENTS.map((doc) => {
            const Icon = doc.icon;
            const isMail = doc.href.startsWith("mailto:");
            const cardInner = (
              <>
                <div
                  className="relative w-full aspect-square rounded-sm overflow-hidden bg-cover bg-center flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.01]"
                  style={{ backgroundImage: `url('${doc.bgImage}')` }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/10"
                  />
                  <div className="relative z-10 size-16 sm:size-20 rounded-sm bg-background/95 border border-black/10 dark:border-white/10 shadow-[0_14px_35px_rgba(0,0,0,0.22)] flex items-center justify-center">
                    <Icon className="size-7 sm:size-8 text-foreground" />
                  </div>
                </div>

                <div className="mt-3.5 flex flex-col gap-1 text-left">
                  <h3 className="font-display text-[15.5px] font-medium tracking-tight text-foreground group-hover:text-copper transition-colors">
                    {doc.title}
                  </h3>
                  <p className="text-[13px] leading-[1.5] text-muted-foreground text-pretty">
                    {doc.subtitle}
                  </p>
                </div>
              </>
            );

            return isMail ? (
              <a
                key={doc.title}
                href={doc.href}
                className="group flex flex-col"
              >
                {cardInner}
              </a>
            ) : (
              <Link
                key={doc.title}
                href={doc.href}
                className="group flex flex-col"
              >
                {cardInner}
              </Link>
            );
          })}
        </div>
      </section>

      <FinalCta />
    </main>
  );
}

