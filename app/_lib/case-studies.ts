export type CaseStudyCategory =
  | "Workspace"
  | "Intelligence"
  | "Operations"
  | "Engineering";

export interface CaseStudySpread {
  leftImage: string;
  leftBg: string;
  leftCaption: string;
  rightImage: string;
  rightBg: string;
  rightCaption: string;
}

export interface CaseStudyStorySection {
  heading: string;
  lead: string;
  paragraphs: string[];
  spread?: CaseStudySpread;
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  category: CaseStudyCategory;
  date: string;
  dateIso: string;
  featured?: "primary" | "secondary";
  customerName: string;
  customerLogo?: string;
  metric: string;
  coverBg: string;
  coverImage: string;
  gallery: {
    image: string;
    bg: string;
    alt: string;
  }[];
  sections: CaseStudyStorySection[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "guardex-ai-unified-operations",
    title: "How Guardex AI runs security engineering and client delivery in one workspace",
    summary:
      "Guardex AI replaced four disconnected trackers with KeilHQ, cutting weekly status overhead in half while keeping client handoffs and incident docs in one place.",
    category: "Workspace",
    date: "Nov 18, 2026",
    dateIso: "2026-11-18",
    featured: "primary",
    customerName: "Guardex AI",
    customerLogo: "/customers/guardex-ai.png",
    metric: "52% less status overhead",
    coverBg: "/backgrounds/09-fluted-cobalt-amber.png",
    coverImage: "/project.png",
    gallery: [
      {
        image: "/mockups/project-tasks-events/tasks-overviewpage-light.png",
        bg: "/backgrounds/09-fluted-cobalt-amber.png",
        alt: "Guardex AI project overview",
      },
      {
        image: "/mockups/motion/motion-page-light.png",
        bg: "/backgrounds/14-slate-reed-obsidian.png",
        alt: "Guardex AI security runbooks in Motion",
      },
      {
        image: "/mockups/dashboard/ai-chat-light.png",
        bg: "/backgrounds/01-arctic-aurora.png",
        alt: "Guardex AI workspace assistant",
      },
    ],
    sections: [
      {
        heading: "Security delivery without tool sprawl",
        lead: "Scaling an enterprise AI security team meant juggling audit specs, client calls, and engineering sprints, with decisions getting lost between tools.",
        paragraphs: [
          "Before moving to KeilHQ, Guardex AI kept client onboarding docs in Drive, sprint tasks in a separate tracker, and meeting follow-ups in chat threads. Whenever an enterprise customer asked for a timeline update, engineers had to piece together context from three tabs.",
          "By consolidating projects, Motion docs, and call transcripts into one connected workspace, every deliverable now carries its specification, audit trail, and owner comments directly on the task.",
        ],
        spread: {
          leftImage: "/mockups/project-tasks-events/tasks-kanbanview-light.png",
          leftBg: "/backgrounds/01-arctic-aurora.png",
          leftCaption:
            "Guardex AI engineering and client delivery boards stay synced on the same underlying tasks.",
          rightImage: "/mockups/motion/motion-folder-light.png",
          rightBg: "/backgrounds/14-slate-reed-obsidian.png",
          rightCaption:
            "Audit playbooks and customer specs live inside structured Motion folders beside active work.",
        },
      },
      {
        heading: "Async clarity for distributed teams",
        lead: "Instead of booking daily syncs across time zones, Guardex AI relies on live activity streams and AI-extracted call actions.",
        paragraphs: [
          "Every customer review call is summarized automatically into Motion with proposed follow-up tasks waiting for one-click sign-off. Builders stay focused while leadership gets real-time visibility into blockers.",
        ],
      },
    ],
  },
  {
    slug: "unmaster-creative-pipeline",
    title: "Unmaster connects studio pipelines, client approvals, and retainers",
    summary:
      "Unmaster brought audio production schedules, CRM deal pipelines, and retainer invoices into KeilHQ so producers never chase spreadsheets.",
    category: "Operations",
    date: "Nov 04, 2026",
    dateIso: "2026-11-04",
    featured: "secondary",
    customerName: "Unmaster",
    customerLogo: "/customers/unmaster.png",
    metric: "3× faster client handoffs",
    coverBg: "/backgrounds/12-amber-rose-classic.png",
    coverImage: "/mockups/crm/crm-overview-light.png",
    gallery: [
      {
        image: "/mockups/crm/crm-overview-light.png",
        bg: "/backgrounds/12-amber-rose-classic.png",
        alt: "Unmaster CRM pipeline",
      },
      {
        image: "/mockups/finance/finance-invoices-light.png",
        bg: "/backgrounds/06-golden-hour.png",
        alt: "Unmaster retainer invoicing",
      },
      {
        image: "/mockups/messages/message-light.png",
        bg: "/backgrounds/05-crimson-pulse.png",
        alt: "Unmaster team collaboration",
      },
    ],
    sections: [
      {
        heading: "From signed deal to studio kickoff in minutes",
        lead: "Production studios lose momentum when sales context stays trapped in a separate CRM.",
        paragraphs: [
          "Unmaster uses KeilHQ's relational CRM alongside Project Spaces. The moment a label or creator deal moves to Closed Won, the project brief, key contacts, and retainer milestones flow straight into delivery.",
          "Finance books stay private to founders while still surfacing overdue invoice signals on the project space so account leads never get caught off guard.",
        ],
        spread: {
          leftImage: "/mockups/crm/crm-record-overview-light.png",
          leftBg: "/backgrounds/12-amber-rose-classic.png",
          leftCaption:
            "Every studio account keeps emails, call notes, and open retainers on one record.",
          rightImage: "/mockups/finance/finance-overview-light.png",
          rightBg: "/backgrounds/06-golden-hour.png",
          rightCaption:
            "Retainer milestones and cash flow update alongside active studio projects.",
        },
      },
    ],
  },
  {
    slug: "visomni-ai-intelligence-workflows",
    title: "Visomni AI turns weekly research calls into executable roadmaps",
    summary:
      "With KeilHQ Intelligence, Visomni AI synthesizes customer interviews, drafts specs, and routes approved tasks directly to engineering.",
    category: "Intelligence",
    date: "Oct 22, 2026",
    dateIso: "2026-10-22",
    customerName: "Visomni AI",
    customerLogo: "/customers/visomni-ai.png",
    metric: "4 hrs saved per week",
    coverBg: "/backgrounds/03-violet-nebula.png",
    coverImage: "/mockups/dashboard/ai-chat-light.png",
    gallery: [
      {
        image: "/mockups/dashboard/ai-chat-light.png",
        bg: "/backgrounds/03-violet-nebula.png",
        alt: "Visomni AI workspace chat",
      },
      {
        image: "/mockups/meeting/meetings-summary-light.png",
        bg: "/backgrounds/11-streaks-indigo-rose.png",
        alt: "Visomni AI meeting summaries",
      },
      {
        image: "/mockups/dashboard/ai-websearch-light.png",
        bg: "/backgrounds/01-arctic-aurora.png",
        alt: "Visomni AI live research",
      },
    ],
    sections: [
      {
        heading: "AI grounded in real customer conversations",
        lead: "Generic chatbots don't know what your customers asked for yesterday. KeilHQ Intelligence does.",
        paragraphs: [
          "Visomni AI's product team records discovery calls directly in KeilHQ. After every session, Intelligence links the transcript to the customer's CRM record and proposes scoped roadmap tasks.",
          "Because every write action waits for human approval, product leads review and confirm new tasks in seconds without risking noisy backlogs.",
        ],
        spread: {
          leftImage: "/mockups/meeting/meetings-action-light.png",
          leftBg: "/backgrounds/03-violet-nebula.png",
          leftCaption:
            "Action items extracted from customer calls wait for explicit product-lead sign-off.",
          rightImage: "/mockups/motion/motion-AIchat-light.png",
          rightBg: "/backgrounds/11-streaks-indigo-rose.png",
          rightCaption:
            "Product managers query months of research notes with cited answers.",
        },
      },
    ],
  },
  {
    slug: "milopure-ai-finance-ops",
    title: "Milopure AI automates bank reconciliation and vendor ledgers",
    summary:
      "Milopure AI consolidated multi-currency statements, recurring vendor costs, and project budgets inside KeilHQ Finance.",
    category: "Operations",
    date: "Oct 09, 2026",
    dateIso: "2026-10-09",
    customerName: "Milopure AI",
    customerLogo: "/customers/milopure-ai.png",
    metric: "Zero spreadsheet close",
    coverBg: "/backgrounds/02-monsoon-forest.png",
    coverImage: "/mockups/finance/finance-banking-light.png",
    gallery: [
      {
        image: "/mockups/finance/finance-banking-light.png",
        bg: "/backgrounds/02-monsoon-forest.png",
        alt: "Milopure AI bank imports",
      },
      {
        image: "/mockups/finance/finance-reports-light.png",
        bg: "/backgrounds/08-emerald-champagne.png",
        alt: "Milopure AI margin reports",
      },
      {
        image: "/mockups/finance/finance-overview-light.png",
        bg: "/backgrounds/10-fluted-copper-gold.png",
        alt: "Milopure AI cash flow",
      },
    ],
    sections: [
      {
        heading: "Daily cash-flow clarity for lean teams",
        lead: "Founders shouldn't have to wait until the end of the quarter to know their real burn and receivables.",
        paragraphs: [
          "Milopure AI imports monthly PDF and CSV bank statements into KeilHQ Finance, where transactions are auto-categorized against project budgets and recurring SaaS costs.",
          "With strict book-level permissions, finance stays restricted to leadership while still keeping operations aligned.",
        ],
        spread: {
          leftImage: "/mockups/finance/finance-reports-light.png",
          leftBg: "/backgrounds/02-monsoon-forest.png",
          leftCaption:
            "Real-time cash flow and category reporting across Rupee and Dollar books.",
          rightImage: "/mockups/finance/finance-transaction-light.png",
          rightBg: "/backgrounds/08-emerald-champagne.png",
          rightCaption:
            "Parsed bank statements categorized cleanly for weekly review.",
        },
      },
    ],
  },
  {
    slug: "nuzio-ai-knowledge-hub",
    title: "Nuzio AI builds a searchable engineering and onboarding wiki",
    summary:
      "Nuzio AI linked Google Drive decks, Notion specs, and meeting memory in Motion so new hires ship in their first week.",
    category: "Engineering",
    date: "Sep 26, 2026",
    dateIso: "2026-09-26",
    customerName: "Nuzio AI",
    customerLogo: "/customers/nuzio-ai.png",
    metric: "Day-1 onboarding",
    coverBg: "/backgrounds/07-glacier-glass.png",
    coverImage: "/mockups/motion/motion-folder-light.png",
    gallery: [
      {
        image: "/mockups/motion/motion-folder-light.png",
        bg: "/backgrounds/07-glacier-glass.png",
        alt: "Nuzio AI Motion folders",
      },
      {
        image: "/mockups/integrations/integrations-light.png",
        bg: "/backgrounds/04-deep-ocean.png",
        alt: "Nuzio AI connected tools",
      },
      {
        image: "/mockups/motion/motion-share-light.png",
        bg: "/backgrounds/14-slate-reed-obsidian.png",
        alt: "Nuzio AI document sharing",
      },
    ],
    sections: [
      {
        heading: "One knowledge graph across Drive, Notion, and Motion",
        lead: "Migrating years of docs shouldn't be a prerequisite for finding answers.",
        paragraphs: [
          "Nuzio AI connected Google Drive and Notion directly inside Motion folders. Architecture specs stay live in place without duplicate uploads, while Motion's AI chat answers onboarding questions with direct links to the source.",
        ],
        spread: {
          leftImage: "/mockups/integrations/integrations-light.png",
          leftBg: "/backgrounds/04-deep-ocean.png",
          leftCaption:
            "Connected Drive, GitHub, and Notion accounts surfaced in one workspace.",
          rightImage: "/mockups/motion/motion-page-light.png",
          rightBg: "/backgrounds/07-glacier-glass.png",
          rightCaption:
            "Engineering handbooks organized beside sprint deliverables.",
        },
      },
    ],
  },
  {
    slug: "qeno-ai-calm-collaboration",
    title: "Qeno AI replaces noisy chat channels with contextual threads",
    summary:
      "Qeno AI moved client escalations and internal reviews into KeilHQ's unified inbox and task-linked threads.",
    category: "Workspace",
    date: "Sep 14, 2026",
    dateIso: "2026-09-14",
    customerName: "Qeno AI",
    customerLogo: "/customers/qeno-ai.png",
    metric: "Zero missed replies",
    coverBg: "/backgrounds/04-deep-ocean.png",
    coverImage: "/mockups/messages/message-sidebar-light.png",
    gallery: [
      {
        image: "/mockups/messages/message-sidebar-light.png",
        bg: "/backgrounds/04-deep-ocean.png",
        alt: "Qeno AI channels and inbox",
      },
      {
        image: "/mockups/messages/message-dialog-light.png",
        bg: "/backgrounds/13-amber-coral-violet.png",
        alt: "Qeno AI inline replies",
      },
      {
        image: "/mockups/project-tasks-events/tasks-activity-light.png",
        bg: "/backgrounds/14-slate-reed-obsidian.png",
        alt: "Qeno AI task activity",
      },
    ],
    sections: [
      {
        heading: "High-signal conversations tied to real deliverables",
        lead: "When chat is disconnected from tasks, important decisions vanish in scrollback.",
        paragraphs: [
          "Qeno AI uses KeilHQ's Waiting-on-Reply view and task-linked threads so every client question stays attached to the deliverable it affects.",
        ],
        spread: {
          leftImage: "/mockups/messages/message-light.png",
          leftBg: "/backgrounds/04-deep-ocean.png",
          leftCaption:
            "Threads stay linked to tasks, specs, and customer timelines.",
          rightImage: "/mockups/messages/message-dialog-light.png",
          rightBg: "/backgrounds/13-amber-coral-violet.png",
          rightCaption:
            "Approve and send external replies without switching apps.",
        },
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}

