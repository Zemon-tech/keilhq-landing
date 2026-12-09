import type {
  BentoShowcaseData,
  RichFeatureSection,
} from "@/_components/landing/feature-sections/types";

export interface BestPracticeScreenshotSection {
  id: string;
  badgeText?: string;
  title: string;
  description: string;
  lightImage: string;
  darkImage: string;
  alt: string;
}

export interface UseCaseData {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  summary: string;
  featureHref: string;
  heroMockup: {
    light: string;
    dark: string;
    alt: string;
  };
  bentoSection: BentoShowcaseData;
  bestPractices: BestPracticeScreenshotSection[];
  extraSections: RichFeatureSection[];
}

export const USE_CASES: UseCaseData[] = [
  // ── 1. Project & Team Management ─────────────────────────────────────────
  {
    slug: "project-management",
    title: "Project & Team Management",
    shortTitle: "Projects",
    eyebrow: "USE CASE · PROJECT & TEAM MANAGEMENT",
    headline: "Ship projects where work, docs, and decisions stay together.",
    subtitle:
      "Replace scattered boards and status meetings with a single workspace where every task carries its spec, owner, and approval trail.",
    summary:
      "Multi-view delivery (Board, List, Calendar, Timeline) with attached docs, clear blockers, and zero broken handoffs.",
    featureHref: "/features/task-management",
    heroMockup: {
      light: "/mockups/project-tasks-events/tasks-overviewpage-light.png",
      dark: "/mockups/project-tasks-events/tasks-overviewpage-dark.png",
      alt: "KeilHQ project overview workspace",
    },
    bentoSection: {
      variant: "bento",
      title: "Built for teams that ship without status-meeting overhead",
      description:
        "Every project view stays synchronized on the same underlying tasks, specs, and approvals.",
      cards: [
        {
          id: "pm-bento-views",
          colSpan: 2,
          title: "Switch views without duplicating work",
          description:
            "Move between Kanban Board, List, Calendar, and Timeline on the exact same task graph—no manual syncing across tools.",
          badge: "Multi-View",
          visualKey: "pm-views-switcher",
        },
        {
          id: "pm-bento-context",
          colSpan: 1,
          title: "Specs and meetings attached to every task",
          description:
            "Open any deliverable to see the linked Motion doc, call recap, and owner comments in one place.",
          badge: "Attached Context",
          visualKey: "pm-attached-context",
        },
        {
          id: "pm-bento-blockers",
          colSpan: 1,
          title: "Explicit blockers and approvals",
          description:
            "Flag waiting-on-client or waiting-on-review states so bottlenecks surface before deadlines slip.",
          badge: "Governance",
          visualKey: "pm-blockers-approval",
        },
        {
          id: "pm-bento-handoffs",
          colSpan: 2,
          title: "Clean handoffs from deal close to delivery",
          description:
            "Kickoff notes, milestones, and client owners flow straight from CRM into your project space.",
          badge: "Zero Broken Handoffs",
          visualKey: "pm-no-broken-handoffs",
        },
      ],
    },
    bestPractices: [
      {
        id: "pm-bp-kanban",
        badgeText: "Best Practice · Execution Flow",
        title: "Keep work-in-progress visible on a calm Board",
        description:
          "Limit active columns to To Do, In Progress, Waiting Approval, and Done. When a task is blocked by a client or reviewer, mark the blocker explicitly instead of letting it sit silently in progress.",
        lightImage: "/mockups/project-tasks-events/tasks-kanbanview-light.png",
        darkImage: "/mockups/project-tasks-events/tasks-kanbanview-dark.png",
        alt: "Kanban board view showing task stages",
      },
      {
        id: "pm-bp-calendar",
        badgeText: "Best Practice · Capacity Planning",
        title: "Balance weekly deliverables on the Calendar",
        description:
          "Review upcoming due dates alongside team meetings so deep-work blocks are protected and Friday cutovers are never overloaded.",
        lightImage: "/mockups/project-tasks-events/tasks-calendarview-light.png",
        darkImage: "/mockups/project-tasks-events/tasks-calendarview-dark.png",
        alt: "Calendar view for project milestones",
      },
      {
        id: "pm-bp-activity",
        badgeText: "Best Practice · Async Alignment",
        title: "Replace daily standups with a live Activity stream",
        description:
          "Track completed tasks, spec updates, and approval sign-offs asynchronously so managers get clarity without interrupting builders.",
        lightImage: "/mockups/project-tasks-events/tasks-activity-light.png",
        darkImage: "/mockups/project-tasks-events/tasks-activity-dark.png",
        alt: "Project activity feed",
      },
    ],
    extraSections: [
      {
        variant: "tabbed-stage",
        title: "Inspect every project from the angle you need",
        description:
          "Switch seamlessly between Calendar, Board, List, and Timeline views on the same live project.",
        linkLabel: "Explore Project Management",
        linkHref: "/features/task-management",
        tabs: [
          {
            id: "pm-tab-board",
            label: "Board",
            visualKey: "pm-view-board",
            footerTitle: "Track stages at a glance",
            footerDescription:
              "Spot bottlenecks in Waiting Approval and keep active sprint work moving cleanly.",
          },
          {
            id: "pm-tab-calendar",
            label: "Calendar",
            visualKey: "pm-view-calendar",
            footerTitle: "Protect deep-work capacity",
            footerDescription:
              "Lay out deliverables by due date alongside client walkthroughs and launches.",
          },
          {
            id: "pm-tab-list",
            label: "List",
            visualKey: "pm-view-list",
            footerTitle: "Filter by owner, priority, or blocker",
            footerDescription:
              "Scan high-priority deliverables with linked specs and finance milestones.",
          },
          {
            id: "pm-tab-timeline",
            label: "Timeline",
            visualKey: "pm-view-timeline",
            footerTitle: "Sequence multi-week milestones",
            footerDescription:
              "Coordinate discovery, core build, and client handoff without status decks.",
          },
        ],
      },
      {
        variant: "visual-grid",
        title: "Why teams standardize delivery on KeilHQ",
        ctaLabel: "See Task Management",
        ctaHref: "/features/task-management",
        cards: [
          {
            id: "pm-vg-meetings",
            title: "Fewer status meetings",
            description:
              "Live progress, blockers, and linked docs answer every status question before a call is booked.",
            visualKey: "pm-fewer-meetings",
          },
          {
            id: "pm-vg-boundaries",
            title: "Clear guest & team boundaries",
            description:
              "Invite clients into specific project spaces without exposing internal books or unrelated teams.",
            visualKey: "pm-clear-boundaries",
          },
          {
            id: "pm-vg-tasks",
            title: "From meeting notes to tasks in one click",
            description:
              "Turn action items from client calls into assigned deliverables with due dates and owners.",
            visualKey: "stage-meeting-tasks",
          },
        ],
      },
    ],
  },

  // ── 2. CRM ───────────────────────────────────────────────────────────────
  {
    slug: "crm",
    title: "CRM",
    shortTitle: "CRM",
    eyebrow: "USE CASE · CRM & PIPELINE",
    headline: "A flexible CRM where deals, outreach, and delivery stay connected.",
    subtitle:
      "Shape pipelines around how your team actually sells, enrich records in one click, and hand off closed deals straight into project delivery.",
    summary:
      "Relational pipelines, AI lead enrichment, tailored outreach drafts, and seamless sales-to-delivery handoffs.",
    featureHref: "/features/crm",
    heroMockup: {
      light: "/mockups/crm/crm-overview-light.png",
      dark: "/mockups/crm/crm-overview-dark.png",
      alt: "KeilHQ CRM pipeline overview",
    },
    bentoSection: {
      variant: "bento",
      title: "Pipeline clarity without rigid enterprise bloat",
      description:
        "Model accounts, contacts, and deals your way—backed by an AI sales partner that drafts outreach and flags stalled deals.",
      cards: [
        {
          id: "crm-bento-shape",
          colSpan: 2,
          title: "Shape stages and fields around your sales motion",
          description:
            "Customize deal stages, retainer attributes, and custom views without waiting on a CRM admin.",
          badge: "Flexible Schema",
          visualKey: "crm-shape-pipeline",
        },
        {
          id: "crm-bento-capture",
          colSpan: 1,
          title: "Capture leads from forms, email, and calls",
          description:
            "Inbound inquiries and discovery calls land directly in your pipeline with full context.",
          badge: "Auto-Capture",
          visualKey: "crm-capture-leads",
        },
        {
          id: "crm-bento-enrich",
          colSpan: 1,
          title: "One-click company & contact enrichment",
          description:
            "Pull company size, decision makers, and recent launches right onto the prospect record.",
          badge: "CRM Agent",
          visualKey: "crm-agent-enrich-mini",
        },
        {
          id: "crm-bento-delivery",
          colSpan: 2,
          title: "Hand off won deals straight into delivery",
          description:
            "Convert a closed-won deal into a scoped Project Space with kickoff notes, contacts, and billing milestones intact.",
          badge: "Sales → Delivery",
          visualKey: "crm-sales-to-delivery",
        },
      ],
    },
    bestPractices: [
      {
        id: "crm-bp-records",
        badgeText: "Best Practice · Single Source of Truth",
        title: "Keep every touchpoint on one relational record",
        description:
          "Link emails, meeting summaries, proposals, and open invoices directly to the company and deal record so any teammate can step in with zero ramp-up.",
        lightImage: "/mockups/crm/crm-record-overview-light.png",
        darkImage: "/mockups/crm/crm-record-overview-dark.png",
        alt: "CRM record overview with timeline",
      },
      {
        id: "crm-bp-lists",
        badgeText: "Best Practice · Pipeline Hygiene",
        title: "Review stalled deals and follow-ups weekly",
        description:
          "Use saved list views to surface deals sitting in Proposal longer than 14 days and trigger tailored follow-ups before momentum fades.",
        lightImage: "/mockups/crm/crm-lists-light.png",
        darkImage: "/mockups/crm/crm-lists-dark.png",
        alt: "CRM segmented lists view",
      },
      {
        id: "crm-bp-notes",
        badgeText: "Best Practice · Discovery Memory",
        title: "Pair client notes with every call transcript",
        description:
          "Store discovery notes and call recaps right beside the deal so your proposal and onboarding team work from the exact words the client used.",
        lightImage: "/mockups/crm/crm-client-notes-light.png",
        darkImage: "/mockups/crm/crm-client-notes-dark.png",
        alt: "CRM client notes",
      },
    ],
    extraSections: [
      {
        variant: "tabbed-stage",
        title: "An AI sales partner grounded in your live pipeline",
        description:
          "Research prospects, query stalled deals, and draft tailored outreach—always waiting for your sign-off.",
        linkLabel: "Explore CRM",
        linkHref: "/features/crm",
        tabs: [
          {
            id: "crm-tab-enrich",
            label: "Enrich",
            visualKey: "crm-agent-enrich",
            footerTitle: "Instant prospect research",
            footerDescription:
              "Enrich company records with team size, decision makers, and recent launches automatically.",
          },
          {
            id: "crm-tab-pipeline",
            label: "Pipeline Q&A",
            visualKey: "crm-agent-pipeline",
            footerTitle: "Ask questions across live deals",
            footerDescription:
              "Surface stuck proposals, last-touch timestamps, and suggested next actions in seconds.",
          },
          {
            id: "crm-tab-outreach",
            label: "Outreach",
            visualKey: "crm-agent-outreach",
            footerTitle: "Draft tailored follow-ups & agendas",
            footerDescription:
              "Generate discovery agendas and cold emails from the prospect record—sent only when you approve.",
          },
        ],
      },
      {
        variant: "visual-grid",
        title: "Governance built into every customer touchpoint",
        cards: [
          {
            id: "crm-vg-handoffs",
            title: "Zero-drop client handoffs",
            description:
              "Account managers and delivery leads share the exact same customer timeline.",
            visualKey: "crm-trust-handoffs",
          },
          {
            id: "crm-vg-approval",
            title: "Human-in-the-loop outreach",
            description:
              "External emails and record updates always wait for your explicit confirmation.",
            visualKey: "crm-trust-approval",
          },
          {
            id: "crm-vg-perms",
            title: "Scoped deal permissions",
            description:
              "Control who can view sensitive contract values and private account notes.",
            visualKey: "crm-trust-permissions",
          },
        ],
      },
    ],
  },

  // ── 3. Finance ───────────────────────────────────────────────────────────
  {
    slug: "finance",
    title: "Finance",
    shortTitle: "Finance",
    eyebrow: "USE CASE · FINANCE & BOOKS",
    headline: "Invoices, cash flow, and ledgers connected to your client work.",
    subtitle:
      "Track retainers, import bank statements, and tie every invoice directly to the project milestone and CRM deal that earned it.",
    summary:
      "Daily-ops ledgers, automated bank statement imports, retainer tracking, and strict book permissions.",
    featureHref: "/features/finance",
    heroMockup: {
      light: "/mockups/finance/finance-overview-light.png",
      dark: "/mockups/finance/finance-overview-dark.png",
      alt: "KeilHQ Finance overview dashboard",
    },
    bentoSection: {
      variant: "bento",
      title: "Financial clarity without heavy accounting jargon",
      description:
        "Built for founders and operations leads who need real-time cash flow alongside client delivery.",
      cards: [
        {
          id: "fin-bento-invoices",
          colSpan: 1,
          title: "Invoices & retainer milestones",
          description:
            "Issue clean invoices and track paid, pending, and overdue statuses at a glance.",
          badge: "Billing",
          visualKey: "fin-bento-invoices",
        },
        {
          id: "fin-bento-statements",
          colSpan: 2,
          title: "Import PDF, CSV, or scanned bank statements",
          description:
            "Drop in monthly statements and let KeilHQ parse and auto-categorize transactions in seconds.",
          badge: "Statement Import",
          visualKey: "fin-bento-statements",
        },
        {
          id: "fin-bento-pulse",
          colSpan: 1,
          title: "Monthly cash-flow pulse",
          description:
            "See income, expenses, and recurring SaaS costs in one clean ledger.",
          badge: "Cash Flow",
          visualKey: "fin-bento-pulse",
        },
        {
          id: "fin-bento-connect",
          colSpan: 2,
          title: "Tie every ledger directly to client projects",
          description:
            "Connect client books to project budgets, retainer milestones, and CRM deal timelines.",
          badge: "Connected Work",
          visualKey: "fin-bento-connect-work",
        },
      ],
    },
    bestPractices: [
      {
        id: "fin-bp-invoices",
        badgeText: "Best Practice · Receivables",
        title: "Link invoices to delivery milestones",
        description:
          "When billing milestones live beside project tasks, overdue invoices surface immediately for both founders and account leads—keeping collections proactive.",
        lightImage: "/mockups/finance/finance-invoices-light.png",
        darkImage: "/mockups/finance/finance-invoice-dark.png",
        alt: "KeilHQ Finance invoices view",
      },
      {
        id: "fin-bp-banking",
        badgeText: "Best Practice · Reconciliation",
        title: "Reconcile bank feeds and statements weekly",
        description:
          "Import CSV or PDF statements into separate Rupee or Dollar books so runway and burn stay accurate without waiting for end-of-quarter spreadsheets.",
        lightImage: "/mockups/finance/finance-banking-light.png",
        darkImage: "/mockups/finance/finance-banking-dark.png",
        alt: "KeilHQ Finance banking and statements",
      },
      {
        id: "fin-bp-reports",
        badgeText: "Best Practice · Margin Visibility",
        title: "Review project profitability and cash-flow reports",
        description:
          "Compare retainer revenue against contractor and software costs per client book to spot margin compression early.",
        lightImage: "/mockups/finance/finance-reports-light.png",
        darkImage: "/mockups/finance/finance-reports-dark.png",
        alt: "KeilHQ Finance reports",
      },
    ],
    extraSections: [
      {
        variant: "segmented",
        headline: "Every financial workflow,",
        headlineAccent: "calm and auditable",
        tabs: [
          {
            id: "fin-seg-invoices",
            label: "Invoices & Retainers",
            title: "Bill milestones without chasing spreadsheets",
            description:
              "Track recurring retainers, one-off deliverables, and overdue alerts right alongside your CRM and project spaces.",
            visualKey: "fin-invoices-retainers",
          },
          {
            id: "fin-seg-import",
            label: "Bank Import",
            title: "Parse statements in seconds",
            description:
              "Upload PDFs, scanned images, CSVs, or Excel files and review auto-categorized entries before posting.",
            visualKey: "fin-bank-import",
          },
          {
            id: "fin-seg-cashflow",
            label: "Cash Flow",
            title: "Know your net position every day",
            description:
              "Monitor inflows, outflows, and category trends across clean multi-currency books.",
            visualKey: "fin-cash-flow",
          },
        ],
      },
      {
        variant: "visual-grid",
        title: "Private by default, connected where it counts",
        cards: [
          {
            id: "fin-vg-privacy",
            title: "Strict book-level permissions",
            description:
              "Keep ledgers restricted to founders and finance while hiding sensitive numbers from general project members.",
            visualKey: "fin-trust-privacy",
          },
          {
            id: "fin-vg-collections",
            title: "Clear collection signals",
            description:
              "Surface overdue invoice badges on the linked CRM deal and project space without exposing full books.",
            visualKey: "fin-trust-collections",
          },
          {
            id: "fin-vg-ops",
            title: "Built for daily operations",
            description:
              "Clean Rupee & Dollar books designed for speed rather than complex accounting menus.",
            visualKey: "fin-trust-ops",
          },
        ],
      },
    ],
  },

  // ── 4. Knowledge Base ────────────────────────────────────────────────────
  {
    slug: "knowledge-base",
    title: "Knowledge Base",
    shortTitle: "Knowledge",
    eyebrow: "USE CASE · KNOWLEDGE BASE (MOTION)",
    headline: "Docs, files, forms, and meeting memory—organized in one place.",
    subtitle:
      "Stop hunting across Google Drive, Notion, and Slack for the latest spec. Motion keeps living docs, linked cloud files, and meeting transcripts together.",
    summary:
      "Structured Motion pages and folders, live Google Drive & M365 links, Notion two-way sync, and searchable meeting memory.",
    featureHref: "/features/docs-notes",
    heroMockup: {
      light: "/mockups/motion/motion-page-light.png",
      dark: "/mockups/motion/motion-page-dark.png",
      alt: "KeilHQ Motion Knowledge Base page",
    },
    bentoSection: {
      variant: "bento",
      title: "A living knowledge hub that stays connected to execution",
      description:
        "Write specs, collect intake forms, link Drive/OneDrive files, and turn meeting recordings into permanent team memory.",
      cards: [
        {
          id: "kb-bento-pages",
          colSpan: 2,
          title: "Structured Pages & Folders for every team",
          description:
            "Organize handbooks, PRDs, and client playbooks in clean hierarchies with instant search.",
          badge: "Motion Docs",
          visualKey: "motion-pages-folders",
        },
        {
          id: "kb-bento-files",
          colSpan: 1,
          title: "Files without duplicate uploads",
          description:
            "Attach PDFs, decks, and cloud links directly inside project folders.",
          badge: "File Hub",
          visualKey: "motion-files",
        },
        {
          id: "kb-bento-forms",
          colSpan: 1,
          title: "Intake Forms into structured docs",
          description:
            "Collect client briefs or bug reports and route submissions straight into folders and tasks.",
          badge: "Forms",
          visualKey: "motion-forms",
        },
        {
          id: "kb-bento-meetings",
          colSpan: 2,
          title: "Meeting Recorder & searchable transcript memory",
          description:
            "Every recorded call produces a clean summary, action items, and searchable transcript saved right in Motion.",
          badge: "Meeting Memory",
          visualKey: "motion-meeting-recorder",
        },
      ],
    },
    bestPractices: [
      {
        id: "kb-bp-folders",
        badgeText: "Best Practice · Information Architecture",
        title: "Mirror your org structure with shared Folders",
        description:
          "Group SOPs, onboarding playbooks, and project specs into predictable folders so new teammates find answers on day one without asking in chat.",
        lightImage: "/mockups/motion/motion-folder-light.png",
        darkImage: "/mockups/motion/motion-folder-dark.png",
        alt: "Motion folders hierarchy",
      },
      {
        id: "kb-bp-aichat",
        badgeText: "Best Practice · Grounded Answers",
        title: "Query your docs and meeting history with AI",
        description:
          "Ask questions across specs, handbooks, and past call transcripts to pull cited answers instead of skimming ten documents.",
        lightImage: "/mockups/motion/motion-AIchat-light.png",
        darkImage: "/mockups/motion/motion-AIchat-dark.png",
        alt: "Motion AI chat grounded in docs",
      },
      {
        id: "kb-bp-share",
        badgeText: "Best Practice · External Collaboration",
        title: "Share clean read-only or edit links with clients",
        description:
          "Publish project specs or kickoff recaps externally with explicit access controls—without duplicating files into email attachments.",
        lightImage: "/mockups/motion/motion-share-light.png",
        darkImage: "/mockups/motion/motion-share-dark.png",
        alt: "Motion document sharing permissions",
      },
    ],
    extraSections: [
      {
        variant: "tabbed-stage",
        title: "Keep your existing cloud tools—connected in place",
        description:
          "Link Google Drive, Microsoft 365, and Notion directly inside Motion without migrating away from what works.",
        linkLabel: "Explore Motion Docs",
        linkHref: "/features/docs-notes",
        tabs: [
          {
            id: "kb-tab-gdrive",
            label: "Google Drive",
            visualKey: "motion-connect-gdrive",
            footerTitle: "Link Drive files with zero copies",
            footerDescription:
              "Connect specific Slides, Docs, or entire Drive folders right inside your project space.",
          },
          {
            id: "kb-tab-m365",
            label: "Microsoft 365",
            visualKey: "motion-connect-m365",
            footerTitle: "Edit Word, Excel & PowerPoint seamlessly",
            footerDescription:
              "Open Office files in desktop apps or OneDrive online while keeping them organized in Motion.",
          },
          {
            id: "kb-tab-notion",
            label: "Notion Sync",
            visualKey: "motion-connect-notion",
            footerTitle: "Import or two-way sync Notion wikis",
            footerDescription:
              "Bring existing Notion hierarchies into Motion cleanly or keep them synced both ways.",
          },
        ],
      },
      {
        variant: "visual-grid",
        title: "Knowledge that stays trustworthy over time",
        cards: [
          {
            id: "kb-vg-find",
            title: "Find anything in seconds",
            description:
              "Unified search across Motion pages, linked Drive files, and meeting transcripts.",
            visualKey: "motion-trust-find",
          },
          {
            id: "kb-vg-access",
            title: "Granular folder & doc access",
            description:
              "Keep internal playbooks private while sharing client-facing specs externally.",
            visualKey: "motion-trust-access",
          },
          {
            id: "kb-vg-meetings",
            title: "Never lose a meeting decision",
            description:
              "Summaries and action items stay linked to the project and attendees automatically.",
            visualKey: "motion-trust-meetings",
          },
        ],
      },
    ],
  },

  // ── 5. Conversations + Collaboration ─────────────────────────────────────
  {
    slug: "conversations-collaboration",
    title: "Conversations + Collaboration",
    shortTitle: "Collaboration",
    eyebrow: "USE CASE · CONVERSATIONS & COLLABORATION",
    headline: "Team chat, smart alerts, and unified inbox in one calm space.",
    subtitle:
      "Keep discussions tied to the tasks, docs, and deals they're about—without noisy channels or missed client replies.",
    summary:
      "Channels, DMs, contextual threads, waiting-on-reply tracking, and a unified email + notification inbox.",
    featureHref: "/features/team-chat",
    heroMockup: {
      light: "/mockups/messages/message-light.png",
      dark: "/mockups/messages/message-dark.png",
      alt: "KeilHQ team chat and conversations",
    },
    bentoSection: {
      variant: "bento",
      title: "Designed for high-signal communication, not notification fatigue",
      description:
        "Every message, thread, and alert lives alongside the actual work so context never gets buried.",
      cards: [
        {
          id: "chat-bento-channels",
          colSpan: 2,
          title: "Focused channels & direct messages",
          description:
            "Organize team conversations by project, client, or topic without sprawling channel noise.",
          badge: "Team Chat",
          visualKey: "chat-channels-dms",
        },
        {
          id: "chat-bento-alerts",
          colSpan: 1,
          title: "Smart, actionable alerts",
          description:
            "Approvals, mentions, and overdue milestones arrive with one-click context.",
          badge: "Calm Inbox",
          visualKey: "chat-smart-alerts",
        },
        {
          id: "chat-bento-context",
          colSpan: 1,
          title: "Talk in context of tasks & docs",
          description:
            "Reference tasks, Motion pages, and CRM deals directly inside threads.",
          badge: "Linked Context",
          visualKey: "chat-talk-in-context",
        },
        {
          id: "chat-bento-waiting",
          colSpan: 2,
          title: "Track waiting replies so nothing slips",
          description:
            "Surface external emails and client threads awaiting a response in one dedicated view.",
          badge: "Follow-Up Radar",
          visualKey: "chat-waiting-replies",
        },
      ],
    },
    bestPractices: [
      {
        id: "chat-bp-threads",
        badgeText: "Best Practice · Calm Channels",
        title: "Keep sidebar channels scoped to active initiatives",
        description:
          "Archive completed project channels and pin active client threads so your team always knows where a decision belongs.",
        lightImage: "/mockups/messages/message-sidebar-light.png",
        darkImage: "/mockups/messages/message-sidebar-dark.png",
        alt: "Team chat sidebar and channels",
      },
      {
        id: "chat-bp-dialogs",
        badgeText: "Best Practice · Fast Decisions",
        title: "Resolve questions inline without switching apps",
        description:
          "Open quick reply dialogs and approval cards right from your inbox instead of bouncing between Slack, Gmail, and your project tracker.",
        lightImage: "/mockups/messages/message-dialog-light.png",
        darkImage: "/mockups/messages/message-dialog-dark.png",
        alt: "Inline message reply dialog",
      },
      {
        id: "chat-bp-meetings",
        badgeText: "Best Practice · Live Collaboration",
        title: "Turn live calls into shared summaries",
        description:
          "Capture transcripts and action items during client or team calls so people who couldn't attend stay aligned asynchronously.",
        lightImage: "/mockups/meeting/meetings-summary-light.png",
        darkImage: "/mockups/meeting/meetings-summary-dark.png",
        alt: "Meeting summary and action items",
      },
    ],
    extraSections: [
      {
        variant: "segmented",
        headline: "Every conversation,",
        headlineAccent: "connected to the work",
        tabs: [
          {
            id: "chat-seg-threads",
            label: "Threads & Files",
            title: "Discuss deliverables right beside the files",
            description:
              "Share specs, screenshots, and approvals in focused threads without losing them in a scrollback.",
            visualKey: "chat-threads-files",
          },
          {
            id: "chat-seg-triage",
            label: "One-Click Triage",
            title: "Clear your inbox in minutes",
            description:
              "Mark threads read, convert a message into a task, or approve an AI draft without leaving the view.",
            visualKey: "chat-one-click-read",
          },
          {
            id: "chat-seg-external",
            label: "External Replies",
            title: "Review client replies before sending",
            description:
              "Draft responses grounded in your project docs and approve every external message with confidence.",
            visualKey: "stage-external-reply",
          },
        ],
      },
      {
        variant: "visual-grid",
        title: "Built for calm, high-trust team collaboration",
        cards: [
          {
            id: "chat-vg-signal",
            title: "Signal over noise",
            description:
              "Prioritize approvals and client replies over low-value chatter.",
            visualKey: "chat-trust-signal",
          },
          {
            id: "chat-vg-tied",
            title: "Tied to tasks, docs & deals",
            description:
              "Jump from any conversation straight to the underlying project or CRM record.",
            visualKey: "chat-trust-tied",
          },
          {
            id: "chat-vg-private",
            title: "Private DMs & scoped channels",
            description:
              "Respect team and guest boundaries across every conversation.",
            visualKey: "chat-trust-private",
          },
        ],
      },
    ],
  },

  // ── 6. Intelligence ──────────────────────────────────────────────────────
  {
    slug: "intelligence",
    title: "Intelligence",
    shortTitle: "Intelligence",
    eyebrow: "USE CASE · AI & INTELLIGENCE",
    headline: "An autonomous AI layer grounded in your live workspace.",
    subtitle:
      "Ask questions across projects, docs, CRM, and meetings—and let specialized agents propose tasks, deal updates, and replies with human-in-the-loop approval.",
    summary:
      "Workspace-aware AI chat, meeting-to-task extraction, CRM/Finance sync, and approval-gated actions.",
    featureHref: "/features/ai-intelligence",
    heroMockup: {
      light: "/mockups/dashboard/ai-chat-light.png",
      dark: "/mockups/dashboard/ai-chat-dark.png",
      alt: "KeilHQ AI Intelligence workspace",
    },
    bentoSection: {
      variant: "bento",
      title: "AI that works across your real data—never in a silo",
      description:
        "Because KeilHQ connects your tasks, docs, CRM, meetings, and books, AI answers and actions carry full context.",
      cards: [
        {
          id: "ai-bento-meetings",
          colSpan: 2,
          title: "Turn client calls into assigned tasks automatically",
          description:
            "Extract commitments from meeting transcripts, assign owners, and link specs—ready for one-click approval.",
          badge: "Meeting → Tasks",
          visualKey: "stage-meeting-tasks",
        },
        {
          id: "ai-bento-crm",
          colSpan: 1,
          title: "Research & enrich CRM leads in one click",
          description:
            "Pull company context, decision makers, and outreach drafts directly inside your pipeline.",
          badge: "CRM Agent",
          visualKey: "crm-agent-enrich-mini",
        },
        {
          id: "ai-bento-deal-sync",
          colSpan: 1,
          title: "Keep CRM deals & Finance in sync",
          description:
            "Surface overdue retainers and attach call briefs to the deal timeline automatically.",
          badge: "Cross-Workspace",
          visualKey: "stage-deal-update",
        },
        {
          id: "ai-bento-mcp",
          colSpan: 2,
          title: "Connect external tools & coding agents via MCP",
          description:
            "Plug into Google, Microsoft, Notion, GitHub, and personal agent API tokens with full admin governance.",
          badge: "MCP & Connectors",
          visualKey: "int-keil-mcp",
        },
      ],
    },
    bestPractices: [
      {
        id: "ai-bp-grounded",
        badgeText: "Best Practice · Grounded Context",
        title: "Ask across your live workspace, not generic prompts",
        description:
          "Use AI Chat inside KeilHQ to synthesize project blockers, recent client calls, and open docs with direct citations back to the source.",
        lightImage: "/mockups/dashboard/ai-chat-light.png",
        darkImage: "/mockups/dashboard/ai-chat-dark.png",
        alt: "Grounded AI chat in KeilHQ",
      },
      {
        id: "ai-bp-websearch",
        badgeText: "Best Practice · Live Research",
        title: "Combine internal context with live web research",
        description:
          "Run prospect research, competitive checks, and market lookups right inside your workspace without tab-hopping.",
        lightImage: "/mockups/dashboard/ai-websearch-light.png",
        darkImage: "/mockups/dashboard/ai-websearch-dark.png",
        alt: "AI web search inside KeilHQ",
      },
      {
        id: "ai-bp-actions",
        badgeText: "Best Practice · Human-in-the-Loop",
        title: "Keep every external action behind an approval gate",
        description:
          "Let agents prepare task lists, CRM updates, and email drafts while your team retains explicit one-click sign-off before anything ships.",
        lightImage: "/mockups/meeting/meetings-action-light.png",
        darkImage: "/mockups/meeting/meetings-action-dark.png",
        alt: "Meeting action items awaiting approval",
      },
    ],
    extraSections: [
      {
        variant: "tabbed-stage",
        title: "Human-in-the-loop approvals for every agent action",
        description:
          "Agents do the heavy lifting—extracting tasks, updating deals, and drafting replies—while you stay in control.",
        linkLabel: "Explore AI Intelligence",
        linkHref: "/features/ai-intelligence",
        tabs: [
          {
            id: "ai-tab-tasks",
            label: "Meeting Tasks",
            visualKey: "stage-meeting-tasks",
            footerTitle: "From transcript to assigned tasks",
            footerDescription:
              "Review extracted owners, priorities, and due dates before creating tasks in one click.",
          },
          {
            id: "ai-tab-deal",
            label: "Deal & Finance Sync",
            visualKey: "stage-deal-update",
            footerTitle: "Coordinate CRM and Finance updates",
            footerDescription:
              "Flag overdue retainers and attach call briefs to deal timelines with explicit confirmation.",
          },
          {
            id: "ai-tab-reply",
            label: "External Replies",
            visualKey: "stage-external-reply",
            footerTitle: "Approve client messages before sending",
            footerDescription:
              "Verify attachments and tone on every outbound email draft.",
          },
        ],
      },
      {
        variant: "visual-grid",
        title: "Enterprise-grade AI governance by default",
        cards: [
          {
            id: "ai-vg-account",
            title: "Per-user account boundaries",
            description:
              "Agents only access the workspaces and connected accounts you authorize.",
            visualKey: "int-trust-account",
          },
          {
            id: "ai-vg-admin",
            title: "Admin connector policies",
            description:
              "Manage org-wide MCP connectors and revocable API tokens from one place.",
            visualKey: "int-trust-admin",
          },
          {
            id: "ai-vg-approval",
            title: "Explicit sign-off on writes",
            description:
              "Read-only research is instant; external writes and sends always ask first.",
            visualKey: "int-trust-approval",
          },
        ],
      },
    ],
  },
];

export function getUseCaseBySlug(slug: string): UseCaseData | undefined {
  return USE_CASES.find((uc) => uc.slug === slug);
}

