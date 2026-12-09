import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CASE_STUDIES } from "@/_lib/case-studies";
import { FinalCta } from "@/_components/landing/final-cta";

const PAGE_TITLE = "Enterprise — Connected AI Workspace at Scale";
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

const CUSTOMER_LOGOS = [
  { name: "Guardex AI", src: "/customers/guardex-ai.png" },
  { name: "Unmaster", src: "/customers/unmaster.png" },
  { name: "Visomni AI", src: "/customers/visomni-ai.png" },
  { name: "Milopure AI", src: "/customers/milopure-ai.png" },
  { name: "Nuzio AI", src: "/customers/nuzio-ai.png" },
] as const;

const INSIGHTS = [
  {
    title: "How Guardex AI consolidated four trackers into one workspace",
    category: "Case Study",
    bgImage: "/backgrounds/06-golden-hour.png",
    href: "/case-studies/guardex-ai-unified-operations",
    visual: "line" as const,
  },
  {
    title: "Human-in-the-loop governance for enterprise AI & MCP",
    category: "Intelligence",
    bgImage: "/backgrounds/12-amber-rose-classic.png",
    href: "/use-cases/intelligence",
    visual: "quadrant" as const,
  },
  {
    title: "Security, RSA & compliance architecture at KeilHQ",
    category: "Legal & Trust",
    bgImage: "/backgrounds/01-arctic-aurora.png",
    href: "/legal",
    visual: "orbit" as const,
  },
] as const;

const WRAP = "w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12";
const H2 =
  "font-display text-[clamp(2rem,4vw,2.75rem)] font-medium leading-[1.1] tracking-tight text-foreground";
const LEAD =
  "mt-4 text-[15px] sm:text-[17px] font-normal leading-[1.5] text-muted-foreground max-w-[56ch] mx-auto text-pretty";
const PILL =
  "inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-6 py-2.5 text-[14px] font-medium hover:opacity-90 transition-[transform,opacity] duration-150 active:scale-[0.97] whitespace-nowrap";

