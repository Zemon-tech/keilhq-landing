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
  "Read KeilHQ’s privacy, terms, security and enterprise agreement information.";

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
    title: "Infrastructure and backups",
    description:
      "Our servers run on AWS, with data backups and backup servers across providers for recovery.",
    linkLabel: "Read our Privacy Policy",
    href: "/privacy",
  },
  {
    icon: FileText,
    title: "Terms and agreements",
    description:
      "Read our service terms and learn how to request an enterprise RSA or NDA.",
    linkLabel: "Read Terms of Service",
    href: "/terms",
  },
  {
    icon: SlidersHorizontal,
    title: "Enterprise workspace controls",
    description:
      "Review workspace data handling and responsibilities for enterprise administrators.",
    linkLabel: "Explore Workspace Controls",
    href: "/features/workspace",
  },
  {
    icon: Bug,
    title: "Assurance and reporting",
    description:
      "We are working on DPDP requirements and planning GDPR readiness and SOC examinations. We have no current SOC reports.",
    linkLabel: "Contact hello@keilhq.in",
    href: "mailto:hello@keilhq.in",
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
    title: "Enterprise Agreements",
    subtitle: "How to request an RSA, NDA or data processing terms.",
    bgImage: "/backgrounds/04-deep-ocean.png",
    icon: FileCheck2,
    href: "/dpa",
  },
  {
    title: "Security Overview",
    subtitle: "Infrastructure, backups, assurance plans and security reporting.",
    bgImage: "/backgrounds/03-violet-nebula.png",
    icon: ShieldCheck,
    href: "/security",
  },
  {
    title: "Enterprise Privacy",
    subtitle: "Workspace responsibilities and connected service data handling.",
    bgImage: "/backgrounds/13-amber-coral-violet.png",
    icon: SlidersHorizontal,
    href: "/enterprise-privacy",
  },
  {
    title: "Trust",
    subtitle: "How we protect your data and keep AI actions under your control.",
    bgImage: "/backgrounds/12-amber-rose-classic.png",
    icon: FileText,
    href: "/trust",
  },
] as const;

export default function LegalPage() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Centered Compliance & Legal Hero */}
      <section className="w-full max-w-[960px] mx-auto px-6 sm:px-8 page-hero pb-16 sm:pb-24 text-center">
        <h1 className="type-h1-sub">
          Security, privacy &amp; legal
        </h1>
        <p className="mt-5 type-lead max-w-[60ch] mx-auto">
          Explore how KeilHQ handles data, payments and enterprise agreements.
          We are working toward additional privacy and security assurance.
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

      {/* 4-Column "Security and privacy" Pillars */}
      <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pb-20 sm:pb-28">
        <h2 className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium tracking-[-0.03em] text-foreground text-center mb-10 sm:mb-12">
          Security and privacy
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

            return (
              <Link key={doc.title} href={doc.href} className="group flex flex-col">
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

