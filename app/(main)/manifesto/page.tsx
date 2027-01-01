import type { Metadata } from "next";

const PAGE_TITLE = "The KeilHQ Manifesto";
const PAGE_DESCRIPTION =
  "Our principles for building a shared workspace where small teams and AI agents do meaningful work together.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "https://keilhq.in/manifesto" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in/manifesto",
    siteName: "KeilHQ",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: PAGE_TITLE }],
    type: "article",
  },
};

const SECTIONS = [
  {
    title: "The problem",
    paragraphs: [
      "Teams spend too much time keeping their tools up to date. Decisions live in meetings, plans in documents, and progress in separate trackers. People have to piece the story together before they can act.",
      "AI can help find information, but a useful workspace also needs to connect that information to the work itself.",
    ],
  },
  {
    title: "What we believe",
    paragraphs: [
      "Small teams deserve tools that give them room to do their best work. They bring judgment, craft, and relationships to the work. Agents can take on the repetitive steps that slow them down.",
      "Agents need current context and clear boundaries. People should be able to see what an agent is doing, review consequential actions, and step in when needed.",
    ],
  },
  {
    title: "Why we built KeilHQ",
    paragraphs: [
      "KeilHQ brings projects, knowledge, communication, CRM, and finance into a shared workspace. Humans and agents can work from the same context as decisions turn into tasks and deliverables.",
      "We want teams to spend less time coordinating tools and more time building. Our longer-term ambition is for workspaces to exchange deliverables across companies with clear verification and control.",
    ],
  },
  {
    title: "Our commitments",
    paragraphs: [
      "We build for focused teams. We prioritize fast, dependable software and coherent workflows that cover the essentials of running a company.",
      "Customer knowledge stays under the customer’s control. We design permissions and oversight into agent workflows, and we support interoperability between teams and workspaces.",
      "We value craft and responsible use. Our aim is to distribute the benefits of AI across many teams and avoid uses that harm the people the technology serves.",
    ],
  },
];

export default function ManifestoPage() {
  return (
    <main className="flex-1 bg-background text-foreground">
      <div className="site-container-reading pb-24 pt-32 sm:pt-40">
        <header className="border-b border-border pb-12 sm:pb-16">
          <p className="type-eyebrow mb-5">Company</p>
          <h1 className="type-h1">The KeilHQ Manifesto</h1>
          <p className="mt-6 text-[18px] leading-relaxed text-muted-foreground">
            We believe software should give people more time for meaningful work.
          </p>
        </header>
        {SECTIONS.map((section) => (
          <section key={section.title} className="border-b border-border py-10 sm:py-14">
            <h2 className="type-h3 mb-5">{section.title}</h2>
            <div className="space-y-4 text-[16px] leading-[1.7] text-muted-foreground sm:text-[17px]">
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
