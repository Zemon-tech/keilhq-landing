import type { Metadata } from "next";
import { FinalCta } from "@/_components/landing/final-cta";

const PAGE_TITLE = "KeilHQ Manifesto";
const PAGE_DESCRIPTION =
  "Our Manifesto describes the principles we use to build calm, connected work software at KeilHQ.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://keilhq.in/manifesto",
  },
  openGraph: {
    title: `${PAGE_TITLE} | KeilHQ`,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in/manifesto",
    siteName: "KeilHQ",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: PAGE_TITLE }],
    locale: "en_US",
    type: "article",
  },
};

const PRINCIPLES = [
  {
    heading: "One connected workspace",
    paragraphs: [
      "Modern teams don't fail because they lack tools, they fail because their context is fragmented across half a dozen disconnected tabs. Decisions happen in chat, specs live in one drive, tasks sit in another tracker, and customer promises vanish into meeting recordings.",
      "We build KeilHQ so projects, knowledge, CRM, conversations, and financial ledgers share one underlying graph. When a decision is made, the work, the owner, and the timeline stay connected automatically.",
    ],
  },
  {
    heading: "Human-in-the-loop intelligence",
    paragraphs: [
      "AI should remove mechanical busywork, not take agency away from the people responsible for the outcome. Agents inside KeilHQ synthesize calls, research accounts, and draft follow-ups grounded in your live workspace.",
      "Read-only research is instant, while every meaningful write or external message waits for your explicit sign-off. You stay in command of what ships to your team and your customers.",
    ],
  },
  {
    heading: "Calm over notification noise",
    paragraphs: [
      "Software built for engagement optimizes for interruptions. Software built for execution optimizes for clarity. We design every surface, from Kanban boards and Motion docs to our unified inbox, to surface signal and suppress low-value chatter.",
      "Asynchronous activity streams, explicit blockers, and structured meeting memory replace unnecessary status meetings so builders have uninterrupted space to do their best work.",
    ],
  },
  {
    heading: "Ownership and long-term trust",
    paragraphs: [
      "Your workspace holds your company's institutional memory. We believe you should never be locked in or left guessing who can see sensitive records.",
      "KeilHQ enforces clear role-based boundaries between teams, guests, and private financial books, connects cleanly with the tools you already rely on via open standards like MCP, and lets you export your data anytime.",
    ],
  },
] as const;

export default function ManifestoPage() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Centered Charter Header */}
      <header className="w-full max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-14 sm:pb-16 text-center">
        <span className="inline-block text-[12px] font-medium text-muted-foreground mb-4">
          Company
        </span>
        <h1
          className="font-display text-[clamp(2.4rem,5vw,3.75rem)] font-medium tracking-[-0.035em] leading-[1.06] text-foreground"
          style={{ textWrap: "balance" }}
        >
          KeilHQ Manifesto
        </h1>
        <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-muted-foreground max-w-[48ch] mx-auto">
          Our Manifesto describes the principles we use to build calm, connected
          work software.
        </p>
      </header>

      {/* Single-Column Editorial Body (matches legal pages width) */}
      <article className="w-full max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 pb-24 sm:pb-32 text-left">
        {/* Intro */}
        <div className="flex flex-col gap-5 pb-16 sm:pb-20">
          <p className="text-[15.5px] sm:text-[16px] leading-[1.72] text-muted-foreground text-justify hyphens-auto">
            This document reflects the convictions we&apos;ve refined building
            KeilHQ alongside engineering, operations, and product teams. Software
            shapes how a company thinks, and when tools fragment, teams slow down.
          </p>
          <p className="text-[15.5px] sm:text-[16px] leading-[1.72] text-muted-foreground text-justify hyphens-auto">
            KeilHQ&apos;s mission is to give modern teams a single, calm workspace
            where human judgment and autonomous AI work together without
            friction. To that end, we commit to the following principles:
          </p>
        </div>

        {/* Principles */}
        <div className="flex flex-col gap-16 sm:gap-20">
          {PRINCIPLES.map((item) => (
            <section key={item.heading} className="flex flex-col gap-4">
              <h2 className="font-display text-[24px] sm:text-[28px] font-medium tracking-[-0.025em] leading-[1.2] text-foreground">
                {item.heading}
              </h2>
              <div className="flex flex-col gap-4">
                {item.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[15.5px] sm:text-[16px] leading-[1.72] text-muted-foreground text-justify hyphens-auto"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      <FinalCta />
    </main>
  );
}

