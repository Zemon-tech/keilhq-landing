import type { Metadata } from "next";
import { FinalCta } from "@/_components/landing/final-cta";

const PAGE_TITLE = "The KeilHQ Manifesto";
const PAGE_DESCRIPTION =
  "Software was built to serve humans. Our manifesto explains why we are building an AI-native workspace where small teams and agents build side by side.";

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

type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: { lead: string; text: string }[] };

const PARTS: { label: string; title: string; blocks: Block[] }[] = [
  {
    label: "Part 01",
    title: "The Past",
    blocks: [
      {
        type: "p",
        text: "For the last two decades, we built tools for project management, documentation, and communication. They organized our work, yet we still had to manually update every board, connect every document, and push every task forward. We became data-entry clerks for our own tools.",
      },
      {
        type: "p",
        text: "Then came the AI shift. Chatbots stopped us from searching through endless links. Soon after, agents emerged: systems given a goal and a set of tools to execute it.",
      },
      {
        type: "p",
        text: "Yet we are still stuck in the middle. Today's agents remain semi-autonomous, constantly pausing to ask for permission. Meanwhile, legacy software merely bolted on chat assistants. They offer passive suggestions while leaving the heavy lifting to you.",
      },
    ],
  },
  {
    label: "Part 02",
    title: "The Present",
    blocks: [
      { type: "p", text: "The nature of companies has permanently changed." },
      {
        type: "p",
        text: "A ten-person team today can out-execute a hundred-person company from five years ago. Startups are reaching billion-dollar valuations in months, not years. This new breed of high-velocity company cannot survive on tools built for yesterday's pace.",
      },
      { type: "p", text: "When teams move at 100x speed, two truths emerge:" },
      {
        type: "list",
        items: [
          {
            lead: "Context is everything.",
            text: "Data is no longer just for human dashboards; it is the fuel for autonomous execution. A meeting sparks a decision, which shapes a roadmap, which creates a task. Without a living knowledge graph connecting these relationships, agents are blind.",
          },
          {
            lead: "Assistants are not enough.",
            text: "Agents do not just need to summarize your work; they need to do the work.",
          },
        ],
      },
      {
        type: "p",
        text: "We also hold a third belief, and we want to be honest about it.",
      },
      {
        type: "p",
        text: "We do not believe one person can build a sustainable, large-scale business alone. Companies are built on trust, judgment, taste, and relationships, and those are team sports. But we are equally certain of this: a small, high-performing team, armed with the right tools and working alongside agents, can outperform teams that still run on older methods.",
      },
      {
        type: "p",
        text: "That is who we build for. Not the crowd, not the committee. The small team that moves fast, cares about its craft, and serves its niche as well as it possibly can. Such a team needs tools that are fast, smooth, and secure, and that cover everything required to manage, build, and grow a company.",
      },
    ],
  },
  {
    label: "Part 03",
    title: "The Future",
    blocks: [
      { type: "p", text: "This is why we built KeilHQ." },
      {
        type: "p",
        text: "KeilHQ is an AI-native shared workspace where humans and agents build side by side on top of your company's live context. We give high-growth teams everything they need to run their business in one place, and this is only Step 1.",
      },
      {
        type: "p",
        text: "We believe the future of software is an autonomous workforce operating across company boundaries.",
      },
      {
        type: "p",
        text: "Imagine Company A builds for Company B, both running on KeilHQ. When Company A finishes a deliverable, its workspace automatically verifies the output against the original requirements and sends it to Company B's KeilHQ. Company B's workspace validates the work, triggers the payment, and Company A's workspace notifies the founder that the deal is closed.",
      },
      {
        type: "p",
        text: "Humans set the vision, make the critical calls, and build relationships. Agents handle the rest.",
      },
    ],
  },
];

const CHARTER_INTRO =
  "Our mission is to give small, high-performing teams the power to build, run, and grow companies that once required armies. To that end, we commit to the following principles.";