/** Light/dark screenshot pair that follows the site theme. */
function ThemedShot({
  name,
  alt,
  className = "",
  priority = false,
}: {
  name: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <>
      <Image
        src={`/mockups/${name}-light.png`}
        alt={alt}
        width={1600}
        height={1000}
        priority={priority}
        className={`${className} dark:hidden`}
      />
      <Image
        src={`/mockups/${name}-dark.png`}
        alt={alt}
        width={1600}
        height={1000}
        priority={priority}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}

const PILLARS = [
  {
    title: "Connected workspace intelligence",
    description:
      "Bring multi-agent AI into live projects, CRM pipelines, and docs so teams can delegate high-value work.",
    shot: "home-crm",
  },
  {
    title: "Guidance from rollout to scale",
    description:
      "Separate Personal and Company Organisations with role-based boundaries, active session control, and scoped guests.",
    shot: "home-project",
  },
  {
    title: "Built for governed ROI",
    description:
      "Keep every external reply, CRM update, and financial action behind human-in-the-loop approval.",
    shot: "home-finance",
  },
] as const;

export default function EnterprisePage() {
  const stories = CASE_STUDIES.slice(0, 5);

  return (
    <main className="flex-1 flex flex-col bg-background text-foreground">
      {/* 1. Hero */}
      <section className="text-center pt-28 sm:pt-36 pb-20">
        <div className={WRAP}>
          <h1
            className="font-display text-[clamp(1.875rem,5.5vw,4.25rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-foreground text-balance mx-auto max-w-[20ch]"
            style={{ textWrap: "balance" }}
          >
            One AI workspace for the most ambitious enterprises
          </h1>
          <p className="mt-6 text-[15px] sm:text-[17px] font-normal leading-[1.5] text-muted-foreground max-w-[56ch] mx-auto text-pretty">
            KeilHQ gives organizations the connected context, governance, and
            multi-agent AI to tackle work that once felt out of reach.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="mailto:hello@keilhq.in?subject=KeilHQ%20Enterprise%20Inquiry"
              className={PILL}
            >
              Contact sales
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-14 gap-y-6 opacity-75">
            {CUSTOMER_LOGOS.map((logo) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={logo.name}
                src={logo.src}
                alt={logo.name}
                className="h-6 w-auto object-contain grayscale contrast-125 dark:invert"
              />
            ))}
          </div>

          <div className="relative mt-16 rounded-[4px] border border-border bg-card p-3 sm:p-4 text-left">
            <div className="relative overflow-hidden rounded-[2px]">
              <ThemedShot
                name="home-hero"
                alt="KeilHQ workspace in use"
                priority
                className="w-full h-auto object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
              />
              <p className="absolute left-[3%] bottom-[22%] text-[17px] text-white">It&apos;s</p>
              <p className="absolute left-[12%] bottom-[12%] text-[17px] text-white">helping</p>
              <p className="absolute left-[24%] bottom-[3%] text-[17px] text-white">Guardex AI</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Built for business */}
      <section className={`${WRAP} pt-12 pb-24 text-center`}>
        <h2 className={H2}>Built for business. Backed by intelligence.</h2>
        <p className={LEAD}>
          KeilHQ combines projects, knowledge, CRM, and enterprise permissions
          so teams can deploy AI safely across daily operations.
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="rounded-[4px] border border-border bg-card overflow-hidden"
            >
              <div className="p-6 pb-0">
                <h3 className="font-display text-lg font-semibold tracking-tight leading-snug text-foreground">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.55] text-muted-foreground">
                  {p.description}
                </p>
              </div>
              <div className="relative mt-8 h-[300px] overflow-hidden">
                <div className="absolute left-8 top-4 w-[125%] rounded-tl-md border border-border overflow-hidden shadow-sm">
                  <ThemedShot
                    name={p.shot}
                    alt={p.title}
                    className="w-full h-auto object-cover object-left-top"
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

      {/* 4. Stories */}
      <section className={`${WRAP} pb-24`}>
        <h3 className="font-display text-lg font-semibold tracking-tight text-foreground mb-5">Read their stories</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {stories.map((s) => (
            <Link key={s.slug} href={`/case-studies/${s.slug}`} className="group flex flex-col gap-3">
              <div
                className="relative aspect-square rounded-[4px] overflow-hidden bg-cover bg-center flex items-center justify-center transition-opacity duration-300 group-hover:opacity-90"
                style={{ backgroundImage: `url('${s.coverBg}')` }}
              >
                <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
                {s.customerLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={s.customerLogo}
                    alt={s.customerName}
                    className="relative z-10 h-8 w-auto max-w-[70%] object-contain brightness-0 invert"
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
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Deployment */}
      <section className={`${WRAP} pb-28`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 lg:pl-10 flex flex-col gap-4">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-medium tracking-tight leading-[1.12] text-foreground">
              Deployment: Make AI part of everyday work
            </h2>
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

      {/* 6. Insights */}
      <section className={`${WRAP} pb-28 text-center`}>
        <h2 className={H2}>Insights for enterprise leaders</h2>
        <p className={LEAD}>
          Explore customer stories, AI governance patterns, and rollout guidance
          for scaling connected workspaces across their organizations.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/case-studies" className={PILL}>
            Explore resources
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {INSIGHTS.map((item) => (
            <Link key={item.title} href={item.href} className="group flex flex-col gap-3">
              <div
                className="relative aspect-square rounded-[4px] overflow-hidden bg-cover bg-center p-8 flex items-center justify-center"
                style={{ backgroundImage: `url('${item.bgImage}')` }}
              >
                {item.visual === "line" && (
                  <div className="w-full h-3/4 rounded-sm bg-white/95 p-5 shadow-lg flex flex-col justify-between">
                    <span className="text-[13px] font-medium text-neutral-500">Workspace consolidation</span>
                    <div className="flex items-end gap-2 h-24">
                      {[35, 48, 60, 74, 92].map((h, i) => (
                        <div key={i} className="flex-1 rounded-sm bg-copper" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                )}
                {item.visual === "quadrant" && (
                  <div className="w-3/4 aspect-square border border-white/70 grid grid-cols-2 grid-rows-2">
                    <div className="border-r border-b border-dashed border-white/50" />
                    <div className="border-b border-dashed border-white/50 bg-white/15 flex items-center justify-center">
                      <span className="size-2.5 rounded-full bg-white" />
                    </div>
                    <div className="border-r border-dashed border-white/50" />
                    <div />
                  </div>
                )}
                {item.visual === "orbit" && (
                  <div className="w-3/4 aspect-square rounded-full border border-dashed border-white/70 flex items-center justify-center">
                    <div className="w-2/3 h-2/3 rounded-full border border-white/70" />
                  </div>
                )}
              </div>
              <h3 className="font-display text-lg font-semibold tracking-tight leading-snug text-foreground group-hover:text-muted-foreground/80 transition-colors">{item.title}</h3>
              <span className="text-[13px] text-muted-foreground">{item.category}</span>
              <span className="text-[13px] font-medium text-foreground">Learn more ›</span>
            </Link>
          ))}
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
