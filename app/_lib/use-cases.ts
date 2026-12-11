import type { BentoGridOptions } from "@/_components/landing/feature-sections/feature-bento-grid";
import type { FlutedPreset } from "@/_components/landing/feature-sections/fluted-gradient";
import type { ShowcaseGridData } from "@/_components/landing/feature-sections/feature-showcase-grid";
import type {
  BentoShowcaseData,
  SegmentedShowcaseData,
  VisualGridData,
} from "@/_components/landing/feature-sections/types";

/**
 * Use case library. Each page tells one story using the shared feature-section
 * components: "Sound familiar?" (visual grid), "How it works" (segmented),
 * "What you get" (bento), and "Good to know" (visual grid).
 *
 * Content follows what the product does today: no sprints or estimates, no
 * client portal, no automatic Closed Won handoff, MCP covers tasks only.
 */

export interface UseCaseData {
  slug: string;
  /** Card and page title. Outcome-led, plain words. */
  title: string;
  /** Short label for filters. */
  shortTitle: string;
  /** Hero headline. */
  headline: string;
  subtitle: string;
  /** One line shown on cards. */
  summary: string;
  /** Who this is for. */
  audience: string;
  /** Feature page behind this use case. */
  feature: { label: string; href: string };
  heroMockup: { light: string; dark: string; alt: string };
  heroBg?: string;
  /** CSS fluted gradient behind the hero image. Used instead of heroBg. */
  heroGradient?: FlutedPreset;
  /** Optional 3-card row shown right below the hero image. */
  highlights?: ShowcaseGridData;
  /** Optional 6-card (two connected rows) grid shown further down the page. */
  showcase?: ShowcaseGridData;
  /** Optional section that names the problem. Leave out to skip it. */
  problems?: VisualGridData;
  howItWorks: SegmentedShowcaseData;
  outcomes: BentoShowcaseData;
  /** Optional. When set, the outcomes are also shown as a FeatureBentoGrid with these options. */
  outcomesGrid?: BentoGridOptions;
  /** Optional closing section. Leave out to skip it. */
  goodToKnow?: VisualGridData;
}

// ── Small builders: turn compact rows into the shared section shapes ────────

// The card id doubles as the visual key. The matching faux UI lives in
// `feature-sections/use-case-visual-data.ts` under the same id.
type GridRow = [title: string, description: string];
type StepRow = [label: string, title: string, description: string];
type OutcomeRow = [title: string, description: string, badge: string, colSpan: 1 | 2];

const grid = (id: string, title: string, rows: GridRow[]): VisualGridData => ({
  variant: "visual-grid",
  title,
  cards: rows.map(([t, d], i) => ({
    id: `${id}-${i + 1}`,
    title: t,
    description: d,
    visualKey: `${id}-${i + 1}`,
  })),
});

const steps = (
  id: string,
  rows: StepRow[],
  extra: { visualHeight?: number; inlineAccent?: boolean } = {}
): SegmentedShowcaseData => ({
  variant: "segmented",
  headline: "How it works",
  headlineAccent: "in four steps",
  ...extra,
  tabs: rows.map(([label, title, description], i) => ({
    id: `${id}-${i + 1}`,
    label,
    title,
    description,
    visualKey: `${id}-${i + 1}`,
  })),
});

const outcomes = (
  id: string,
  description: string,
  rows: OutcomeRow[]
): BentoShowcaseData => ({
  variant: "bento",
  title: "What you get",
  description,
  cards: rows.map(([title, d, badge, colSpan], i) => ({
    id: `${id}-${i + 1}`,
    colSpan,
    title,
    description: d,
    badge,
    visualKey: `${id}-${i + 1}`,
  })),
});

const T = "/mockups/project-tasks-events";
const C = "/mockups/crm";
const M = "/mockups/motion";
const MT = "/mockups/meeting";
const F = "/mockups/finance";
const D = "/mockups/dashboard";