const PRINCIPLES = [
  {
    heading: "Small teams, big leverage",
    text: "We build for focused teams, not for headcount. We will measure our success by what a small team can accomplish with KeilHQ, and we will resist features that only make sense for bloated organizations.",
  },
  {
    heading: "Humans lead, agents execute",
    text: "Humans set the vision, make the critical calls, and build relationships. Agents carry the work to completion rather than stopping to ask permission for every step. We will design autonomy with clear boundaries, so people always know what their agents are doing and can step in at any moment.",
  },
  {
    heading: "Context belongs to the company",
    text: "A company's knowledge is its most valuable asset. We commit to keeping it live, connected, and under the customer's control. We will never treat your context as ours to exploit.",
  },
  {
    heading: "Fast, smooth, and secure",
    text: "Speed without trust is recklessness, and trust without speed is bureaucracy. We commit to software that is instant to use, effortless to learn, and secure by design, especially when agents act on a team's behalf.",
  },
  {
    heading: "Everything in one place",
    text: "A small team cannot afford to stitch together twenty tools. We commit to covering what a team needs to manage, build, and grow its company, and to keeping that whole coherent rather than a pile of silos.",
  },
  {
    heading: "Craft and focus",
    text: "We would rather serve a niche exceptionally well than everyone adequately. We commit to craftsmanship over growth hacks, and to software with a point of view.",
  },
  {
    heading: "Cooperative orientation",
    text: "The autonomous company does not live in isolation. We will build open, interoperable ways for workspaces, teams, and agents to work across company boundaries, and we will work with others to make that future trustworthy.",
  },
  {
    heading: "Broadly distributed benefit",
    text: "We want AI to help many small teams compete, not to concentrate power in a few giants. We will avoid enabling uses of our technology that unduly concentrate power or harm the people it is meant to serve.",
  },
] as const;

const BODY =
  "text-[15.5px] sm:text-[16px] leading-[1.72] text-muted-foreground text-justify hyphens-auto";
const H2 =
  "font-display text-[24px] sm:text-[28px] font-medium tracking-[-0.025em] leading-[1.2] text-foreground";
const LABEL = "text-[12px] font-medium uppercase tracking-[0.12em] text-muted-foreground";

export default function ManifestoPage() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Centered Charter Header */}
      <header className="w-full min-h-[100dvh] flex flex-col items-center justify-center px-6 sm:px-8 lg:px-12 pt-4 pb-16 text-center">
        <span className="inline-block text-[12px] font-medium text-muted-foreground mb-5">
          Company
        </span>
        <h1
          className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-medium tracking-[-0.04em] leading-[1.02] text-foreground max-w-[14ch]"
          style={{ textWrap: "balance" }}
        >
          The KeilHQ Manifesto
        </h1>
        <p className="mt-8 text-[17px] sm:text-[20px] italic leading-[1.55] text-muted-foreground max-w-[44ch] mx-auto text-balance">
          Software was built to serve humans. Somewhere along the way, humans
          became the ones serving software.
        </p>
      </header>

      {/* Single-Column Editorial Body (matches legal pages width) */}
      <article className="w-full max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 pb-24 sm:pb-32 text-left">
        {/* Parts 01 to 03 */}
        <div className="flex flex-col gap-16 sm:gap-20">
          {PARTS.map((part) => (
            <section key={part.label} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className={LABEL}>{part.label}</span>
                <h2 className={H2}>{part.title}</h2>
              </div>
              {part.blocks.map((block, i) =>
                block.type === "p" ? (
                  <p key={i} className={BODY}>
                    {block.text}
                  </p>
                ) : (
                  <ol key={i} className="flex flex-col gap-4 list-decimal pl-6 marker:text-muted-foreground">
                    {block.items.map((item) => (
                      <li key={item.lead} className={`${BODY} pl-1`}>
                        <strong className="font-semibold text-foreground">{item.lead}</strong>{" "}
                        {item.text}
                      </li>
                    ))}
                  </ol>
                )
              )}
            </section>
          ))}

          {/* Charter */}
          <section className="flex flex-col gap-5 border-t border-border pt-16 sm:pt-20">
            <div className="flex flex-col gap-2">
              <span className={LABEL}>Principles</span>
              <h2 className={H2}>Our Charter</h2>
            </div>
            <p className={BODY}>{CHARTER_INTRO}</p>
          </section>

          <div className="flex flex-col gap-12 sm:gap-14">
            {PRINCIPLES.map((item, i) => (
              <section key={item.heading} className="flex flex-col gap-3">
                <span className="text-[12px] font-medium text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[20px] sm:text-[22px] font-semibold tracking-tight leading-[1.25] text-foreground">
                  {item.heading}
                </h3>
                <p className={BODY}>{item.text}</p>
              </section>
            ))}
          </div>

          {/* Closing line */}
          <p className="border-t border-border pt-12 font-display text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] leading-[1.3] text-foreground text-balance">
            Welcome to the autonomous company.
            <br />
            Welcome to KeilHQ.
          </p>
        </div>
      </article>
    </main>
  );
}
