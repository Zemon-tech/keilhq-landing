import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CASE_STUDIES } from "@/_lib/case-studies";
import { CustomerLogos } from "@/_components/landing/customer-logos";
import { FinalCta } from "@/_components/landing/final-cta";
import { AppWindowShot } from "./app-window-shot";

const PAGE_TITLE = "Enterprise: Connected AI Workspace at Scale";
const PAGE_DESCRIPTION =
  "KeilHQ gives enterprises a single connected workspace for projects, knowledge, CRM, and governed multi-agent AI.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://keilhq.in/enterprise",
  },
  openGraph: {
    title: `${PAGE_TITLE} | KeilHQ`,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in/enterprise",
    siteName: "KeilHQ",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: PAGE_TITLE }],
    locale: "en_US",
    type: "website",
  },
};

const WRAP = "site-container";
const H2 = "type-h2";
const LEAD = "mt-4 type-lead max-w-[56ch] mx-auto";
const PILL = "btn-pill-primary";

const PILLARS = [
  {
    title: "Connected workspace intelligence",
    description:
      "Bring multi-agent AI into live projects, CRM pipelines, and docs so teams can delegate high-value work.",
    light: "/mockups/crm/crm-records-light.png",
    dark: "/mockups/crm/crm-records-dark.png",
  },
  {
    title: "Guidance from rollout to scale",
    description:
      "Separate Personal and Company Organisations with role-based boundaries, active session control, and scoped guests.",
    light: "/mockups/project-tasks-events/tasks-calendarview-light.png",
    dark: "/mockups/project-tasks-events/tasks-calendarview-dark.png",
  },
  {
    title: "Built for governed ROI",
    description:
      "Keep every external reply, CRM update, and financial action behind human-in-the-loop approval.",
    light: "/mockups/finance/finance-overview-light.png",
    dark: "/mockups/finance/finance-overview-dark.png",
  },
] as const;

export default function EnterprisePage() {

  return (
    <main className="flex-1 flex flex-col bg-background text-foreground">
      {/* 1. Hero */}
      <section className="text-center page-hero pb-24">
        <div className={WRAP}>
          <h1 className="type-h1 mx-auto max-w-[20ch]">
            One AI workspace for the most ambitious enterprises
          </h1>
          <p className="mt-6 type-lead max-w-[56ch] mx-auto">
            KeilHQ gives organizations the connected context, governance, and
            multi-agent AI to tackle work that once felt out of reach.
          </p>

          <CustomerLogos className="mt-16" />

          <div className="mt-16 rounded-[4px] border border-border bg-card overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
            <AppWindowShot
              light="/mockups/home-hero-light.png"
              dark="/mockups/home-hero-dark.png"
              alt="KeilHQ workspace in use"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. Built for business */}
      <section className={`${WRAP} pb-24 text-center`}>
        <h2 className={H2}>Built for business. Backed by intelligence.</h2>
        <p className={LEAD}>
          KeilHQ combines projects, knowledge, CRM, and enterprise permissions
          so teams can deploy AI safely across daily operations.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="rounded-[4px] border border-border bg-card overflow-hidden flex flex-col"
            >
              <div className="p-6 sm:p-7 min-h-[150px]">
                <h3 className="font-display text-lg font-semibold tracking-tight leading-snug text-foreground">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                  {p.description}
                </p>
              </div>
              {/* Fixed-height viewport; screenshot bleeds off right + bottom */}
              <div className="relative mt-auto h-[240px] sm:h-[280px] overflow-hidden pl-6 sm:pl-7">
                <div className="w-[135%] rounded-tl-md border-l border-t border-border overflow-hidden shadow-sm">
                  <AppWindowShot
                    light={p.light}
                    dark={p.dark}
                    alt={p.title}
                    sizes="(min-width: 768px) 600px, 100vw"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. AI for every team */}
      <section className={`${WRAP} pb-24 text-center`}>
        <h2 className={H2}>AI for every team</h2>
        <p className={LEAD}>
          Connect Google, Microsoft, Notion, and GitHub via MCP so employees work
          across systems, data, and approvals without switching tools.
        </p>
        <div
          className="mt-10 rounded-[4px] overflow-hidden bg-cover bg-center p-6 sm:p-10"
          style={{ backgroundImage: "url('/backgrounds/01-arctic-aurora.png')" }}
        >
          <div className="rounded-md overflow-hidden bg-card shadow-[0_24px_60px_rgba(0,0,0,0.25)]">
            <Image
              src="/project.png"
              alt="KeilHQ connected workspace"
              width={1600}
              height={1000}
              className="w-full h-auto object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* 4. Customer cards (not linked: case study pages are hidden) */}
      <section className={`${WRAP} pb-24`}>
        <h3 className="font-display text-lg font-semibold tracking-tight text-foreground mb-5">How they use KeilHQ</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CASE_STUDIES.map((s) => (
            <div key={s.slug} className="flex flex-col gap-3">
              <div
                className="relative aspect-square rounded-[4px] overflow-hidden bg-cover bg-center flex items-center justify-center"
                style={{ backgroundImage: `url('${s.coverBg}')` }}
              >
                <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
                {s.customerLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={s.customerLogo}
                    alt={s.customerName}
                    className="relative z-10 h-10 w-auto max-w-[70%] object-contain brightness-0 invert"
                  />
                ) : (
                  <span className="relative z-10 font-display text-xl text-white">
                    {s.customerName}
                  </span>
                )}
              </div>
              <span className="text-[14px] font-medium leading-snug text-foreground line-clamp-3">
                {s.title}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Deployment */}
      <section className={`${WRAP} pb-28`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 lg:pl-10 flex flex-col gap-4">
            <h2 className={H2}>Deployment: Make AI part of everyday work</h2>
            <p className="text-[15px] sm:text-[17px] leading-[1.5] text-muted-foreground max-w-[44ch] text-pretty">
              We work alongside your team to configure role permissions, connect
              MCP data sources, and roll out governed workflows with confidence.
            </p>
            <div className="pt-1">
              <Link href="/legal" className={PILL}>
                Security &amp; compliance
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div
              className="relative aspect-[4/3] rounded-[4px] overflow-hidden bg-cover bg-center"
              style={{ backgroundImage: "url('/backgrounds/02-monsoon-forest.png')" }}
            >
              <div aria-hidden="true" className="absolute inset-0 bg-black/10" />
              <svg
                viewBox="0 0 400 300"
                className="absolute inset-0 size-full text-white"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <line x1="20" y1="150" x2="380" y2="150" strokeWidth="1" />
                <path d="M372 145l8 5-8 5" strokeWidth="1" />
                <circle cx="70" cy="150" r="70" strokeWidth="1" />
                <path d="M170 150V90q0-40 40-40h190" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M290 150v140" strokeWidth="1" strokeDasharray="3 3" />
                {[[20, "01"], [170, "02"], [290, "03"]].map(([x, l]) => (
                  <g key={l as string}>
                    <circle cx={x as number} cy="150" r="3.5" fill="currentColor" />
                    <text x={x as number} y="168" fontSize="10" fill="currentColor" stroke="none">
                      {l}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