// Order follows the use case library (1 to 15).
export const USE_CASES: UseCaseData[] = [
  // ── 1. Run projects and track delivery ───────────────────────────────────
  {
    slug: "project-management",
    title: "Ship projects without chasing updates",
    shortTitle: "Projects",
    headline: "A clear view of every project",
    subtitle:
      "Give each project its own space for tasks, documents, CRM, finance and chat. Only the people you add can see it.",
    summary: "A separate space for each project, with its own tasks, documents, CRM, finance and chat.",
    audience: "Owners, admins and team leads who run more than one project, like marketing, development and sales.",
    feature: { label: "Project Management", href: "/features/task-management" },
    heroMockup: {
      light: "/use-cases-mockups/projec.png",
      dark: "/use-cases-mockups/projec.png",
      alt: "KeilHQ project overview",
    },
    heroBg: "/backgrounds/01-arctic-aurora.png",
    highlights: {
      title: 'Run every project from one place',
      panels: [
        { id: "pm-hl-1", title: "Separate space", description: "Manage many projects from one place. Each project keeps its own tasks, documents and chat.", visualKey: "project-stack" },
        { id: "pm-hl-2", title: "Track progress", description: "Follow the timeline to see what people and AI agents did. An AI summary tells you where things stand.", visualKey: "activity-timeline" },
        { id: "pm-hl-3", title: "Multiple views", description: "Switch between calendar, board and list, whichever suits the work.", visualKey: "project-views" },
      ],
    },
    showcase: {
      title: "Tasks, meetings and code in one project",
      panels: [
        { id: "pm-sc-1", title: "Tasks as simple or detailed as you need", description: "Start with just a title and a description. Add dates, files, assignees, repeats and categories only when the task needs them.", visualKey: "task-create" },
        { id: "pm-sc-2", title: "Events with your team and guests", description: "Create an event, add your team and schedule a Google Meet. You can invite people from outside KeilHQ from the same place.", visualKey: "event-create" },
        { id: "pm-sc-3", title: "Let others book your time", description: "Share your free slots with anyone. They pick a time from your availability, so there is no back and forth.", visualKey: "booking-page" },
        { id: "pm-sc-4", title: "Your work logs itself", description: "Add the KeilHQ MCP to your AI IDE and keep working as usual. Tasks are created, activity is logged and status is updated for you.", visualKey: "mcp-activity" },
        { id: "pm-sc-5", title: "Synced with Google Calendar", description: "What you add here shows up in Google Calendar, and changes there show up here. You do not miss a task or event, even when you are away.", visualKey: "calendar-sync" },
        { id: "pm-sc-6", title: "GitHub inside the project feed", description: "Connect your repo to the project. Pull requests, issues and commits appear in the feed, so no more switching tabs or asking for updates.", visualKey: "github-feed" },
      ],
    },
    howItWorks: steps("pm-step", [
      ["Create", "Set up a project for each piece of work", "An owner or admin creates it, for example Marketing, Development or Sales, and adds the people who will work on it."],
      ["Plan", "Let AI plan the project with you", "Tell the AI what the project is about. It creates the tasks, assigns them to your team, and writes the documents. You check the plan and change what you want."],
      ["Work", "Do the work with everything at hand", "Everything about a task is in one place, so you always have the information you need. Update a status in one click, or ask the AI for anything."],
      ["Follow", "See how it is going", "Use the board, the timeline or the activity feed. Ask the AI for a summary of what is happening."],
    ], { inlineAccent: true }),
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("pm-out", "A clear view of each project, with work kept apart.", [
      ["Know where every project stands", "Open the timeline and read the AI summary. See what is done, what is next and what is stuck, without asking anyone.", "Clarity", 1],
      ["Stop chasing updates", "People, AI agents, your IDE and GitHub all write to the same project feed. Nobody has to send a status message.", "Visibility", 1],
      ["Keep each project private", "Only the people you add can see a project’s tasks, documents, CRM, finance and chat.", "Privacy", 1],
      ["Go from a brief to a plan", "Tell the AI about the project. It creates the tasks, assigns them and writes the documents. You review and change what you want.", "Planning", 1],
    ]),
  },

  // ── 2. Team progress and workload ────────────────────────────────────────
  {
    slug: "team-progress-workload",
    title: "Know where the team stands without another meeting",
    shortTitle: "Team progress",
    headline: "See progress and blockers without the status meeting.",
    subtitle:
      "Read the state of the team from real tasks, dates, and pull requests, then send a weekly summary that takes minutes to write.",
    summary: "Saved views, GitHub-driven status, and a weekly summary drafted from real work.",
    audience: "Team leads, engineering and project managers, and founders.",
    feature: { label: "Project Management", href: "/features/task-management" },
    heroMockup: {
      light: `${T}/tasks-listview-light.png`,
      dark: `${T}/tasks-listview-dark.png`,
      alt: "KeilHQ task list view",
    },
    problems: grid("tp-problem", "Sound familiar?", [
      ["\u201CI spend Wednesday building a status update.\u201D", "Ask the assistant to draft it from real task activity."],
      ["\u201CNobody knows who is overloaded.\u201D", "Check counts and due dates per person in a saved view."],
      ["\u201CWe hold a meeting to learn what we already know.\u201D", "Let blocked and overdue views answer it first."],
    ]),
    howItWorks: steps("tp-step", [
      ["Agree", "Agree what done means", "Make stages, due dates, and done mean the same thing in every space."],
      ["Save views", "Save a few views for the team", "Create Due this week, Overdue, Blocked, and No owner or date, then pin them."],
      ["Automate", "Let the work update itself", "Connect GitHub so a merged pull request completes its task, and record planning calls to capture decisions."],
      ["Summarize", "Send one weekly summary", "Ask the assistant to draft what finished and what is blocked, edit it, and share it. A scheduled report is not built, so use a recurring task as the weekly prompt."],
    ]),
    outcomes: outcomes("tp-out", "A reviewed summary replaces hours of collecting updates.", [
      ["Status in minutes", "A reviewed draft replaces hours of collecting updates by message.", "Time saved", 2],
      ["Problems seen early", "Blocked and overdue views show stuck work before a date slips.", "Early signal", 1],
      ["Fewer sync meetings", "Cut the status meeting in half, then drop it once the summary covers it.", "Fewer meetings", 1],
      ["Works in place of", "Status spreadsheets, weekly update emails, and manual progress reports.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("tp-know", "Good to know", [
        ["No velocity or heatmaps", "Story points, velocity, and capacity heatmaps are not available. Use counts, dates, and a work-in-progress rule."],
        ["Cycle time needs an export", "Export your data and work it out in a spreadsheet."],
        ["Only as good as the tasks", "Keep owners and due dates current, and have a lead read each summary before it goes out."],
      ]),
      ctaLabel: "Explore Project Management",
      ctaHref: "/features/task-management",
    },
  },

  // ── 3. Client management and collaboration ───────────────────────────────
  {
    slug: "client-management",
    title: "Keep every client happy and in the loop",
    shortTitle: "Clients",
    headline: "One home for every client: the record, the work, and the updates.",
    subtitle:
      "Give each client a record and a matching space, then share the pages they need with a simple link.",
    summary: "A record and a space for every client, with weekly updates drafted from done work.",
    audience: "Agencies, consultancies, freelancers, and B2B service teams with five or more clients.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: "/use-cases-mockups/crm.png",
      dark: "/use-cases-mockups/crm.png",
      alt: "KeilHQ client record",
    },
    heroBg: "/backgrounds/05-crimson-pulse.png",
    highlights: {
      title: "Run every client from one place",
      gradient: "crimson",
      panels: [
        { id: "cm-hl-1", title: "Give each job its own database", description: "Use a database for clients, support tickets or anything else. Each one stays separate and attached to its project.", visualKey: "crm-databases" },
        { id: "cm-hl-2", title: "Never miss a client conversation", description: "Log every call, email and note on the client record, so anyone on the team can find it.", visualKey: "record-activity" },
        { id: "cm-hl-3", title: "Be ready before every call", description: "Before a call, the AI reads the logs, emails and meeting transcripts on the record and prepares you.", visualKey: "call-prep" },
      ],
    },
    howItWorks: steps("cm-step", [
      ["Set up", "Set up a database for your clients", "Create a database and attach it to a project. Add the fields you track, such as contract dates, monthly value, owner and health."],
      ["Capture", "Bring your leads in", "Import a CSV file, or add an integration to bring leads in automatically."],
      ["Log", "Log everything on the record", "Keep activity, documents and tasks on each record, so anyone on the team can see the full story."],
      ["AI", "Use AI to find leads and prepare for calls", "AI finds the leads that matter, prepares you before each call, and fills in more details about your leads."],
    ], { inlineAccent: true }),
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("cm-out", "Requests, history, and updates stop depending on one person's memory.", [
      ["Send client updates in minutes", "AI drafts the weekly update from finished tasks. Share it as a view-only page and see who opened it.", "Updates", 1],
      ["Never miss a renewal", "Track renewal dates and account health in one saved view.", "Renewals", 1],
      ["Share a page, not your workspace", "Send clients a view-only link with an expiry date. Revoke it at any time.", "Sharing", 1],
      ["Hand over a client in one page", "A new account manager opens one record and sees every call, email, note and document.", "Handover", 1],
    ]),
  },

  // ── 4. Client onboarding with CRM Lists ──────────────────────────────────
  {
    slug: "client-onboarding",
    title: "Get new clients to kickoff faster",
    shortTitle: "Onboarding",
    headline: "A repeatable onboarding for every new client.",
    subtitle:
      "Put each new client on one board, from signed to handed to delivery, with a checklist, an intake form, and a kickoff booking link.",
    summary: "An onboarding board with stages, a form, a checklist, and a kickoff link.",
    audience: "Account managers, customer success teams, and ops leads.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: `${C}/crm-lists-light.png`,
      dark: `${C}/crm-lists-dark.png`,
      alt: "KeilHQ CRM list",
    },
    problems: grid("co-problem", "Sound familiar?", [
      ["\u201CWe closed the deal and then lost two weeks.\u201D", "Put the client on an onboarding board the day it closes."],
      ["\u201CEvery onboarding is a different set of emails.\u201D", "Send one form and one booking link."],
      ["\u201CWho is waiting on whom?\u201D", "Time-in-stage badges show which clients are waiting."],
    ]),
    howItWorks: steps("co-step", [
      ["Board", "Create an onboarding list", "Use stages such as Signed, Access collected, Kickoff booked, and Handed to delivery."],
      ["Add", "Add the client when the deal closes", "Add the record to the list and connect a client space."],
      ["Invite", "Send the form and booking link", "The client shares brand, contacts, and access, then books a kickoff."],
      ["Kickoff", "Run the kickoff and hand off", "Record the call, approve the tasks, and move the card forward."],
    ]),
    outcomes: outcomes("co-out", "The same steps for every client, so nothing depends on one person's memory.", [
      ["One clear checklist", "Every client goes through the same steps from signed to handed to delivery.", "Consistency", 2],
      ["See who is stuck", "Time-in-stage badges show which clients are waiting on you.", "Visibility", 1],
      ["A method you can reuse", "The same list works for renewals and partner onboarding.", "Reusable", 1],
      ["Works in place of", "Onboarding email threads, checklist documents, and onboarding spreadsheets.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("co-know", "Good to know", [
        ["Closed Won does not run onboarding", "Adding the client to the list and connecting a space take two clicks and a checklist."],
        ["Bookings create calendar events", "A booking does not create a CRM record, so tick the stage by hand."],
        ["Test forms on a phone", "Forms and booking pages show a desktop-only screen on phones today."],
      ]),
      ctaLabel: "Explore CRM",
      ctaHref: "/features/crm",
    },
  },

  // ── 5. Lead generation ───────────────────────────────────────────────────
  {
    slug: "lead-generation",
    title: "Turn every enquiry into a lead you can follow up",
    shortTitle: "Lead capture",
    headline: "Capture every lead in one place, and know where it came from.",
    subtitle:
      "Bring leads from forms, Meta ads, WhatsApp, and imports into one database, with the source recorded on every touch.",
    summary: "Forms and channels into one Leads database, with source tracking and AI prospecting.",
    audience: "Founders, growth leads, and SDRs.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: `${C}/crm-overview-light.png`,
      dark: `${C}/crm-overview-dark.png`,
      alt: "KeilHQ CRM overview",
    },
    problems: grid("lg-problem", "Sound familiar?", [
      ["\u201CLeads from our ads sit in Meta for days.\u201D", "Connect Meta lead ads and WhatsApp so leads land in one table."],
      ["\u201CI don't know which campaign worked.\u201D", "Every touch keeps its source and campaign."],
      ["\u201CProspecting eats my week.\u201D", "Ask the CRM agent for companies that match your ideal customer."],
    ]),
    howItWorks: steps("lg-step", [
      ["Database", "Create a Leads database", "Include Source, Owner, Status, and Next step date."],
      ["Connect", "Build your form and connect channels", "Embed a form on your site, then connect Meta lead ads, WhatsApp, or Tally."],
      ["Merge", "Let leads land and merge", "Exact duplicates merge on their own, and likely ones wait for your review."],
      ["Prospect", "Prospect with AI", "Describe your ideal customer, ask the CRM agent for matching companies, and approve what it adds."],
    ]),
    outcomes: outcomes("lg-out", "Every lead has a source, an owner, and a next step.", [
      ["No lead left sitting", "Every lead gets an owner and a next step the moment it arrives.", "Speed", 2],
      ["Channels you can compare", "Group by source and campaign, then compare with the deals you won.", "Attribution", 1],
      ["Less time hunting", "AI finds starting points, and you approve every batch.", "AI prospecting", 1],
      ["Works in place of", "Lead spreadsheets, copy and paste from ad platforms, and a separate form tool.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("lg-know", "Good to know", [
        ["No sequences or dialer", "A person sends every message, so heavy outbound teams will want a sequencing tool alongside."],
        ["No routing or campaign dashboard", "Assign leads by hand or with a saved view, and group by source to compare campaigns."],
        ["Test links on a phone", "Form links and booking pages show a desktop-only screen on phones."],
      ]),
      ctaLabel: "Explore CRM",
      ctaHref: "/features/crm",
    },
  },

  // ── 6. Lead management and pipeline ──────────────────────────────────────
  {
    slug: "crm",
    title: "Never lose track of a deal",
    shortTitle: "Pipeline",
    headline: "A pipeline your team will actually keep up to date.",
    subtitle:
      "Move leads through stages you define, log every touch, and see which deals have stalled.",
    summary: "A simple pipeline with notes, next steps, call briefs, and a stalled-deal view.",
    audience: "Founder-led sales and small sales teams of up to about ten people.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: `${C}/crm-overview-light.png`,
      dark: `${C}/crm-overview-dark.png`,
      alt: "KeilHQ CRM pipeline",
    },
    problems: grid("crm-problem", "Sound familiar?", [
      ["\u201CWhich deals are stuck?\u201D", "Open the Stalled view and read the time-in-stage badges."],
      ["\u201CWhat did we last say to this prospect?\u201D", "Keep notes, calls, and emails on the record."],
      ["\u201COur CRM is too heavy to update.\u201D", "Shape the stages and fields to match how you sell."],
    ]),
    howItWorks: steps("crm-step", [
      ["Shape", "Shape your pipeline", "Create Leads, Companies, and Deals, and edit the stages to match how you sell."],
      ["Log", "Log every touch", "Add notes and calls, send email from the record with an AI draft, and set a dated next step."],
      ["Prepare", "Prepare for and record calls", "Ask the assistant for a call brief, then record the call and approve the CRM updates it proposes."],
      ["Review", "Review stalled deals weekly", "Open the Stalled view, check time-in-stage badges, and add up value by stage."],
    ]),
    outcomes: outcomes("crm-out", "A pipeline small teams will keep current, because it stays light.", [
      ["Clear next steps", "Every deal has an owner and a dated next step.", "Focus", 2],
      ["History that stays", "When a rep leaves, the account history does not leave with them.", "Continuity", 1],
      ["A pipeline you can read", "Value by stage and a stalled-deal view are a few clicks away.", "Visibility", 1],
      ["Works in place of", "A spreadsheet pipeline and a heavy CRM that nobody updates.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("crm-know", "Good to know", [
        ["No forecasting or scoring", "Add up value by stage, and weight it by your own win rate in a sheet."],
        ["No sync to other CRMs", "Import open deals from a CSV, and leave old history read-only."],
        ["Built for small teams", "Teams of more than about ten sellers will want a deeper tool."],
      ]),
      ctaLabel: "Explore CRM",
      ctaHref: "/features/crm",
    },
  },

  // ── 7. Lead enrichment and research ──────────────────────────────────────
  {
    slug: "lead-enrichment",
    title: "Know who you are talking to before you reach out",
    shortTitle: "Research",
    headline: "Research any lead from its record in a few clicks.",
    subtitle:
      "Ask the AI to research a company on the web, fill in the blanks, and draft a first message based on what it found.",
    summary: "Web research with sources, filled fields, and first-message drafts you edit.",
    audience: "SDRs, founders who sell for themselves, and RevOps.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: `${D}/ai-websearch-light.png`,
      dark: `${D}/ai-websearch-dark.png`,
      alt: "KeilHQ AI research",
    },
    problems: grid("le-problem", "Sound familiar?", [
      ["\u201CI spend my mornings opening LinkedIn and company sites.\u201D", "Run research from the record and get a sourced summary."],
      ["\u201COur records have blank industry and size fields.\u201D", "Empty fields fill in without overwriting verified data."],
      ["\u201CThe first email is generic.\u201D", "Draft the message from what the research found."],
    ]),
    howItWorks: steps("le-step", [
      ["Fields", "Add the fields to fill", "Industry, size, website, and key people stay empty until research runs."],
      ["Brief", "Describe a good fit", "Write a short research brief in Motion for the assistant to follow."],
      ["Research", "Run research on a record", "It searches the web, fills empty fields, and adds a dated summary with its sources. Cheaper sources come first, and paid lookups come last."],
      ["Draft", "Ask for contacts and draft", "Request a work email or phone for a named person, then edit the drafted message and send it."],
    ]),
    outcomes: outcomes("le-out", "Less time opening tabs, better first messages.", [
      ["Sourced facts, not guesses", "Every summary shows where it came from and when.", "Evidence", 2],
      ["Better first messages", "Drafts refer to what the research actually found.", "Relevance", 1],
      ["Cleaner records", "Blank fields fill in without overwriting what you already verified.", "Data quality", 1],
      ["Works in place of", "Manual LinkedIn and website research, and enrichment spreadsheets.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("le-know", "Good to know", [
        ["Contact lookups are paid", "Email and phone lookups use a paid provider and run only when you ask, not when a lead arrives. Confirm billing before a large batch."],
        ["A person checks every summary", "AI summaries help you prepare. Verify names and figures before they reach a proposal."],
        ["Public data is still personal data", "Check the data protection rules in the markets you write to."],
      ]),
      ctaLabel: "Explore CRM",
      ctaHref: "/features/crm",
    },
  },

  // ── 8. Product development tracking ──────────────────────────────────────
  {
    slug: "product-development",
    title: "Build what customers actually asked for",
    shortTitle: "Product",
    headline: "Follow every idea from the customer to the release.",
    subtitle:
      "Collect requests, interviews, specs, and pull requests in one workspace, so you know who asked for what and can tell them when it ships.",
    summary: "Requests, specs, tasks, and releases linked from feedback to ship.",
    audience: "Heads of product, product managers, and engineering managers.",
    feature: { label: "Project Management", href: "/features/task-management" },
    heroMockup: {
      light: `${T}/tasks-overviewpage-light.png`,
      dark: `${T}/tasks-overviewpage-dark.png`,
      alt: "KeilHQ project with linked specs",
    },
    problems: grid("pd-problem", "Sound familiar?", [
      ["\u201CWe build what the loudest person asked for.\u201D", "Track demand by account, not by volume."],
      ["\u201CThe spec says one thing, the ticket another.\u201D", "Write the spec in Motion and link it from the task."],
      ["\u201CNobody told the customer it shipped.\u201D", "Filter requests by Shipped and let each account know."],
    ]),
    howItWorks: steps("pd-step", [
      ["Intake", "One form for every request", "Sales, support, and customer success log the account, the problem, and a link."],
      ["Triage", "Triage on a board", "Merge duplicates, restate the problem, and move requests from New to Planned."],
      ["Spec", "Write the spec and link the task", "Draft the spec in Motion with live co-editing, and connect it to the task."],
      ["Ship", "Ship and close the loop", "Connect GitHub so a merged pull request completes the task, then tell the accounts that asked. The assistant or a skill drafts release notes from closed tasks."],
    ]),
    outcomes: outcomes("pd-out", "Build with evidence, and keep customers informed.", [
      ["Demand by account", "See which customers asked, so you can weigh requests by who is asking.", "Evidence", 2],
      ["Specs engineers read", "The spec lives beside the task, so the ticket and the plan agree.", "Alignment", 1],
      ["Customers who hear back", "Filter by Shipped and let each account know.", "Follow-up", 1],
      ["Works in place of", "Feedback scattered in Slack, a separate request tracker, and specs in a doc nobody opens.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("pd-know", "Good to know", [
        ["No roadmap or scoring views", "Use a Planned list and a Motion page for the quarter."],
        ["GitHub only", "GitLab and Bitbucket are not supported, and requests arrive by form or by hand."],
        ["Agree the pull request rule first", "Pull requests that name no task create noise tasks, so set a naming rule before you connect a repo."],
      ]),
      ctaLabel: "Explore Project Management",
      ctaHref: "/features/task-management",
    },
  },

  // ── 9. Engineer and AI agent tracking ────────────────────────────────────
  {
    slug: "engineer-agent-tracking",
    title: "See what your AI coding agents are doing",
    shortTitle: "AI agents",
    headline: "Keep a task current while your coding agent works.",
    subtitle:
      "Connect Kiro or Antigravity to KeilHQ, and the agent logs plain-language progress on a task while a person confirms when it is done.",
    summary: "Agent notes on tasks, personal tokens, and a person who confirms done.",
    audience: "Engineering managers, tech leads, and developers who use coding agents.",
    feature: { label: "MCP & Integrations", href: "/features/integrations" },
    heroMockup: {
      light: `${T}/tasks-activity-light.png`,
      dark: `${T}/tasks-activity-dark.png`,
      alt: "KeilHQ task activity",
    },
    problems: grid("ea-problem", "Sound familiar?", [
      ["\u201CI can't tell what the agent changed or why.\u201D", "The agent logs short notes on the task, labeled via agent."],
      ["\u201CTickets are never current.\u201D", "The agent keeps one task and its summary up to date."],
      ["\u201CWe adopted AI, but delivery did not move.\u201D", "Measure merged work and reopened tasks, not AI usage."],
    ]),
    howItWorks: steps("ea-step", [
      ["Connect", "Connect the MCP server", "Use the hosted server or build it, and give each developer a personal token."],
      ["Convention", "Add the team convention", "Copy the steering file and hook into the repo so every agent logs the same way."],
      ["Log", "The agent logs as it works", "It starts or finds a task, adds short notes at milestones, and keeps a summary current."],
      ["Confirm", "A person reviews and confirms", "Read the notes next to the pull request, and mark the task done yourself."],
    ]),
    outcomes: outcomes("ea-out", "Agent work becomes visible without slowing developers down.", [
      ["Agent work you can read", "Notes are labeled via agent, next to human comments.", "Visibility", 2],
      ["Tickets that stay current", "The agent updates the task, so developers do not have to.", "Less admin", 1],
      ["Control stays with people", "Marking done needs a developer's confirmation, and each token is limited to its owner.", "Governance", 1],
      ["Works in place of", "Manual ticket updates and chasing developers for status.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("ea-know", "Good to know", [
        ["Tasks only", "The MCP server covers tasks, not Motion pages or CRM. Put key context in the task description."],
        ["Use a company organisation", "Personal organisations hide the Activity and History tabs."],
        ["Kiro and Antigravity templates", "Other MCP-capable agents can use the same server, but the templates cover these two."],
      ]),
      ctaLabel: "Explore MCP & Integrations",
      ctaHref: "/features/integrations",
    },
  },

  // ── 10. Meeting to action ────────────────────────────────────────────────
  {
    slug: "conversations-collaboration",
    title: "Turn every meeting into owned work",
    shortTitle: "Meetings",
    headline: "Record the call, approve the tasks, and move on.",
    subtitle:
      "KeilHQ records in your browser with no bot, writes the summary, and proposes tasks you can approve, including for calls in Indian languages.",
    summary: "Bot-free recording, summaries, and tasks a person approves.",
    audience: "Anyone who runs meetings, from project teams to client-facing leads.",
    feature: { label: "Inbox & Chat", href: "/features/inbox" },
    heroMockup: {
      light: `${MT}/meetings-summary-light.png`,
      dark: `${MT}/meetings-summary-dark.png`,
      alt: "KeilHQ meeting summary",
    },
    problems: grid("mc-problem", "Sound familiar?", [
      ["\u201CNobody wrote down what we decided.\u201D", "Every recording gets a summary with decisions and open questions."],
      ["\u201CThe notes email goes unread.\u201D", "Approved tasks land on the board, so follow-up is not a message."],
      ["\u201COur calls mix English and Hindi.\u201D", "Transcription handles Indian languages and mixed calls. Test it on your own."],
    ]),
    howItWorks: steps("mc-step", [
      ["Choose", "Pick the meetings worth recording", "Start with planning, reviews, and client calls, and add one line of consent to the invite."],
      ["Record", "Record in your browser", "Use the recorder or the Chrome extension, or upload a file from a desktop app."],
      ["Review", "Review the summary", "Read the transcript, decisions, blockers, and open questions."],
      ["Approve", "Approve what it proposes", "Edit or skip each proposed task, update, or note, then approve the batch."],
    ]),
    outcomes: outcomes("mc-out", "Decisions turn into owned work the same day.", [
      ["Same-day follow-up", "Tasks exist before the next meeting starts.", "Speed", 2],
      ["Decisions you can search", "Ask what was decided in June, and get the answer with its source.", "Memory", 1],
      ["Fewer follow-up emails", "The summary and the tasks replace the recap message, and due dates trigger due-soon emails.", "Less admin", 1],
      ["Works in place of", "Meeting-bot note takers, follow-up recap emails, and typing action items by hand.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("mc-know", "Good to know", [
        ["Browser meetings only", "Zoom and Teams desktop apps need an uploaded recording."],
        ["Not live", "Transcription runs after you stop recording."],
        ["A monthly recording quota", "Recording minutes are limited per seat, so check the quota for your plan."],
      ]),
      ctaLabel: "Explore Inbox & Chat",
      ctaHref: "/features/inbox",
    },
  },

  // ── 11. Skills and custom agents ─────────────────────────────────────────
  {
    slug: "intelligence",
    title: "Teach AI your way of working",
    shortTitle: "Skills & AI",
    headline: "Turn your best process into a skill anyone can use.",
    subtitle:
      "Write a method once as a shared skill, or build a personal agent, and get the same quality from every prompt.",
    summary: "Shared skills and personal agents, with approval on every write.",
    audience: "Ops leads, chiefs of staff, admins, and power users.",
    feature: { label: "AI & Intelligence", href: "/features/ai-intelligence" },
    heroMockup: {
      light: `${D}/ai-chat-light.png`,
      dark: `${D}/ai-chat-dark.png`,
      alt: "KeilHQ AI assistant",
    },
    problems: grid("in-problem", "Sound familiar?", [
      ["\u201CEveryone prompts differently.\u201D", "A shared skill gives everyone the same method and format."],
      ["\u201COur best process is in one person's head.\u201D", "Write it once as a Motion page anyone can use."],
      ["\u201CI explain our format every time.\u201D", "Mention the skill with @ and skip the explaining."],
    ]),
    howItWorks: steps("in-step", [
      ["Pick", "Pick one weekly process", "Do it by hand three times, and note the steps and what a good result looks like."],
      ["Write", "Write it as a skill", "A short Motion page that says when to use it, the steps, and the output format."],
      ["Use", "Mention it in the assistant", "Type @ and pick the skill to apply it to that message."],
      ["Agent", "Add a personal agent if needed", "Describe it in chat, choose its tools, and approve it before it is created."],
    ]),
    outcomes: outcomes("in-out", "The same quality from every prompt, and control on every write.", [
      ["Consistent output", "Everyone gets the same format and method, whoever asks.", "Quality", 2],
      ["A process anyone can run", "New hires use the house style from day one.", "Onboarding", 1],
      ["Control on every write", "Anything that changes data, sends a message, or deletes asks for approval.", "Governance", 1],
      ["Works in place of", "Prompt libraries kept in docs and copy-pasted prompts.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("in-know", "Good to know", [
        ["Runs when asked", "There is no scheduler or trigger, so remind people with recurring tasks."],
        ["Agents are personal", "They cannot be shared with other members yet."],
        ["Skills are readable by everyone", "Never put secrets or credentials in a skill."],
      ]),
      ctaLabel: "Explore AI & Intelligence",
      ctaHref: "/features/ai-intelligence",
    },
  },

  // ── 12. Shared context for humans and agents ─────────────────────────────
  {
    slug: "knowledge-base",
    title: "Stop asking where did we decide that",
    shortTitle: "Shared context",
    headline: "One place for decisions, specs, and context that people and AI can read.",
    subtitle:
      "Keep specs, decisions, meeting transcripts, and tasks linked, so you find answers fast and your AI assistant answers from your real work.",
    summary: "Linked specs, decisions, and meetings you can search and ask questions of.",
    audience: "Founders, chiefs of staff, and tech leads.",
    feature: { label: "Motion Docs", href: "/features/docs-notes" },
    heroMockup: {
      light: `${M}/motion-page-light.png`,
      dark: `${M}/motion-page-dark.png`,
      alt: "KeilHQ Motion page",
    },
    problems: grid("kb-problem", "Sound familiar?", [
      ["\u201CThe context is in someone's head.\u201D", "Write the decision down once, and link it from the task."],
      ["\u201CI paste the same background into every AI chat.\u201D", "The assistant reads your tasks, pages, and meetings itself."],
      ["\u201CWe built on a wrong assumption.\u201D", "Keep the reason behind each decision where people can find it."],
    ]),
    howItWorks: steps("kb-step", [
      ["Decide", "Decide where things live", "Specs and decisions in Motion, work in tasks, customers in CRM, code in GitHub."],
      ["Structure", "Use one folder tree per space", "Brief, Specs, Meetings, Decisions, and Archive, in the same order everywhere."],
      ["Link", "Link everything", "Connect specs to tasks, meeting notes to specs, and pull requests to tasks."],
      ["Ask", "Ask, don't hunt", "Press Cmd+K or ask the assistant, and get answers with links to the source."],
    ]),
    outcomes: outcomes("kb-out", "Answers in seconds, and AI that cites your own work.", [
      ["Answers in seconds", "Search covers tasks, pages, files, CRM, mail, and meeting transcripts.", "Search", 2],
      ["Faster onboarding", "A new joiner reads a short list of pages instead of asking around.", "Onboarding", 1],
      ["AI that knows your work", "The assistant cites your tasks, pages, and meetings instead of guessing.", "Grounded AI", 1],
      ["Works in place of", "A wiki nobody updates, decisions buried in chat, and pasting context into AI chats.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("kb-know", "Good to know", [
        ["Chat is not indexed", "The AI index covers tasks, Motion pages, and meetings."],
        ["Outside agents read tasks only", "Put key context in the task description, or link the page."],
        ["Pages go stale", "Give important pages an owner and a review date."],
      ]),
      ctaLabel: "Explore Motion Docs",
      ctaHref: "/features/docs-notes",
    },
  },

  // ── 13. Deal to invoice to cash ──────────────────────────────────────────
  {
    slug: "finance",
    title: "Go from deal to invoice to cash without the spreadsheet",
    shortTitle: "Invoicing",
    headline: "Send the invoice the day the work is done.",
    subtitle:
      "Create invoices beside the client's work, email them as PDFs, track who has paid, and import bank statements to reconcile.",
    summary: "Invoices, recurring retainers, bank import, and a runway view.",
    audience: "Founders, finance leads, and account managers.",
    feature: { label: "Finance", href: "/features/finance" },
    heroMockup: {
      light: `${F}/finance-overview-light.png`,
      dark: `${F}/finance-overview-dark.png`,
      alt: "KeilHQ Finance overview",
    },
    problems: grid("fin-problem", "Sound familiar?", [
      ["\u201CWe delivered in March and invoiced in April.\u201D", "Invoice on a trigger such as a done milestone."],
      ["\u201CI don't know which invoices are overdue.\u201D", "Filter by overdue status and chase from one list."],
      ["\u201CI rebuild the same invoice every month.\u201D", "Mark retainers as recurring with an interval."],
    ]),
    howItWorks: steps("fin-step", [
      ["Book", "Create a finance book", "One per company or client group, with your currency and invoice template."],
      ["Link", "Link it to the client space", "Delivery and finance see the same client record."],
      ["Invoice", "Invoice on a trigger", "A deposit, a done milestone, or month end. Email the PDF from the invoice."],
      ["Reconcile", "Record payments and reconcile", "Mark invoices paid, then upload the bank statement and match its lines."],
    ]),
    outcomes: outcomes("fin-out", "Billing that starts from the work, with cash in view.", [
      ["Invoices on time", "Billing starts from the work, not from a late reminder.", "Speed", 2],
      ["Overdue at a glance", "Filter by overdue status and chase with a recurring reminder.", "Collections", 1],
      ["Cash and runway in view", "See income, spend, and runway in months on one dashboard.", "Cash flow", 1],
      ["Works in place of", "Invoice templates in documents and billing spreadsheets.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("fin-know", "Good to know", [
        ["No online payment link", "Record payments by hand, and add your payment instructions in the invoice notes."],
        ["Client details are typed in", "Invoices do not pull the customer name, email, or address from the CRM."],
        ["Not accounting software", "Tax filing and payroll stay with your accountant."],
      ]),
      ctaLabel: "Explore Finance",
      ctaHref: "/features/finance",
    },
  },

  // ── 14. Tool consolidation ───────────────────────────────────────────────
  {
    slug: "tool-consolidation",
    title: "Replace the tool pile with one workspace",
    shortTitle: "Fewer tools",
    headline: "Fewer tools, fewer logins, and a clearer bill.",
    subtitle:
      "Audit what you pay for, move one workflow at a time, and cancel what KeilHQ replaces.",
    summary: "A simple plan to audit, pilot, and cancel overlapping tools.",
    audience: "Founders, ops leads, and finance leads at teams of 2 to 50.",
    feature: { label: "All features", href: "/features" },
    heroMockup: {
      light: `${D}/dashboard-snapshot-light.png`,
      dark: `${D}/dashboard-snapshot-dark.png`,
      alt: "KeilHQ dashboard",
    },
    problems: grid("tc-problem", "Sound familiar?", [
      ["\u201CWe pay for too many tools that overlap.\u201D", "Docs, tasks, meetings, and a light CRM can live in one workspace."],
      ["\u201CNobody knows which licenses are used.\u201D", "Audit seats and last use before you move anything."],
      ["\u201CNew hires need six logins.\u201D", "One login, one place to look."],
    ]),
    howItWorks: steps("tc-step", [
      ["Audit", "List every tool", "Write down the owner, seats, monthly cost, and last use. Check bank statements."],
      ["Decide", "Mark replace, partly, or keep", "Docs, tasks, meetings, chat, mail, forms, expense tracking, and a light CRM can overlap. Accounting and a help desk usually stay."],
      ["Count", "Run the numbers per seat", "KeilHQ is priced per seat for everyone, so count the whole team against what you would cancel."],
      ["Pilot", "Pilot, run in parallel, then cancel", "Move one workflow, keep the old tool read-only for two weeks, and cancel at renewal."],
    ]),
    outcomes: outcomes("tc-out", "Fewer logins and fewer copy-paste steps first. Savings follow when the math works.", [
      ["Fewer logins", "One place to look instead of six.", "Simplicity", 2],
      ["Less copy and paste", "A decision, a task, and a deal no longer get typed into three tools.", "Efficiency", 1],
      ["A clearer bill", "Savings appear when the tools you cancel cost more per seat than KeilHQ does.", "Cost", 1],
      ["Works in place of", "A wiki and a tracker, a meeting-notes tool, forms and expense tools, and a light CRM.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("tc-know", "Good to know", [
        ["Free tiers cost less", "If you use free tiers today, KeilHQ will cost more. The case rests on time saved."],
        ["No SSO or SCIM yet", "Very large teams will hit gaps."],
        ["Few importers", "There is no importer for Notion, Confluence, Jira, or Linear, so move active work by hand."],
      ]),
      ctaLabel: "See pricing",
      ctaHref: "/pricing",
    },
  },

  // ── 15. Solo and micro-team operating system ─────────────────────────────
  {
    slug: "solo-micro-team",
    title: "Run your whole business from one workspace",
    shortTitle: "Solo & small teams",
    headline: "Your whole business in one workspace, built for one to ten people.",
    subtitle:
      "Projects, docs, leads, calls, invoices, and an assistant that sees all of it, so you stop paying for ten tools and rebuilding context.",
    summary: "Spaces, leads, a daily plan, launch notes, and invoices in one place.",
    audience: "Solo founders, freelancers, indie builders, and teams of two to ten.",
    feature: { label: "Smart Dashboard", href: "/features/smart-dashboard" },
    heroMockup: {
      light: `${D}/dashboard-snapshot-light.png`,
      dark: `${D}/dashboard-snapshot-dark.png`,
      alt: "KeilHQ dashboard for a small team",
    },
    problems: grid("sm-problem", "Sound familiar?", [
      ["\u201CI spend half a day remembering where I left things.\u201D", "One space per product keeps the backlog and notes together."],
      ["\u201CLeads get lost between email, X, and forms.\u201D", "Send every form into one Leads database."],
      ["\u201CI shipped it and never announced it.\u201D", "Draft the launch note from done tasks."],
    ]),
    howItWorks: steps("sm-step", [
      ["Spaces", "One space per product or client", "Each one holds its backlog, notes, and launch plan."],
      ["Leads", "Send forms into a Leads database", "Put UTM links on your forms so every lead has a source."],
      ["Plan", "Plan each day with the assistant", "Ask what to focus on and what is blocked."],
      ["Ship", "Ship, announce, and invoice", "Draft launch notes from done work, then send invoices each month."],
    ]),
    outcomes: outcomes("sm-out", "Less context lost, and more time building.", [
      ["Less context lost", "Everything about a product or client sits in one space.", "Focus", 2],
      ["One bill, one login", "Replace a notes app, a task tool, a form tool, and a simple CRM.", "Simplicity", 1],
      ["More time building", "Planning, drafts, and admin take minutes instead of half a day.", "Time saved", 1],
      ["Works in place of", "A notes app, a task tool, a form tool, and a simple CRM.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("sm-know", "Good to know", [
        ["Use a company organisation", "Personal organisations hide agent notes, Activity, and History."],
        ["Recording has a monthly quota", "Record discovery and client calls first."],
        ["Desktop web only", "There is no mobile app, and phones see a desktop-only screen."],
      ]),
      ctaLabel: "Explore the dashboard",
      ctaHref: "/features/smart-dashboard",
    },
  },

  // ── 16. Plan roadmaps, sprints and milestones ────────────────────────────
  {
    slug: "roadmap-planning",
    title: "Turn a goal into a plan with dates",
    shortTitle: "Planning",
    headline: "Plan the work, see what is at risk, and hit the date.",
    subtitle:
      "Break a goal into milestones, ordered tasks, and dates, then check progress on a calendar and a track view every week.",
    summary: "Milestones, dependencies, and a calendar view, with the assistant drafting the first plan.",
    audience: "Project managers, product leads, and founders who plan launches.",
    feature: { label: "Project Management", href: "/features/task-management" },
    heroMockup: {
      light: `${T}/tasks-calendarview-light.png`,
      dark: `${T}/tasks-calendarview-dark.png`,
      alt: "KeilHQ calendar view of milestones",
    },
    problems: grid("rm-problem", "Sound familiar?", [
      ["\u201CWe have a launch date but no plan.\u201D", "Draft milestones and tasks from your goal with the assistant."],
      ["\u201CI can't tell which milestone is late.\u201D", "Check milestone tasks against dates on the Track and Calendar views."],
      ["\u201CMarketing and engineering use different tools.\u201D", "One task type works for a simple checklist or a plan with dependencies."],
    ]),
    howItWorks: steps("rm-step", [
      ["Space", "Create a space for the project", "Use one space per project, or one shared space with a parent task for each project."],
      ["Draft", "Write the goal and milestones", "Ask the assistant to draft milestones and tasks from your goal, then edit the draft."],
      ["Order", "Add milestones and dependencies", "Name each milestone parent task with an outcome and a date, and link handoffs between people or teams only."],
      ["Review", "Review each cycle", "Keep a saved view for the next 14 days, check Track and Calendar weekly, and record the cycle review."],
    ]),
    outcomes: outcomes("rm-out", "Milestones, owners, and dates in one place instead of in someone's head.", [
      ["A plan people can follow", "Everyone sees the milestones, who owns them, and what leads to the date.", "Clarity", 2],
      ["Late work seen early", "Milestone tasks against their dates show what is at risk this week.", "Early signal", 1],
      ["One tool for every team", "Simple checklists and dependency-heavy work use the same tasks.", "Shared tool", 1],
      ["Works in place of", "A planning spreadsheet, a separate roadmap document, and a second planning tool.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("rm-know", "Good to know", [
        ["No sprint object", "Backlog-to-sprint planning, burndown, and velocity are not built. Use a two-week due-date window and a saved view."],
        ["No milestone object", "A milestone is a parent task with a label and subtasks under it."],
        ["No roadmap page", "Track and Calendar show dated tasks. There are no themes or quarters, so keep Linear or Jira beside it if you need sprints."],
      ]),
      ctaLabel: "Explore Project Management",
      ctaHref: "/features/task-management",
    },
  },

  // ── 17. Books, transactions and finance reports ──────────────────────────
  {
    slug: "finance-books",
    title: "Keep your books and cash flow in one place",
    shortTitle: "Books",
    headline: "Know what you spend, what renews, and how long your cash lasts.",
    subtitle:
      "Record income and expenses across books, import bank statements, track recurring costs, and read profit and runway.",
    summary: "Books, vendors, recurring costs, statement import, and profit and runway reports.",
    audience: "Founders and finance leads who run the books themselves.",
    feature: { label: "Finance", href: "/features/finance" },
    heroMockup: {
      light: `${F}/finance-reports-light.png`,
      dark: `${F}/finance-reports-dark.png`,
      alt: "KeilHQ finance reports",
    },
    problems: grid("bk-problem", "Sound familiar?", [
      ["\u201CI don't know what we spend on subscriptions.\u201D", "Mark recurring costs with an interval and a next date."],
      ["\u201CMonth-end reconciliation eats a weekend.\u201D", "Import the statement monthly and set each line's status."],
      ["\u201CI want a runway number without a model.\u201D", "Read income, spend, and runway on the Finance dashboard."],
    ]),
    howItWorks: steps("bk-step", [
      ["Books", "Create a book for each company", "Set the currency, and keep personal and company money apart."],
      ["Accounts", "Add accounts and vendors", "Add bank, UPI, and card accounts, plus vendors for every recurring cost."],
      ["Record", "Record spend and attach receipts", "Add each transaction and attach the receipt file when you record it, not at month end."],
      ["Reconcile", "Import and reconcile each month", "Upload the statement, check the column mapping, then mark lines matched or reconciled."],
    ]),
    outcomes: outcomes("bk-out", "Every cost on one list, and cash you can read.", [
      ["Every cost in one list", "Expenses, subscriptions, and income across books, accounts, and vendors.", "One place", 2],
      ["A faster month end", "Receipts are attached and statements imported, so matching is not done from memory.", "Time saved", 1],
      ["Profit and runway in view", "Reports show income, spend, profit, and runway in months.", "Cash flow", 1],
      ["Works in place of", "Expense spreadsheets, receipt folders, and subscription trackers.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("bk-know", "Good to know", [
        ["Statement upload, not a live feed", "Import monthly. Bank and UPI lines come from the file you upload."],
        ["You set the status", "Matched and reconciled are set by a person. Automatic month-end matching is not confirmed."],
        ["Not accounting software", "Tax filing, payroll, and statutory books stay with your accountant."],
      ]),
      ctaLabel: "Explore Finance",
      ctaHref: "/features/finance",
    },
  },

  // ── 18. Team chat and one triaged inbox ──────────────────────────────────
  {
    slug: "inbox-triage",
    title: "Check one inbox, not three",
    shortTitle: "Inbox",
    headline: "One inbox for your mail, with the important messages first.",
    subtitle:
      "Connect your email accounts, sort mail into views and rules, and turn requests into tasks without leaving the workspace.",
    summary: "Several mailboxes, views, and rules in one place, with chat beside the work.",
    audience: "Account managers, founders, and anyone with several inboxes.",
    feature: { label: "Inbox & Chat", href: "/features/inbox" },
    heroMockup: {
      light: "/mockups/messages/message-light.png",
      dark: "/mockups/messages/message-dark.png",
      alt: "KeilHQ inbox and team chat",
    },
    problems: grid("ib-problem", "Sound familiar?", [
      ["\u201CI check three inboxes.\u201D", "Connect your Google and Zoho mailboxes in one place."],
      ["\u201CImportant mail drowns in newsletters.\u201D", "Mark senders Important and keep promotions out of the main view."],
      ["\u201CA teammate asked in chat and I forgot.\u201D", "Ask the assistant to create a task from the thread."],
    ]),
    howItWorks: steps("ib-step", [
      ["Connect", "Connect your accounts", "Add each Google or Zoho mailbox."],
      ["Rules", "Create views and rules", "Make a view for each client or project, and mark the senders that matter as Important."],
      ["Triage", "Read the Important view first", "Reply with snippets from slash commands, then move on to everything else."],
      ["Tasks", "Turn requests into tasks", "Ask the assistant to create a task from a thread, and use team chat for the rest."],
    ]),
    outcomes: outcomes("ib-out", "One place to look, and requests that do not get forgotten.", [
      ["One place to look", "Every connected mailbox shows up in one inbox.", "Simplicity", 2],
      ["Important mail first", "Views and rules put the messages that matter at the top.", "Focus", 1],
      ["Requests that become tasks", "Anything with an owner and a date moves into a task.", "Follow-through", 1],
      ["Works in place of", "Several mail tabs, rules set up in each inbox, and forgotten chat requests.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("ib-know", "Good to know", [
        ["Google and Zoho only", "Titan Mail and generic IMAP are not supported."],
        ["Rules are yours", "You set Important and category rules. Automatic spam or marketing classification is not built."],
        ["No one-click email to task", "Inbound mail is not linked to CRM records, so ask the assistant to create the task."],
      ]),
      ctaLabel: "Explore Inbox & Chat",
      ctaHref: "/features/inbox",
    },
  },

  // ── 19. Docs, wiki, files, forms and feedback ────────────────────────────
  {
    slug: "docs-wiki-forms",
    title: "Write it down once, share it, and hear back",
    shortTitle: "Docs & forms",
    headline: "Docs, a wiki, files, and forms that send feedback where you can act on it.",
    subtitle:
      "Write and share pages together, keep a wiki in folders, and collect feedback with forms that land in a CRM database.",
    summary: "Co-edited docs, wiki folders, files, and forms with analytics.",
    audience: "Ops leads, product teams, and team leads.",
    feature: { label: "Motion Docs", href: "/features/docs-notes" },
    heroMockup: {
      light: `${M}/motion-page-light.png`,
      dark: `${M}/motion-page-dark.png`,
      alt: "KeilHQ Motion docs",
    },
    problems: grid("dw-problem", "Sound familiar?", [
      ["\u201CWhere is the spec?\u201D", "Keep specs and a wiki in Motion folders."],
      ["\u201CWe collect feedback in three places.\u201D", "One form writes responses into a CRM database."],
      ["\u201CI shared a doc and don't know if anyone read it.\u201D", "Share links show views and unique visitors."],
    ]),
    howItWorks: steps("dw-step", [
      ["Folders", "Set up your folders", "Use Specs, Meetings, Wiki, and Files, with one owner for each folder."],
      ["Write", "Write and share together", "Co-edit a page live, then send a share link."],
      ["Form", "Build a feedback form", "Link it to a CRM database, and add a source to the link with a UTM parameter."],
      ["Review", "Read analytics and triage", "Check views and completion, then move responses into a triage list."],
    ]),
    outcomes: outcomes("dw-out", "Everything findable, and feedback that is counted.", [
      ["Everything findable", "Pages, files, and meeting notes live in one searchable place.", "Search", 2],
      ["Feedback that is counted", "Responses land in a database with analytics instead of three inboxes.", "Feedback", 1],
      ["Docs you can see were read", "Share links show views and visitors.", "Analytics", 1],
      ["Works in place of", "Docs scattered across drives, a separate form tool, and feedback in email.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("dw-know", "Good to know", [
        ["Not a drive with sync", "Store reference files. Google Drive is linked by reference, and not every file type is confirmed as indexed."],
        ["No survey module", "A form with rating or choice questions works as a survey."],
        ["Forms on a phone", "Forms show the desktop-only screen on phones today."],
      ]),
      ctaLabel: "Explore Motion Docs",
      ctaHref: "/features/docs-notes",
    },
  },

  // ── 20. Support ticket to resolution ─────────────────────────────────────
  {
    slug: "support-tickets",
    title: "Take a customer problem from ticket to fix",
    shortTitle: "Support",
    headline: "Track every customer problem from the first message to the fix.",
    subtitle:
      "A small team does not need a help desk. A form, a Tickets database, and linked bug tasks keep support and engineering on the same page.",
    summary: "A support form, a Tickets list, linked bug tasks, and replies from the record.",
    audience: "Support leads, account managers, and engineering managers on small teams.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: `${C}/crm-lists-light.png`,
      dark: `${C}/crm-lists-dark.png`,
      alt: "KeilHQ tickets list",
    },
    problems: grid("st-problem", "Sound familiar?", [
      ["\u201CA customer wrote in twice and nobody replied.\u201D", "Log every ticket in one list with an owner."],
      ["\u201CSupport and engineering use different tools.\u201D", "Link a bug task to the ticket, synced with GitHub."],
      ["\u201CI can't see which customers a bug affects.\u201D", "Each ticket links to its customer record and its task."],
    ]),
    howItWorks: steps("st-step", [
      ["Form", "Add a support form", "It writes each new ticket into a Tickets database."],
      ["Triage", "Triage on a list", "Move records through New, Triaged, In progress, Waiting on customer, and Resolved."],
      ["Bug", "Create a linked bug task", "Link the record to a task, which connects to a GitHub issue."],
      ["Close", "Reply and resolve", "Email the customer from the record and mark the ticket Resolved."],
    ]),
    outcomes: outcomes("st-out", "Nothing unanswered, and one view of what is open.", [
      ["Nothing goes unanswered", "Every ticket has an owner, a status, and a logged first reply.", "Reliability", 2],
      ["Support and engineering aligned", "Bug tasks link to the tickets they fix.", "Alignment", 1],
      ["Open tickets in one view", "A saved view shows the oldest open tickets first.", "Visibility", 1],
      ["Works in place of", "Support in a shared inbox, bug reports in chat, and spreadsheet ticket logs.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("st-know", "Good to know", [
        ["No help desk", "There are no queues, SLAs, shared inbox, macros, or customer portal. At volume, use Freshdesk, Zendesk, or Intercom beside KeilHQ."],
        ["Replies are not linked back", "Inbound replies do not attach to the record, so log the key ones as notes."],
        ["No severity model", "Use task priority and due dates, and your own severity field."],
      ]),
      ctaLabel: "Explore CRM",
      ctaHref: "/features/crm",
    },
  },

  // ── 21. AI assistant for research and workspace work ─────────────────────
  {
    slug: "ai-research",
    title: "Let the AI do the research and the legwork",
    shortTitle: "AI research",
    headline: "Ask once, and get research, a written doc, and the follow-up tasks.",
    subtitle:
      "The assistant reads your tasks, docs, meetings, and CRM, runs web research, and does multi-step work that you approve.",
    summary: "Questions with sources, web research, and multi-step work with approvals.",
    audience: "Everyone, from founders to sales and product teams.",
    feature: { label: "AI & Intelligence", href: "/features/ai-intelligence" },
    heroMockup: {
      light: `${D}/ai-chat-light.png`,
      dark: `${D}/ai-chat-dark.png`,
      alt: "KeilHQ AI assistant",
    },
    problems: grid("ar-problem", "Sound familiar?", [
      ["\u201CThe chatbot doesn't know our customers.\u201D", "The assistant reads your own tasks, pages, meetings, and CRM."],
      ["\u201CI paste the same context every time.\u201D", "Your workspace context is already there, with sources."],
      ["\u201CI want research written up as a doc.\u201D", "Ask for the research and the Motion doc in one request."],
    ]),
    howItWorks: steps("ar-step", [
      ["Ask", "Ask a workspace question", "Get an answer with sources from your own work."],
      ["Research", "Run web research", "Ask for a researched brief, then open the sources."],
      ["Do", "Ask for multi-step work", "Research a topic, write a Motion doc, and assign a review task in one request."],
      ["Approve", "Approve and review", "Writes show approval cards. Edit the doc and tasks, then turn repeat work into a skill."],
    ]),
    outcomes: outcomes("ar-out", "Answers from your own data, and chores done in one request.", [
      ["Answers from your own data", "The assistant cites your tasks, pages, meetings, and CRM records.", "Grounded", 2],
      ["Research without tab hopping", "Web research and the write-up happen in the same place.", "Research", 1],
      ["Chores done in one request", "Research, a doc, and a task, each approved by you.", "Legwork", 1],
      ["Works in place of", "A separate chatbot for work questions, copy and paste into AI chats, and manual research write-ups.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("ar-know", "Good to know", [
        ["Token use is pooled", "Each seat has a monthly token pool, so check the quota for your plan."],
        ["Check the research", "Open the sources before you use a finding."],
        ["No schedules or finished decks", "Agents run when asked, and a finished slide deck is not confirmed."],
      ]),
      ctaLabel: "Explore AI & Intelligence",
      ctaHref: "/features/ai-intelligence",
    },
  },
];

export function getUseCaseBySlug(slug: string): UseCaseData | undefined {
  return USE_CASES.find((uc) => uc.slug === slug);
}
