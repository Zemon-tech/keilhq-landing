import type { FlutedPreset } from "@/_components/landing/feature-sections/fluted-gradient";
import type { BentoGridOptions } from "@/_components/landing/feature-sections/feature-bento-grid";
import type { ShowcaseGridData } from "@/_components/landing/feature-sections/feature-showcase-grid";
import { AMBER_ROSE_DEFAULT, buildSeparatedLayers, layersToCssStrings } from "../gradient-playground/presets";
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
  /** Visual theme shared by the hero, index card and fluted grids. */
  theme?: keyof typeof USE_CASE_THEMES;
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
  extra: { visualHeight?: number; inlineAccent?: boolean; headlineAccent?: string } = {}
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
function smoothGradient(
  angle: number,
  [darkBase, secondaryColor, primaryColor, accentColor, cornerAccent]: [string, string, string, string, string],
): string {
  const { baseLayers } = buildSeparatedLayers({
    ...AMBER_ROSE_DEFAULT,
    angle,
    darkBase,
    secondaryColor,
    primaryColor,
    accentColor,
    cornerAccent,
    glowIntensity: 0,
    streakIntensity: 0,
  });
  return layersToCssStrings(baseLayers).backgroundImage;
}

const USE_CASE_THEMES = {
  forest: { hero: smoothGradient(224, ["#051511", "#4E9D84", "#91C9B2", "#286B58", "#123D32"]), fluted: "forest" },
  ice: { hero: smoothGradient(327, ["#171E2C", "#B4C7E2", "#E4ECF7", "#769CC9", "#354659"]), fluted: "ice" },
  champagne: { hero: smoothGradient(226, ["#141711", "#B2A266", "#F0D8A0", "#636B3C", "#353F26"]), fluted: "champagne" },
  cobalt: { hero: smoothGradient(312, ["#040D29", "#2C6EF0", "#A5C9F4", "#1649BA", "#102353"]), fluted: "cobalt" },
  jade: { hero: smoothGradient(311, ["#07151B", "#368B83", "#9BD0BD", "#185D60", "#183D41"]), fluted: "jade" },
  slate: { hero: smoothGradient(225, ["#080D14", "#334259", "#62748C", "#23314A", "#141B27"]), fluted: "slate" },
  arctic: { hero: "url(/backgrounds/01-arctic-aurora.png)", fluted: "arctic" },
  crimson: { hero: "url(/backgrounds/05-crimson-pulse.png)", fluted: "crimson" },
  gold: { hero: "url(/backgrounds/06-golden-hour.png)", fluted: "gold" },
  coral: { hero: "url(/backgrounds/13-amber-coral-violet.png)", fluted: "coral" },
  violet: { hero: "url(/backgrounds/03-violet-nebula.png)", fluted: "violet" },
  rose: { hero: "url(/backgrounds/12-amber-rose-classic.png)", fluted: "rose" },
  ocean: { hero: "url(/backgrounds/04-deep-ocean.png)", fluted: "ocean" },
  indigo: { hero: "url(/backgrounds/11-streaks-indigo-rose.png)", fluted: "indigo" },
} satisfies Record<string, { hero: string; fluted: FlutedPreset }>;

export function getUseCaseTheme(useCase: UseCaseData) {
  return USE_CASE_THEMES[useCase.theme ?? "slate"];
}

export const USE_CASES: UseCaseData[] = [
  // ── 1. Run projects and track delivery ───────────────────────────────────
  {
    slug: "project-management",
    title: "Ship projects without chasing updates",
    shortTitle: "Projects",
    headline: "A clear view of every project",
    subtitle:
      "Give each project its own space for tasks, documents, CRM, finance, and chat. Only the people you add can see it.",
    summary: "A dedicated space for each project, with its own tasks, docs, CRM, finance, and chat.",
    audience: "Owners, admins, and team leads running parallel work across marketing, engineering, and client delivery.",
    feature: { label: "Project Management", href: "/features/task-management" },
    heroMockup: {
      light: "/use-cases-mockups/projec.png",
      dark: "/use-cases-mockups/projec.png",
      alt: "KeilHQ project overview",
    },
    theme: "arctic",
    highlights: {
      title: "Run every project from one place",
      panels: [
        { id: "pm-hl-1", title: "Separate space", description: "Each project gets its own workspace with tasks, docs, CRM, finance, and chat kept apart from the rest.", visualKey: "project-stack" },
        { id: "pm-hl-2", title: "Track progress", description: "Read the timeline to see what teammates and AI agents completed, plus an AI summary of where things stand.", visualKey: "activity-timeline" },
        { id: "pm-hl-3", title: "Multiple views", description: "Switch between calendar, board, and list views on the same set of tasks.", visualKey: "project-views" },
      ],
    },
    showcase: {
      title: "Tasks, meetings, and code in one project",
      panels: [
        { id: "pm-sc-1", title: "Tasks as simple or detailed as you need", description: "Start with a title and description. Add due dates, files, assignees, repeats, and categories when the work calls for it.", visualKey: "task-create" },
        { id: "pm-sc-2", title: "Events with your team and guests", description: "Schedule a meeting, add your team, attach a Google Meet link, and invite external guests from the same project.", visualKey: "event-create" },
        { id: "pm-sc-3", title: "Let others book your time", description: "Share open calendar slots so clients or teammates pick a time directly from your availability.", visualKey: "booking-page" },
        { id: "pm-sc-4", title: "Your work logs itself", description: "Connect KeilHQ MCP to your AI IDE and keep coding. Tasks are created, activity is logged, and status updates as you ship.", visualKey: "mcp-activity" },
        { id: "pm-sc-5", title: "Synced with Google Calendar", description: "Tasks and events added in KeilHQ appear in Google Calendar, and changes in Google Calendar sync back automatically.", visualKey: "calendar-sync" },
        { id: "pm-sc-6", title: "GitHub inside the project feed", description: "Connect a repository to see pull requests, issues, and commits directly inside the project feed.", visualKey: "github-feed" },
      ],
    },
    howItWorks: steps("pm-step", [
      ["Create", "Set up a space for each project", "An owner or admin creates a space for Marketing, Development, or a client retainer, then invites only the people working on it."],
      ["Plan", "Draft the project plan with AI", "Describe the goal. The AI creates the initial tasks, assigns owners, and drafts kickoff docs for you to review and adjust."],
      ["Work", "Keep every detail next to the task", "Tasks, linked docs, and comments sit together on one panel. Update a status in one click or ask the AI to summarize open blockers."],
      ["Follow", "Track delivery on any view", "Switch between the board, timeline, or activity feed, or ask the AI for a status summary."],
    ], { inlineAccent: true }),
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("pm-out", "Every project stays organized, visible, and private.", [
      ["Know where every project stands", "Open the timeline and read the AI summary to see what is done, what is next, and what is stuck.", "Clarity", 1],
      ["Live feed across people and tools", "Teammates, AI agents, your IDE, and GitHub all write to one project feed so progress stays visible as work happens.", "Visibility", 1],
      ["Keep each project private", "Only the people you add can see a project's tasks, documents, CRM, finance, and chat.", "Privacy", 1],
      ["Turn a brief into a working plan", "Feed in a short brief to generate tasks, owners, and kickoff docs, then edit anything before publishing.", "Planning", 1],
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
    headline: "Manage clients and keep them updated",
    subtitle:
      "Track conversations, tasks, and documents for each client, then share progress with a link.",
    summary: "A record and a space for every client, with weekly updates drafted from done work.",
    audience: "Agencies, consultancies, freelancers, and B2B service teams managing five or more active clients.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: "/use-cases-mockups/crm.png",
      dark: "/use-cases-mockups/crm.png",
      alt: "KeilHQ client record",
    },
    theme: "crimson",
    highlights: {
      title: "Run every client from one place",
      panels: [
        { id: "cm-hl-1", title: "Dedicated database per workflow", description: "Keep separate databases for clients, support tickets, or retainers, each attached directly to its project.", visualKey: "crm-databases" },
        { id: "cm-hl-2", title: "Every conversation on the record", description: "Calls, emails, and notes log directly onto the client record so anyone on the team can read the full history.", visualKey: "record-activity" },
        { id: "cm-hl-3", title: "Walk into calls briefed", description: "Before a call starts, the AI reads past logs, emails, and meeting transcripts on the record to write a short prep brief.", visualKey: "call-prep" },
      ],
    },
    howItWorks: steps("cm-step", [
      ["Set up", "Set up a database for your clients", "Create a client database attached to a project. Add the fields you track, such as contract dates, monthly value, owner, and account health."],
      ["Capture", "Bring your leads in", "Import a CSV or Excel sheet, or connect web forms, Tally, Meta Lead Ads, and WhatsApp to capture leads automatically."],
      ["Log", "Keep history on the record", "Store calls, emails, documents, and tasks on each record so every teammate sees the exact same context."],
      ["AI", "Research prospects and prep calls", "Use the CRM Agent to search for new prospects, enrich company details in one click, and brief you before client calls."],
    ], { inlineAccent: true }),
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("cm-out", "Requests, history, and updates stay on the record.", [
      ["Send client updates in minutes", "AI drafts the weekly update from finished tasks. Share it as a view-only page and see who opened it.", "Updates", 1],
      ["Track renewals ahead of time", "Keep renewal dates, contract values, and account health visible in one saved view.", "Renewals", 1],
      ["Send view-only links with expiry", "Share a single status page with an expiry date and revoke access anytime.", "Sharing", 1],
      ["Hand over a client in one page", "A new account manager opens one record and sees every call, email, note, and document.", "Handover", 1],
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

  // CRM workflows
  {
    slug: "lead-generation",
    title: "Capture incoming leads in one place",
    shortTitle: "Lead capture",
    headline: "Capture incoming leads in one place",
    subtitle: "Bring enquiries from website forms, Meta Lead Ads, and WhatsApp Business into KeilHQ. See what each person shared and where they came from in the same CRM list.",
    summary: "Bring connected lead sources into one CRM list.",
    audience: "Teams that receive enquiries through forms, ads, and WhatsApp Business.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: "/mockups/crm/crm-records-light.png",
      dark: "/mockups/crm/crm-records-dark.png",
      alt: "Lead records in KeilHQ CRM",
    },
    theme: "gold",
    highlights: {
      title: "Give every enquiry a place to land",
      panels: [
        { id: "capture-highlights-1", title: "See new enquiries together", description: "Give your team one list to check when someone fills out a form or reaches out through a connected channel.", visualKey: "capture-out-1" },
        { id: "capture-highlights-2", title: "Spend less time copying details", description: "Capture information from connected sources directly in your CRM.", visualKey: "lg-step-2" },
        { id: "capture-highlights-3", title: "Know where each lead came from", description: "See which source brought in an enquiry when you decide how to follow up.", visualKey: "capture-out-2" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "capture-step-1", label: "Set up", title: "Set up a lead list", description: "Add fields for contact details, source, owner, and status.", visualKey: "lg-step-1" },
        { id: "capture-step-2", label: "Connect", title: "Connect your lead sources", description: "Link your website form, Meta Lead Ads, or WhatsApp Business and choose where the incoming details should go.", visualKey: "lg-step-2" },
        { id: "capture-step-3", label: "Review", title: "Review new enquiries", description: "Open the list to check what each person shared, where they came from, and any possible duplicates.", visualKey: "lg-step-3" },
        { id: "capture-step-4", label: "Assign", title: "Assign someone to follow up", description: "Give the lead an owner and record the next step so the team can see who’s handling it.", visualKey: "capture-out-4" },
      ],
    },
    showcase: {
      title: "Connect, capture, and track",
      panels: [
        { id: "capture-showcase-1", title: "Connected lead sources", description: "Bring in enquiries from supported forms, Meta Lead Ads, and WhatsApp Business.", visualKey: "lg-step-2" },
        { id: "capture-showcase-2", title: "Field mapping", description: "Choose where incoming details such as names, phone numbers, and enquiry notes go in the CRM.", visualKey: "lg-step-1" },
        { id: "capture-showcase-3", title: "Source tracking", description: "Keep the original source with each lead and group enquiries by channel.", visualKey: "capture-out-2" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Give your team a shared list for reviewing and following up on new enquiries.",
      cards: [
        { id: "capture-out-1", title: "One list of new enquiries", description: "Review new leads from connected sources in the same list.", badge: "Lead list", colSpan: 1, visualKey: "capture-out-1" },
        { id: "capture-out-2", title: "Records with the original source", description: "See the contact details and channel associated with each enquiry.", badge: "Lead records", colSpan: 1, visualKey: "capture-out-2" },
        { id: "capture-out-3", title: "A place to review duplicates", description: "Check possible matches before treating two records as the same lead.", badge: "Duplicate review", colSpan: 1, visualKey: "lg-step-3" },
        { id: "capture-out-4", title: "A clear owner and next step", description: "Assign someone to follow up and record what they should do next.", badge: "Follow-up", colSpan: 1, visualKey: "capture-out-4" },
      ],
    },
  },

  {
    slug: "ai-prospecting",
    title: "Find the right companies and people to contact",
    shortTitle: "Prospecting",
    headline: "Find the right companies and people to contact",
    subtitle: "Describe the companies you want to reach and the roles you’re looking for. KeilHQ AI searches the web for prospects and can look up available work contact details when you ask.",
    summary: "Turn a description of your target customer into a reviewed prospect list.",
    audience: "Founders and sales teams building a prospect list or exploring a new market.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: "/mockups/dashboard/ai-websearch-light.png",
      dark: "/mockups/dashboard/ai-websearch-dark.png",
      alt: "KeilHQ AI researching on the web",
    },
    theme: "coral",
    highlights: {
      title: "Build a list of people worth contacting",
      panels: [
        { id: "prospect-highlights-1", title: "Build a prospect list from a description", description: "Start with an industry, location, or company size and review businesses that fit.", visualKey: "prospect-out-1" },
        { id: "prospect-highlights-2", title: "Find the right person to approach", description: "Look for the founder, department head, or other decision-maker relevant to what you sell.", visualKey: "prospect-out-2" },
        { id: "prospect-highlights-3", title: "Spend less time filling in contact details", description: "Ask for an available work email or phone number when you’re ready to contact someone.", visualKey: "le-step-4" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "prospect-step-1", label: "Describe", title: "Describe who you want to reach", description: "Tell AI the industry, location, company size, and roles you care about. Use the same approach when exploring a new market.", visualKey: "prospect-step-1" },
        { id: "prospect-step-2", label: "Review", title: "Review the suggested companies", description: "Check why each company matches and look at the sources for any details that affect your decision.", visualKey: "prospect-out-1" },
        { id: "prospect-step-3", label: "Find contacts", title: "Find people and request contact details", description: "Ask for the role you need at a shortlisted company, then request an available work email or phone number.", visualKey: "le-step-4" },
        { id: "prospect-step-4", label: "Save", title: "Save the prospects you want to pursue", description: "Review the matches and approve the records you want to add to your CRM.", visualKey: "prospect-step-4" },
      ],
    },
    showcase: {
      title: "Find companies, roles, and contact details",
      panels: [
        { id: "prospect-showcase-1", title: "AI web prospecting", description: "Find companies using criteria you describe in plain language.", visualKey: "prospect-step-1" },
        { id: "prospect-showcase-2", title: "Role-based research", description: "Look for relevant people at a company and check the sources behind the suggestions.", visualKey: "prospect-out-2" },
        { id: "prospect-showcase-3", title: "Contact lookup on request", description: "Ask KeilHQ to find available work contact details for selected prospects.", visualKey: "le-step-4" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Go from a target customer description to prospects you’ve reviewed and saved.",
      cards: [
        { id: "prospect-out-1", title: "Companies that fit your search", description: "Review a shortlist based on the industry, location, and company size you described.", badge: "Shortlist", colSpan: 1, visualKey: "prospect-out-1" },
        { id: "prospect-out-2", title: "Relevant people and roles", description: "Identify who to approach at the companies you’ve shortlisted.", badge: "Decision-makers", colSpan: 1, visualKey: "prospect-out-2" },
        { id: "prospect-out-3", title: "Sources and available contact details", description: "Check the sources for the research and look up work contact details when you need them.", badge: "Research", colSpan: 1, visualKey: "prospect-out-3" },
        { id: "prospect-out-4", title: "Reviewed prospects in your CRM", description: "Approve the matches you want to save for follow-up.", badge: "Saved prospects", colSpan: 1, visualKey: "prospect-step-4" },
      ],
    },
  },

  {
    slug: "crm",
    title: "Track deals and know what to do next",
    shortTitle: "Pipeline",
    headline: "Track deals and know what to do next",
    subtitle: "See where each deal stands on a sales board. Keep notes, owners, and follow-up tasks with the opportunity so your team knows what needs attention.",
    summary: "See your deals by stage and keep their next steps attached.",
    audience: "Founders and sales teams following several opportunities at once.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: "/mockups/crm/crm-lists-light.png",
      dark: "/mockups/crm/crm-lists-dark.png",
      alt: "A sales list in KeilHQ CRM",
    },
    theme: "forest",
    highlights: {
      title: "See what’s moving and what needs a follow-up",
      panels: [
        { id: "pipeline-highlights-1", title: "See which deals need attention", description: "Check what’s moving, what’s waiting on a reply, and what’s been in the same stage for a while.", visualKey: "crm-step-4" },
        { id: "pipeline-highlights-2", title: "Give each sales process its own board", description: "Use stages that fit the way you sell a particular product or service.", visualKey: "pipeline-boards" },
        { id: "pipeline-highlights-3", title: "Make the next step clear", description: "Put the proposal, demo, or follow-up on the deal as a task with an owner and due date.", visualKey: "pipeline-task" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "pipeline-step-1", label: "Set stages", title: "Set up your stages", description: "Create a sales board with stages that match your process, such as qualified, demo scheduled, and proposal sent.", visualKey: "crm-step-1" },
        { id: "pipeline-step-2", label: "Move deals", title: "Add deals and move them as they progress", description: "Open a deal to record the latest update, then move it to the next stage when it’s ready.", visualKey: "pipeline-deal" },
        { id: "pipeline-step-3", label: "Link a task", title: "Link the next task", description: "Assign the action that moves the deal forward and set a due date.", visualKey: "pipeline-task" },
        { id: "pipeline-step-4", label: "Review", title: "Review deals that need a follow-up", description: "Use saved views to check what’s due and which deals have stayed in the same stage.", visualKey: "crm-step-4" },
      ],
    },
    showcase: {
      title: "Stages, saved views, and follow-up tasks",
      panels: [
        { id: "pipeline-showcase-1", title: "Sales boards with custom stages", description: "Set up a board for each sales process and move deals through its stages.", visualKey: "crm-step-1" },
        { id: "pipeline-showcase-2", title: "Saved deal views", description: "Bring due follow-ups and stalled deals into views your team can check regularly.", visualKey: "crm-step-4" },
        { id: "pipeline-showcase-3", title: "Linked follow-up tasks", description: "Keep each task and its owner on the deal it belongs to.", visualKey: "pipeline-task" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Keep deal progress and the work needed to move it forward in the same place.",
      cards: [
        { id: "pipeline-out-1", title: "A board that shows deal progress", description: "See where each opportunity stands in the sales process you defined.", badge: "Sales board", colSpan: 1, visualKey: "crm-step-1" },
        { id: "pipeline-out-2", title: "Views for deals that need attention", description: "Open a saved view for follow-ups that are due or deals that have stalled.", badge: "Saved views", colSpan: 1, visualKey: "crm-step-4" },
        { id: "pipeline-out-3", title: "A history on each deal", description: "Read past notes and updates when you pick up a conversation.", badge: "Deal history", colSpan: 1, visualKey: "crm-out-2" },
        { id: "pipeline-out-4", title: "Tasks with owners and due dates", description: "Give each proposal, demo, or follow-up a clear next step.", badge: "Follow-up tasks", colSpan: 1, visualKey: "pipeline-task" },
      ],
    },
  },

  {
    slug: "lead-enrichment",
    title: "Get ready for your next sales call",
    shortTitle: "Sales call prep",
    headline: "Get ready for your next sales call",
    subtitle: "Ask KeilHQ AI for a briefing before a prospect or client call. It can pull together relevant CRM details, previous discussions, documents, and open tasks so you know what to bring up.",
    summary: "Get a briefing grounded in the record and relevant company research.",
    audience: "Anyone preparing for a prospect or client conversation.",
    feature: { label: "CRM", href: "/features/crm" },
    heroMockup: {
      light: "/mockups/crm/crm-client-notes-light.png",
      dark: "/mockups/crm/crm-client-notes-dark.png",
      alt: "Client notes in KeilHQ CRM",
    },
    theme: "cobalt",
    highlights: {
      title: "Start the call with the details you need",
      panels: [
        { id: "sales-prep-highlights-1", title: "Know who you’re meeting", description: "Get a short summary of the company, the people involved, and why you’re talking.", visualKey: "sales-prep-brief" },
        { id: "sales-prep-highlights-2", title: "Pick up where you left off", description: "Review what the customer asked for and any commitments that are still open.", visualKey: "sales-prep-history" },
        { id: "sales-prep-highlights-3", title: "Go in with an agenda", description: "See questions worth asking and decisions you want to move forward on the call.", visualKey: "sales-prep-agenda" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "sales-prep-step-1", label: "Open the record", title: "Open the prospect or client record", description: "Start from the company you’re meeting so the briefing uses the right context.", visualKey: "sales-prep-record" },
        { id: "sales-prep-step-2", label: "Ask AI", title: "Ask AI to prepare a brief", description: "Tell it what kind of call you’re preparing for, such as a first conversation, a demo, or a proposal review.", visualKey: "sales-prep-brief" },
        { id: "sales-prep-step-3", label: "Review", title: "Review the background and open items", description: "Check the previous notes and pending tasks. For a first call, ask AI to research missing company details.", visualKey: "sales-prep-history" },
        { id: "sales-prep-step-4", label: "Set the agenda", title: "Pick what to discuss", description: "Use the brief to choose your questions and decide what you want to agree on before the call ends.", visualKey: "sales-prep-agenda" },
      ],
    },
    showcase: {
      title: "Record history, research, and talking points",
      panels: [
        { id: "sales-prep-showcase-1", title: "AI briefings from CRM records", description: "Pull together available contact details, notes, meeting history, and linked work.", visualKey: "sales-prep-brief" },
        { id: "sales-prep-showcase-2", title: "Company research on request", description: "Look up missing business details and review the sources before using them.", visualKey: "le-step-3" },
        { id: "sales-prep-showcase-3", title: "Suggested questions and talking points", description: "Ask for an agenda based on the meeting goal and any open commitments.", visualKey: "sales-prep-agenda" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Walk into the call with a short brief, a recap, and questions to ask.",
      cards: [
        { id: "sales-prep-out-1", title: "A brief on who you’re meeting", description: "Review the company, the people involved, and the purpose of the call.", badge: "Call brief", colSpan: 1, visualKey: "sales-prep-brief" },
        { id: "sales-prep-out-2", title: "A recap of open commitments", description: "Pick up from the last conversation and see what your team agreed to do.", badge: "Open items", colSpan: 1, visualKey: "sales-prep-history" },
        { id: "sales-prep-out-3", title: "Sources for new research", description: "Check the source links behind any company details AI found for the call.", badge: "Source links", colSpan: 1, visualKey: "le-out-1" },
        { id: "sales-prep-out-4", title: "Talking points for the call", description: "Choose the questions and topics that help you move the conversation forward.", badge: "Agenda", colSpan: 1, visualKey: "sales-prep-agenda" },
      ],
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
    title: "Track GitHub and coding-agent work",
    shortTitle: "Engineering",
    headline: "Track GitHub and coding-agent work",
    subtitle:
      "See pull requests, issues, and coding-agent progress in your KeilHQ project so your team knows what moved and what shipped.",
    summary: "Follow GitHub changes and coding-agent progress from your project.",
    audience: "Developers and engineering leads who use GitHub and AI coding agents.",
    feature: { label: "GitHub & agent integrations", href: "/features/integrations" },
    heroMockup: {
      light: `${T}/tasks-activity-light.png`,
      dark: `${T}/tasks-activity-dark.png`,
      alt: "Task activity in a KeilHQ project",
    },
    theme: "violet",
    highlights: {
      title: "See where engineering work stands",
      panels: [
        { id: "ea-hl-1", title: "See what moved", description: "Follow new issues, pull requests, and status changes from the project.", visualKey: "github-feed" },
        { id: "ea-hl-2", title: "Catch up on agent work", description: "Read the task description and progress updates while the coding agent works.", visualKey: "mcp-activity" },
        { id: "ea-hl-3", title: "Know what shipped", description: "When a pull request merges, the task linked to it is marked done in KeilHQ.", visualKey: "activity-timeline" },
      ],
    },
    howItWorks: steps("ea-step", [
      ["Connect", "Connect GitHub and your coding agent", "Connect a GitHub repository to your project. Then connect your coding agent to KeilHQ through MCP."],
      ["Start", "Tell your coding agent what you’re working on", "At the start of the chat, describe the work and ask the agent to create a task in KeilHQ."],
      ["Follow", "See progress as the work happens", "The agent updates the task description and logs activity as the chat progresses. GitHub syncs comments, contributors, and status changes to linked tasks."],
      ["Merge", "See when a pull request ships", "Merge the pull request in GitHub. KeilHQ marks its linked task done so the team can see the result from the project."],
    ]),
    showcase: {
      title: "The tools that keep your project updated",
      panels: [
        { id: "ea-sc-1", title: "Tasks from GitHub", description: "New pull requests and issues create project tasks. When a task is already linked, KeilHQ updates it.", visualKey: "github-feed" },
        { id: "ea-sc-2", title: "Automatic progress logs", description: "Once you start a task with your coding agent, it updates the description and logs activity as you work.", visualKey: "mcp-activity" },
        // Launch copy belongs here once automatic linking between agent tasks and developer PRs ships.
        { id: "ea-sc-3", title: "Pull request status sync", description: "See status changes as they happen and check when a linked pull request has merged.", visualKey: "activity-timeline" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("ea-out", "A record of what changed, who contributed, and what shipped.", [
      ["A record of agent progress", "Read the latest task description and activity when you pick the work back up.", "Agent activity", 1],
      ["GitHub context on tasks", "See the synced comments and contributors alongside the linked work.", "GitHub sync", 1],
      ["A clear record of what shipped", "See the task marked done when its linked pull request merges.", "Status", 1],
      ["Fewer manual status updates", "The project reflects activity from GitHub and your coding agent as the work moves.", "Team updates", 1],
    ]),
  },

  // ── 10. Meeting to action ────────────────────────────────────────────────
  {
    slug: "conversations-collaboration",
    title: "Turn meeting decisions into action",
    shortTitle: "Meetings",
    headline: "Turn meeting decisions into action",
    subtitle:
      "Record an online or in-person meeting. KeilHQ summarizes what was said and suggests tasks, documents, CRM updates, and finance entries you can approve.",
    summary: "Record a meeting, review the suggested actions, and approve the follow-up in KeilHQ.",
    audience: "Teams that use meetings to make decisions and assign follow-up work.",
    feature: { label: "Docs & Notes", href: "/features/docs-notes" },
    heroMockup: {
      light: `${MT}/meetings-summary-light.png`,
      dark: `${MT}/meetings-summary-dark.png`,
      alt: "A meeting summary and follow-up in KeilHQ",
    },
    theme: "cobalt",
    highlights: {
      title: "Leave every meeting with clear next steps",
      panels: [
        { id: "mc-hl-1", title: "Get the decisions in writing", description: "Read the AI summary and check who said what in the transcript.", visualKey: "call-prep" },
        { id: "mc-hl-2", title: "See what needs to happen next", description: "Review the proposed follow-up in one list, including who should own each task.", visualKey: "task-create" },
        { id: "mc-hl-3", title: "Put decisions into action", description: "Approve the actions so tasks, documents, leads, and finance entries land where your team works.", visualKey: "activity-timeline" },
      ],
    },
    howItWorks: steps("mc-step", [
      ["Set up", "Set up your meeting", "Create the meeting in KeilHQ and let participants know you’ll record it."],
      ["Record", "Record the conversation", "Use the meeting recorder for an in-person discussion or an online meeting in your browser, such as Google Meet or Zoom."],
      ["Review", "Review the summary and action items", "After the meeting, see who said what, read the AI summary, and check the list of proposed actions."],
      ["Approve", "Approve the follow-up", "Approve the actions you want KeilHQ to carry out. It assigns tasks, creates documents or leads, and logs finance entries based on what you approve."],
    ]),
    showcase: {
      title: "From recording to follow-up",
      panels: [
        { id: "mc-sc-1", title: "Meeting recorder", description: "Capture in-person meetings and online calls from your browser.", visualKey: "event-create" },
        { id: "mc-sc-2", title: "Transcript and AI summary", description: "Read a transcript that shows who said what, alongside a summary of the discussion and decisions.", visualKey: "call-prep" },
        { id: "mc-sc-3", title: "Action items you can approve", description: "Review proposed tasks, documents, CRM changes, and finance entries before they’re created or updated.", visualKey: "task-create" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("mc-out", "Keep the meeting record and act on the decisions from it.", [
      ["A record of the conversation", "Look up the transcript by speaker or catch up with the AI summary.", "Meeting record", 1],
      ["Follow-up with owners", "See approved tasks in KeilHQ with the people responsible for them.", "Assigned work", 1],
      ["Updates in the right places", "Create the agreed documents and leads, and log the finance entries you approved.", "Workspace updates", 1],
      ["Answers you can ask for later", "Ask KeilHQ AI what was decided or get more detail about a point in the meeting.", "Ask AI", 1],
    ]),
  },

  // Shared AI skills
  {
    slug: "intelligence",
    title: "Teach AI your team’s way of working",
    shortTitle: "Shared AI skills",
    headline: "Teach AI your team’s way of working",
    subtitle: "Save your team’s instructions and examples as a shared skill. Anyone on the team can use it when writing a proposal, reviewing a document, or preparing a report.",
    summary: "Save a process as a shared skill that teammates can use in chat.",
    audience: "Teams with recurring work that follows a set process or standard.",
    feature: { label: "AI & Intelligence", href: "/features/ai-intelligence" },
    heroMockup: {
      light: "/mockups/motion/motion-page-light.png",
      dark: "/mockups/motion/motion-page-dark.png",
      alt: "A document in KeilHQ Motion",
    },
    theme: "rose",
    highlights: {
      title: "Save the process once and reuse it",
      panels: [
        { id: "shared-skills-highlights-1", title: "Stop rewriting the same instructions", description: "Save the rules and format you want AI to follow for repeat work.", visualKey: "shared-skills-method" },
        { id: "shared-skills-highlights-2", title: "Give the team a common starting point", description: "Share the skill so teammates can use the same process in their own chats.", visualKey: "in-out-1" },
        { id: "shared-skills-highlights-3", title: "Keep your standards with the work", description: "Include examples and guidelines that show what a good result looks like.", visualKey: "shared-skills-format" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "shared-skills-step-1", label: "Pick a process", title: "Choose work your team repeats", description: "Start with something like a client proposal, a document review, or a weekly update.", visualKey: "shared-skills-method" },
        { id: "shared-skills-step-2", label: "Write a skill", title: "Save the steps in a skill page", description: "Describe when to use the skill, what details it needs, and how the result should be organized.", visualKey: "shared-skills-format" },
        { id: "shared-skills-step-3", label: "Use in chat", title: "Mention the skill in KeilHQ AI", description: "Type @, choose the skill, and add the details for this particular request.", visualKey: "shared-skills-use" },
        { id: "shared-skills-step-4", label: "Refine", title: "Improve the instructions as you go", description: "Review a result, update the shared skill where needed, and let the team reuse the same instructions.", visualKey: "in-out-1" },
      ],
    },
    showcase: {
      title: "Shared instructions you can call on in chat",
      panels: [
        { id: "shared-skills-showcase-1", title: "Skill pages in Motion", description: "Keep a process, guidelines, and examples in one reusable page.", visualKey: "shared-skills-method" },
        { id: "shared-skills-showcase-2", title: "Shared access", description: "Give teammates access to the same instructions so they can apply them to their work.", visualKey: "in-out-1" },
        { id: "shared-skills-showcase-3", title: "Skill mentions", description: "Choose a skill in chat to apply its instructions to your request.", visualKey: "shared-skills-use" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Give your team a repeatable way to guide AI through familiar work.",
      cards: [
        { id: "shared-skills-out-1", title: "A reusable set of instructions", description: "Keep the process in a shared page your team can return to.", badge: "Skill", colSpan: 1, visualKey: "shared-skills-method" },
        { id: "shared-skills-out-2", title: "A format for the result", description: "Describe the sections, tone, or checks each output should include.", badge: "Format", colSpan: 1, visualKey: "shared-skills-format" },
        { id: "shared-skills-out-3", title: "A skill ready to use in chat", description: "Mention it whenever a request calls for the same process.", badge: "In chat", colSpan: 1, visualKey: "shared-skills-use" },
        { id: "shared-skills-out-4", title: "A common standard for the team", description: "Give everyone the same starting point for the work.", badge: "Team standard", colSpan: 1, visualKey: "in-out-1" },
      ],
    },
  },

  // Workspace answers
  {
    slug: "knowledge-base",
    title: "Ask AI about your work",
    shortTitle: "Workspace answers",
    headline: "Ask AI about your work",
    subtitle: "Ask KeilHQ a question about a project, a customer, or a past decision. It looks through the workspace information it can access and helps you find the answer.",
    summary: "Find answers in your workspace with a question in plain language.",
    audience: "Teams looking for information across projects, documents, and client records.",
    feature: { label: "AI & Intelligence", href: "/features/ai-intelligence" },
    heroMockup: {
      light: "/mockups/motion/motion-AIchat-light.png",
      dark: "/mockups/motion/motion-AIchat-dark.png",
      alt: "A Motion document with KeilHQ AI chat",
    },
    theme: "champagne",
    highlights: {
      title: "Find answers with a question",
      panels: [
        { id: "work-answers-highlights-1", title: "Find a decision you missed", description: "Ask what the team agreed to and find where it was discussed.", visualKey: "kb-step-4" },
        { id: "work-answers-highlights-2", title: "Start with context you already have", description: "Ask about your work without gathering the notes and records yourself.", visualKey: "kb-step-1" },
        { id: "work-answers-highlights-3", title: "Check where the answer came from", description: "Open the relevant document or task when you need the exact wording or more detail.", visualKey: "work-answers-sources" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "work-answers-step-1", label: "Ask", title: "Ask a question about your work", description: "Start with something specific, such as why the team changed the pricing model.", visualKey: "kb-step-4" },
        { id: "work-answers-step-2", label: "Narrow it down", title: "Name the project or customer if it helps", description: "Give AI enough detail to distinguish between similar projects or conversations.", visualKey: "work-answers-context" },
        { id: "work-answers-step-3", label: "Read", title: "Review the answer and its sources", description: "Read the explanation and open any records you want to check.", visualKey: "work-answers-sources" },
        { id: "work-answers-step-4", label: "Follow up", title: "Ask for more detail", description: "Ask what happened next, who owns a task, or what is still open.", visualKey: "kb-out-3" },
      ],
    },
    showcase: {
      title: "Answers from workspace information",
      panels: [
        { id: "work-answers-showcase-1", title: "Questions in plain language", description: "Ask about the information you need even when you don’t know where it’s stored.", visualKey: "work-answers-context" },
        { id: "work-answers-showcase-2", title: "Workspace context", description: "Find relevant information in supported documents, tasks, meetings, and other records available to the assistant.", visualKey: "kb-step-1" },
        { id: "work-answers-showcase-3", title: "Source links", description: "Open the records cited in an answer to confirm the details.", visualKey: "work-answers-sources" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Get an answer you can trace back to your team’s work.",
      cards: [
        { id: "work-answers-out-1", title: "An answer to your question", description: "See the key details together in one response.", badge: "Answer", colSpan: 1, visualKey: "kb-step-4" },
        { id: "work-answers-out-2", title: "Context from your workspace", description: "Bring related notes and tasks into the same conversation.", badge: "Context", colSpan: 1, visualKey: "work-answers-context" },
        { id: "work-answers-out-3", title: "Sources you can open", description: "Go back to the records that informed the answer.", badge: "Sources", colSpan: 1, visualKey: "work-answers-sources" },
        { id: "work-answers-out-4", title: "A place for follow-up questions", description: "Ask for more detail while you’re still in the conversation.", badge: "Follow-up", colSpan: 1, visualKey: "kb-out-3" },
      ],
    },
  },

  // Client invoicing
  {
    slug: "finance",
    title: "Send invoices and track payments",
    shortTitle: "Invoicing",
    headline: "Send invoices and track payments",
    subtitle: "Create and email client invoices from KeilHQ. Record payments as they come in and see which invoices are still open or overdue.",
    summary: "Create invoices, send PDFs, and record payments in KeilHQ.",
    audience: "Teams that invoice clients for projects, milestones, or retainers.",
    feature: { label: "Finance", href: "/features/finance" },
    heroMockup: {
      light: `${F}/finance-invoices-light.png`,
      dark: `${F}/finance-invoice-dark.png`,
      alt: "Client invoices in KeilHQ Finance",
    },
    theme: "rose",
    highlights: {
      title: "Know what’s billed and what’s still owed",
      panels: [
        { id: "billing-highlights-1", title: "Create an invoice when work is ready to bill", description: "Use an invoice template and enter the client, line items, and payment terms.", visualKey: "billing-create" },
        { id: "billing-highlights-2", title: "Send the invoice from your workspace", description: "Email a PDF to the client from KeilHQ.", visualKey: "fin-step-3" },
        { id: "billing-highlights-3", title: "See what still needs a follow-up", description: "Review sent, partially paid, and overdue invoices in one place.", visualKey: "fin-out-2" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "billing-step-1", label: "Create", title: "Create the client invoice", description: "Choose a template and add the client’s details, charges, and due date.", visualKey: "billing-create" },
        { id: "billing-step-2", label: "Send", title: "Email the invoice as a PDF", description: "Review the invoice and send it from KeilHQ.", visualKey: "fin-step-3" },
        { id: "billing-step-3", label: "Record", title: "Record the payment", description: "When a payment arrives, enter the amount and date against the invoice.", visualKey: "billing-payment" },
        { id: "billing-step-4", label: "Follow up", title: "Check what’s still outstanding", description: "Review open balances and overdue invoices to see where you need to follow up.", visualKey: "fin-out-2" },
      ],
    },
    showcase: {
      title: "Invoice creation, delivery, and payment tracking",
      panels: [
        { id: "billing-showcase-1", title: "Invoice templates", description: "Start with a template and add the charges and payment terms for each client.", visualKey: "billing-create" },
        { id: "billing-showcase-2", title: "PDF invoice delivery", description: "Send the invoice to the client by email from KeilHQ.", visualKey: "fin-step-3" },
        { id: "billing-showcase-3", title: "Full and partial payment records", description: "Record the amount received and see what remains due.", visualKey: "billing-payment" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Keep the invoice, payment record, and balance together.",
      cards: [
        { id: "billing-out-1", title: "A client invoice ready to send", description: "Review the line items, due date, and terms in a PDF invoice.", badge: "Invoice", colSpan: 1, visualKey: "billing-create" },
        { id: "billing-out-2", title: "A record of what you’ve sent", description: "See the invoice status after sending it to the client.", badge: "Sent invoices", colSpan: 1, visualKey: "fin-step-3" },
        { id: "billing-out-3", title: "A record of payments received", description: "Keep the amount and date with the related invoice.", badge: "Payments", colSpan: 1, visualKey: "billing-payment" },
        { id: "billing-out-4", title: "An overview of unpaid invoices", description: "See what’s outstanding and what’s overdue.", badge: "Open balances", colSpan: 1, visualKey: "fin-out-2" },
      ],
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
    title: "Plan work around your team’s availability",
    shortTitle: "Planning",
    headline: "Plan work around your team’s availability",
    subtitle:
      "Give KeilHQ a roadmap or backlog. It suggests what to tackle first, who could take each task, and when it could fit around deadlines and existing work. You review the plan and make the final assignments.",
    summary: "Get a draft team plan with suggested priorities, owners, and dates.",
    audience: "Team leads and project managers planning work around existing commitments.",
    feature: { label: "Project Management", href: "/features/task-management" },
    heroMockup: {
      light: "/use-cases-mockups/planning.png",
      dark: "/use-cases-mockups/planning.png",
      alt: "Project planning in KeilHQ",
    },
    theme: "forest",
    highlights: {
      title: "Start with a plan your team can review",
      panels: [
        { id: "rm-hl-1", title: "Know what to tackle first", description: "Start with a suggested order based on what matters most and what’s due soon.", visualKey: "project-views" },
        { id: "rm-hl-2", title: "Spot overload before work starts", description: "Review the proposed assignments alongside work already underway and adjust where needed.", visualKey: "task-create" },
        { id: "rm-hl-3", title: "Give the team a clear plan", description: "Agree on who owns each task and when it’s due before starting.", visualKey: "project-stack" },
      ],
    },
    howItWorks: {
      ...steps("rm-step", [
        ["Share", "Share the work", "Give KeilHQ your roadmap or backlog and call out the priorities and deadlines that matter."],
        ["Plan", "Ask for a plan", "KeilHQ suggests task priorities, owners, and dates around the team’s availability and existing work."],
        ["Review", "Review and assign", "Adjust the suggestions with your team, then make the final assignments."],
      ]),
      headlineAccent: "in three steps",
    },
    showcase: {
      title: "How KeilHQ helps you plan",
      panels: [
        { id: "rm-sc-1", title: "Task breakdown", description: "Turn roadmap goals into smaller tasks the team can review and assign.", visualKey: "task-create" },
        { id: "rm-sc-2", title: "Assignment suggestions", description: "See who could take each task based on availability and current commitments.", visualKey: "project-stack" },
        { id: "rm-sc-3", title: "Scheduling suggestions", description: "Get proposed dates that account for priorities, deadlines, and work already planned.", visualKey: "project-views" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("rm-out", "A draft team plan you can review before committing to it.", [
      ["A prioritized task list", "See what to tackle first and what can wait.", "Priorities", 1],
      ["Suggested owners", "Review who could take each task alongside their other work.", "Owners", 1],
      ["Proposed dates", "See when tasks could fit around existing commitments.", "Dates", 1],
      ["A plan you can adjust", "Change the order, owners, or dates before assigning work.", "Review", 1],
    ]),
  },

  {
    slug: "daily-scheduling",
    title: "Plan your day when priorities change",
    shortTitle: "Daily scheduling",
    headline: "Plan your day when priorities change",
    subtitle:
      "Ask KeilHQ to schedule your tasks around meetings and deadlines. When an urgent task comes up or a meeting runs long, ask it to rework the rest of your day.",
    summary: "Schedule tasks around meetings and replan when the day changes.",
    audience: "Anyone balancing meetings, deadlines, and changing priorities.",
    feature: { label: "Project Management", href: "/features/task-management" },
    heroMockup: {
      light: `${T}/tasks-calendarview-light.png`,
      dark: `${T}/tasks-calendarview-dark.png`,
      alt: "Tasks and meetings on the KeilHQ calendar",
    },
    theme: "ice",
    highlights: {
      title: "Keep your day workable when plans change",
      panels: [
        { id: "ds-hl-1", title: "Start with a plan you can follow", description: "See when you’ll work on tasks alongside the meetings already on your calendar.", visualKey: "project-views" },
        { id: "ds-hl-2", title: "Adjust when the day changes", description: "Make room for an urgent task or a meeting that runs over without rebuilding the whole schedule.", visualKey: "calendar-sync" },
        { id: "ds-hl-3", title: "Know what to do next", description: "See what still fits today and what can move to another day.", visualKey: "task-create" },
      ],
    },
    howItWorks: {
      ...steps("ds-step", [
        ["Plan", "Ask KeilHQ to plan your day", "KeilHQ uses your calendar, pending tasks, work in progress, deadlines, and priorities to schedule your tasks."],
        ["Update", "Tell it what changed", "Say, ‘My client call ran 30 minutes over, and I need to review a proposal before 3.’"],
        ["Replan", "Get an updated schedule", "KeilHQ reorganizes your remaining tasks around the time you have left."],
      ]),
      headlineAccent: "in three steps",
    },
    showcase: {
      title: "How KeilHQ helps you schedule your day",
      panels: [
        { id: "ds-sc-1", title: "Calendar-aware scheduling", description: "Fit tasks into open time around existing meetings.", visualKey: "calendar-sync" },
        { id: "ds-sc-2", title: "Scheduling around priorities and deadlines", description: "Plan around what’s due, what matters most, and what’s already on your plate.", visualKey: "task-create" },
        { id: "ds-sc-3", title: "Replanning on request", description: "Ask KeilHQ to reorganize your schedule when a meeting moves, a task takes longer, or something more urgent comes in.", visualKey: "project-views" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("ds-out", "A schedule that reflects the day you’re actually having.", [
      ["A plan for the whole day", "See your meetings and tasks together on your calendar.", "Daily plan", 1],
      ["Time for focused work", "Set aside calendar time for the tasks you need to finish.", "Focus time", 1],
      ["A revised schedule", "See which tasks can still fit after priorities change.", "Updated plan", 1],
      ["A clear next task", "Know what to pick up when you return to your work.", "Next up", 1],
    ]),
  },

  // Finance books and reporting
  {
    slug: "finance-books",
    title: "See what you earn, spend, and keep",
    shortTitle: "Income & expenses",
    headline: "See what you earn, spend, and keep",
    subtitle: "Track income and expenses in KeilHQ and see how much is left. Review profit and loss without rebuilding a spreadsheet every month.",
    summary: "Review income, spending, and profit in one finance book.",
    audience: "Founders and small teams that review their business finances regularly.",
    feature: { label: "Finance", href: "/features/finance" },
    heroMockup: {
      light: `${F}/finance-overview-light.png`,
      dark: `${F}/finance-overview-dark.png`,
      alt: "The KeilHQ Finance overview",
    },
    theme: "champagne",
    highlights: {
      title: "Understand how the business is doing",
      panels: [
        { id: "money-highlights-1", title: "See what came in", description: "Review recorded income for the period you’re looking at.", visualKey: "money-income" },
        { id: "money-highlights-2", title: "Know where the money went", description: "Review spending by category so you can see which costs add up.", visualKey: "money-spending" },
        { id: "money-highlights-3", title: "See what’s left after expenses", description: "Compare income and expenses to see whether the business made a profit.", visualKey: "money-profit" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "money-step-1", label: "Open a book", title: "Open your finance book", description: "Choose the book where you keep the income and expenses you want to review.", visualKey: "bk-step-1" },
        { id: "money-step-2", label: "Record activity", title: "Record income and expenses", description: "Add transactions to the book and check that they’re marked as income or expenses.", visualKey: "money-activity" },
        { id: "money-step-3", label: "Review spending", title: "See where you spent money", description: "Review the expense categories and open transactions you want to check.", visualKey: "money-spending" },
        { id: "money-step-4", label: "Check profit", title: "Read your profit and loss", description: "Compare income and expenses for the period and see how much is left.", visualKey: "money-profit" },
      ],
    },
    showcase: {
      title: "Transactions and reports in one place",
      panels: [
        { id: "money-showcase-1", title: "Finance books", description: "Keep related income and expenses in the same book.", visualKey: "bk-step-1" },
        { id: "money-showcase-2", title: "Categorized transactions", description: "Record and review spending by category, such as software or marketing.", visualKey: "money-activity" },
        { id: "money-showcase-3", title: "Profit and loss reports", description: "See how recorded income and costs add up for a period.", visualKey: "money-profit" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "See how recorded transactions add up to the business’s results.",
      cards: [
        { id: "money-out-1", title: "Income for the period", description: "See how much the business earned from recorded income.", badge: "Income", colSpan: 1, visualKey: "money-income" },
        { id: "money-out-2", title: "A spending breakdown", description: "See which categories account for your expenses.", badge: "Expenses", colSpan: 1, visualKey: "money-spending" },
        { id: "money-out-3", title: "The transactions behind the totals", description: "Open individual entries when a number needs a closer look.", badge: "Transactions", colSpan: 1, visualKey: "money-activity" },
        { id: "money-out-4", title: "A view of profit and loss", description: "See how much was left after expenses.", badge: "Profit and loss", colSpan: 1, visualKey: "money-profit" },
      ],
    },
  },

  {
    slug: "recurring-bills",
    title: "Track subscriptions and recurring bills",
    shortTitle: "Recurring bills",
    headline: "Track subscriptions and recurring bills",
    subtitle: "Keep subscriptions, rent, and other recurring costs in KeilHQ. See what each bill costs, how often it repeats, and when it’s due next.",
    summary: "See the cost and next due date for recurring payments.",
    audience: "Teams with software subscriptions and other ongoing business expenses.",
    feature: { label: "Finance", href: "/features/finance" },
    heroMockup: {
      light: `${F}/finance-transaction-light.png`,
      dark: `${F}/finance-transactions-dark.png`,
      alt: "Transactions in KeilHQ Finance",
    },
    theme: "jade",
    highlights: {
      title: "Know what you pay for regularly",
      panels: [
        { id: "bills-highlights-1", title: "See recurring costs together", description: "Keep subscriptions and bills in one place for review.", visualKey: "bk-out-1" },
        { id: "bills-highlights-2", title: "Know when a bill is due", description: "Check the next date before planning your upcoming spending.", visualKey: "bills-dates" },
        { id: "bills-highlights-3", title: "See what each vendor costs", description: "Check the amount and frequency of a payment before deciding whether to keep it.", visualKey: "bills-entry" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "bills-step-1", label: "Add a bill", title: "Record the recurring cost", description: "Add an expense for a subscription, rent, or other bill and enter the vendor and amount.", visualKey: "bills-entry" },
        { id: "bills-step-2", label: "Set frequency", title: "Choose how often it repeats", description: "Mark the expense as recurring and set the interval, such as monthly or yearly.", visualKey: "bk-step-3" },
        { id: "bills-step-3", label: "Set the date", title: "Enter the next payment date", description: "Add the next date so you can check when the bill is due.", visualKey: "bills-dates" },
        { id: "bills-step-4", label: "Review", title: "Review your recurring costs", description: "Check vendors, amounts, and upcoming dates as you plan expenses.", visualKey: "bk-out-1" },
      ],
    },
    showcase: {
      title: "Vendor, frequency, and due date",
      panels: [
        { id: "bills-showcase-1", title: "Recurring transactions", description: "Record ongoing payments in the finance book where you track expenses.", visualKey: "bk-step-3" },
        { id: "bills-showcase-2", title: "Payment intervals", description: "Set how often a payment repeats, such as each month or year.", visualKey: "bk-out-1" },
        { id: "bills-showcase-3", title: "Next payment dates", description: "Keep the next date with each recurring expense.", visualKey: "bills-dates" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Open your finance book to see the costs that come back each month or year.",
      cards: [
        { id: "bills-out-1", title: "A list of recurring expenses", description: "See the subscriptions, rent, and other bills you’ve recorded.", badge: "Recurring costs", colSpan: 1, visualKey: "bk-out-1" },
        { id: "bills-out-2", title: "A record for each bill", description: "See the vendor and amount on the expense.", badge: "Bill details", colSpan: 1, visualKey: "bills-entry" },
        { id: "bills-out-3", title: "A payment schedule", description: "Know how often each bill repeats.", badge: "Frequency", colSpan: 1, visualKey: "bk-step-3" },
        { id: "bills-out-4", title: "Upcoming due dates", description: "Check when each recurring payment is due next.", badge: "Next dates", colSpan: 1, visualKey: "bills-dates" },
      ],
    },
  },

  {
    slug: "bank-statement-import",
    title: "Import transactions from bank statements",
    shortTitle: "Bank imports",
    headline: "Import transactions from bank statements",
    subtitle: "Upload a CSV or PDF bank statement to KeilHQ. Review the transactions it reads and add them to your finance book without typing each line.",
    summary: "Bring transactions into Finance from a CSV or PDF statement.",
    audience: "Teams that download bank statements to update their finance books.",
    feature: { label: "Finance", href: "/features/finance" },
    heroMockup: {
      light: `${F}/finance-banking-light.png`,
      dark: `${F}/finance-banking-dark.png`,
      alt: "Banking in KeilHQ Finance",
    },
    theme: "ocean",
    highlights: {
      title: "Spend less time entering transactions",
      panels: [
        { id: "statement-highlights-1", title: "Start with the statement you have", description: "Upload a bank’s CSV or PDF statement and review the lines KeilHQ reads.", visualKey: "statement-upload" },
        { id: "statement-highlights-2", title: "Check how each line will be recorded", description: "Review dates, descriptions, and amounts before importing them.", visualKey: "statement-mapping" },
        { id: "statement-highlights-3", title: "Review imported transactions together", description: "See what was brought into your finance book and check lines that need attention.", visualKey: "bk-step-4" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "statement-step-1", label: "Upload", title: "Upload a CSV or PDF", description: "Open Banking in the right finance book and choose the statement file to import.", visualKey: "statement-upload" },
        { id: "statement-step-2", label: "Map fields", title: "Check the statement fields", description: "Review which values KeilHQ found for dates, descriptions, and amounts.", visualKey: "statement-mapping" },
        { id: "statement-step-3", label: "Import", title: "Add the reviewed lines", description: "Check the extracted entries, then import the transactions into the book.", visualKey: "statement-preview" },
        { id: "statement-step-4", label: "Verify", title: "Review the imported transactions", description: "Compare entries with the statement and verify the lines you’ve checked.", visualKey: "bk-step-4" },
      ],
    },
    showcase: {
      title: "From statement file to recorded transactions",
      panels: [
        { id: "statement-showcase-1", title: "CSV and PDF uploads", description: "Bring a downloaded bank statement into the book you want to update.", visualKey: "statement-upload" },
        { id: "statement-showcase-2", title: "Column mapping and PDF extraction", description: "Read transaction details from the file and review how they map to your book.", visualKey: "statement-mapping" },
        { id: "statement-showcase-3", title: "Transaction review", description: "Check the imported lines against your statement before marking them verified.", visualKey: "bk-step-4" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Keep statement entries in the same place as the rest of your transactions.",
      cards: [
        { id: "statement-out-1", title: "A statement ready to import", description: "Start from the CSV or PDF you downloaded from your bank.", badge: "Bank statement", colSpan: 1, visualKey: "statement-upload" },
        { id: "statement-out-2", title: "Mapped transaction fields", description: "See the dates, descriptions, and amounts that will be imported.", badge: "Field mapping", colSpan: 1, visualKey: "statement-mapping" },
        { id: "statement-out-3", title: "Transactions in your book", description: "Add reviewed lines to your finance records.", badge: "Imported entries", colSpan: 1, visualKey: "statement-preview" },
        { id: "statement-out-4", title: "A record of what you’ve checked", description: "See which lines are verified and which still need attention.", badge: "Review status", colSpan: 1, visualKey: "bk-step-4" },
      ],
    },
  },

  {
    slug: "project-and-team-budgets",
    title: "Set budgets for projects and teammates",
    shortTitle: "Budgets",
    headline: "Set budgets for projects and teammates",
    subtitle: "Allocate spending to a project or a teammate. Compare recorded expenses with the amount set aside and see how much remains.",
    summary: "Allocate a budget and track spending against it.",
    audience: "Teams that set aside money for projects, vendors, or team spending.",
    feature: { label: "Finance", href: "/features/finance" },
    heroMockup: {
      light: `${F}/finance-overview-light.png`,
      dark: `${F}/finance-overview-dark.png`,
      alt: "The KeilHQ Finance overview",
    },
    theme: "forest",
    highlights: {
      title: "Know what each project or person can spend",
      panels: [
        { id: "budget-highlights-1", title: "Give each project a budget", description: "Set aside an amount for work such as a launch or client delivery.", visualKey: "budget-project" },
        { id: "budget-highlights-2", title: "Allocate funds to a teammate", description: "Give someone a defined amount for expenses such as travel, software, or marketing.", visualKey: "budget-person" },
        { id: "budget-highlights-3", title: "See how much is left", description: "Compare recorded expenses with the allocation before committing to another cost.", visualKey: "budget-spending" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "budget-step-1", label: "Choose", title: "Choose who or what the budget is for", description: "Start with a project or the teammate responsible for the spending.", visualKey: "budget-project" },
        { id: "budget-step-2", label: "Allocate", title: "Set the amount", description: "Enter how much you want to allocate for the work or expense.", visualKey: "budget-person" },
        { id: "budget-step-3", label: "Record", title: "Keep expenses with the budget", description: "Record spending and check that the expenses are associated with the right allocation.", visualKey: "money-activity" },
        { id: "budget-step-4", label: "Review", title: "Check spending against the budget", description: "Compare recorded costs with the allocated amount and see what remains.", visualKey: "budget-spending" },
      ],
    },
    showcase: {
      title: "Allocations and recorded spending",
      panels: [
        { id: "budget-showcase-1", title: "Project budgets", description: "Set aside spending for a specific project.", visualKey: "budget-project" },
        { id: "budget-showcase-2", title: "Budgets for teammates", description: "Allocate an amount to a person for planned expenses.", visualKey: "budget-person" },
        { id: "budget-showcase-3", title: "Budget and expense comparison", description: "Review recorded spending against the amount set aside.", visualKey: "budget-spending" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "See who or what each budget is for and how much of it has been used.",
      cards: [
        { id: "budget-out-1", title: "A budget for each project", description: "See the amount set aside for the project you’re tracking.", badge: "Project budget", colSpan: 1, visualKey: "budget-project" },
        { id: "budget-out-2", title: "A record of each person’s allocation", description: "Keep the amount and intended use with the person responsible.", badge: "Team budget", colSpan: 1, visualKey: "budget-person" },
        { id: "budget-out-3", title: "Expenses at a glance", description: "Review the costs associated with the budget.", badge: "Recorded costs", colSpan: 1, visualKey: "money-activity" },
        { id: "budget-out-4", title: "A remaining balance", description: "See how much room is left in the budget.", badge: "Budget balance", colSpan: 1, visualKey: "budget-spending" },
      ],
    },
  },

  {
    slug: "receipt-photo-expenses",
    title: "Log an expense from a photo",
    shortTitle: "Receipt capture",
    headline: "Log an expense from a photo",
    subtitle: "Take a photo of a bill, receipt, or invoice and add it to KeilHQ. Review the details it reads and log the expense with the image attached.",
    summary: "Turn a photo of a receipt, bill, or invoice into a reviewed expense entry.",
    audience: "Teams that collect receipts for purchases and business expenses.",
    feature: { label: "Finance", href: "/features/finance" },
    heroMockup: {
      light: `${F}/finance-transaction-light.png`,
      dark: `${F}/finance-transactions-dark.png`,
      alt: "Expense transactions in KeilHQ",
    },
    theme: "indigo",
    highlights: {
      title: "Record an expense while the details are handy",
      panels: [
        { id: "receipt-highlights-1", title: "Start with a photo", description: "Capture a receipt, bill, or invoice when you have it in front of you.", visualKey: "receipt-upload" },
        { id: "receipt-highlights-2", title: "Save time entering details", description: "Review the vendor, date, and total KeilHQ reads from the image.", visualKey: "receipt-details" },
        { id: "receipt-highlights-3", title: "Keep proof with the expense", description: "Open the image from the transaction when you need to check it later.", visualKey: "receipt-saved" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "receipt-step-1", label: "Capture", title: "Take a clear photo", description: "Photograph the bill, receipt, or invoice so the date and total are legible.", visualKey: "receipt-upload" },
        { id: "receipt-step-2", label: "Add", title: "Add the image to KeilHQ", description: "Upload it to the finance book where you want to log the expense.", visualKey: "receipt-upload" },
        { id: "receipt-step-3", label: "Review", title: "Check the extracted details", description: "Review the vendor, date, and amount and correct anything that needs fixing.", visualKey: "receipt-details" },
        { id: "receipt-step-4", label: "Save", title: "Save the expense with the image", description: "Log the transaction and keep the original image attached for later reference.", visualKey: "receipt-saved" },
      ],
    },
    showcase: {
      title: "Image capture, review, and expense logging",
      panels: [
        { id: "receipt-showcase-1", title: "Receipt, bill, and invoice images", description: "Start an expense from a clear photo of the source document.", visualKey: "receipt-upload" },
        { id: "receipt-showcase-2", title: "Extracted transaction details", description: "Review the fields KeilHQ reads and edit them before saving.", visualKey: "receipt-details" },
        { id: "receipt-showcase-3", title: "Image attachments", description: "Keep the source image with the recorded expense.", visualKey: "receipt-saved" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Keep the expense details and the document you got them from together.",
      cards: [
        { id: "receipt-out-1", title: "An image of the original document", description: "Keep a photo of the receipt, bill, or invoice.", badge: "Source image", colSpan: 1, visualKey: "receipt-upload" },
        { id: "receipt-out-2", title: "Expense details ready to review", description: "Check the vendor, date, and amount before logging the expense.", badge: "Extracted details", colSpan: 1, visualKey: "receipt-details" },
        { id: "receipt-out-3", title: "A saved expense entry", description: "Record the reviewed transaction in your finance book.", badge: "Transaction", colSpan: 1, visualKey: "receipt-saved" },
        { id: "receipt-out-4", title: "The image attached to the expense", description: "Find the proof of purchase when you open the transaction.", badge: "Attachment", colSpan: 1, visualKey: "receipt-attachment" },
      ],
    },
  },

  {
    slug: "revenue-forecasting",
    title: "See revenue reports and forecasts",
    shortTitle: "Revenue forecasts",
    headline: "See revenue reports and forecasts",
    subtitle: "Review how much revenue the business has recorded and see what it could bring in over the coming months. Use the forecast when planning ahead.",
    summary: "Review recorded revenue alongside an estimate of future earnings.",
    audience: "Founders and finance leads who use revenue figures to plan upcoming spending.",
    feature: { label: "Finance", href: "/features/finance" },
    heroMockup: {
      light: `${F}/finance-reports-light.png`,
      dark: `${F}/finance-reports-dark.png`,
      alt: "Finance reports in KeilHQ",
    },
    theme: "coral",
    highlights: {
      title: "Use your revenue figures to plan ahead",
      panels: [
        { id: "revenue-highlights-1", title: "See what the business has earned", description: "Review recorded revenue by period and compare recent months.", visualKey: "revenue-history" },
        { id: "revenue-highlights-2", title: "Get a view of what could come in", description: "Look at estimated future revenue alongside the figures you’ve already recorded.", visualKey: "revenue-forecast" },
        { id: "revenue-highlights-3", title: "Plan upcoming commitments", description: "Refer to the estimate when weighing a hire, an expansion, or another expense.", visualKey: "revenue-plan" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "revenue-step-1", label: "Open reports", title: "Open your finance reports", description: "Choose the book with the revenue you want to review.", visualKey: "bk-out-3" },
        { id: "revenue-step-2", label: "Review actuals", title: "Review recorded revenue", description: "Look at recent periods and check the figures that explain any changes.", visualKey: "revenue-history" },
        { id: "revenue-step-3", label: "Check forecasts", title: "Look ahead at projected revenue", description: "Review what the business could earn in the coming months.", visualKey: "revenue-forecast" },
        { id: "revenue-step-4", label: "Plan", title: "Use the estimate in your plans", description: "Compare the outlook with upcoming spending and revisit it as new revenue is recorded.", visualKey: "revenue-plan" },
      ],
    },
    showcase: {
      title: "Recorded revenue and the outlook ahead",
      panels: [
        { id: "revenue-showcase-1", title: "Revenue reports", description: "Review how much the business recorded for each period.", visualKey: "revenue-history" },
        { id: "revenue-showcase-2", title: "Revenue forecasts", description: "See estimated future revenue in your finance workspace.", visualKey: "revenue-forecast" },
        { id: "revenue-showcase-3", title: "Revenue by period", description: "Use monthly figures as you plan when to take on new expenses.", visualKey: "revenue-plan" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Use past revenue and a future estimate when making plans for the next few months.",
      cards: [
        { id: "revenue-out-1", title: "A view of recorded revenue", description: "See the business’s recent revenue by period.", badge: "Actual revenue", colSpan: 1, visualKey: "revenue-history" },
        { id: "revenue-out-2", title: "A forecast for upcoming months", description: "See an estimate you can use when planning ahead.", badge: "Forecast", colSpan: 1, visualKey: "revenue-forecast" },
        { id: "revenue-out-3", title: "Monthly figures you can compare", description: "Use recent reports to see how revenue changed between periods.", badge: "Month-to-month", colSpan: 1, visualKey: "revenue-months" },
        { id: "revenue-out-4", title: "Revenue figures to refer to when planning", description: "Review the outlook as you consider new costs or investments.", badge: "Planning", colSpan: 1, visualKey: "revenue-plan" },
      ],
    },
  },

  {
    slug: "email-accounts",
    title: "Manage all your email accounts in one place",
    shortTitle: "Email accounts",
    headline: "Manage all your email accounts in one place",
    subtitle: "Connect your Gmail and Zoho accounts to KeilHQ. Check them together in one inbox, or open each account on its own when you want to focus.",
    summary: "Read your connected Gmail and Zoho accounts together or one at a time.",
    audience: "Anyone who checks more than one work or personal inbox.",
    feature: { label: "Inbox & Chat", href: "/features/inbox" },
    heroMockup: {
      light: "/use-cases-mockups/inbox.png",
      dark: "/use-cases-mockups/inbox.png",
      alt: "Connected accounts in KeilHQ Mailbox",
    },
    theme: "ocean",
    highlights: {
      title: "One place to check your email",
      panels: [
        { id: "mail-accounts-hl-1", title: "Check email in one place", description: "Catch up on messages from your connected accounts in a single inbox.", visualKey: "ib-out-1" },
        { id: "mail-accounts-hl-2", title: "Focus on one account at a time", description: "Open just your work or personal inbox when you want to see those conversations on their own.", visualKey: "mail-accounts-step-3" },
        { id: "mail-accounts-hl-3", title: "Keep email close to your work", description: "Check a client conversation while you’re in the same workspace as your projects and documents.", visualKey: "mail-accounts-out-3" },
      ],
    },
    howItWorks: steps("mail-accounts-step", [
      ["Connect", "Connect your accounts", "Add the Gmail and Zoho accounts you check regularly."],
      ["Read", "See them together", "Open the combined inbox to read messages across your connected accounts."],
      ["Switch", "Switch when you need to", "Choose an individual account to focus on its messages."],
    ], { headlineAccent: "in three steps" }),
    showcase: {
      title: "Inbox views for every account",
      panels: [
        { id: "mail-accounts-sc-1", title: "Gmail and Zoho connections", description: "Add your supported email accounts to KeilHQ Mailbox.", visualKey: "mail-accounts-step-1" },
        { id: "mail-accounts-sc-2", title: "Combined inbox", description: "See mail from your connected accounts in one view.", visualKey: "mail-accounts-step-2" },
        { id: "mail-accounts-sc-3", title: "Individual inboxes", description: "Open a specific account from the Mailbox sidebar.", visualKey: "mail-accounts-step-3" },
      ],
    },
    outcomesGrid: {},
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Check your connected inboxes from the same place you manage your work.",
      cards: [
        { id: "mail-accounts-out-1", title: "A single inbox", description: "Read across your connected Gmail and Zoho accounts in the same view.", badge: "Combined inbox", colSpan: 1, visualKey: "ib-out-1" },
        { id: "mail-accounts-out-2", title: "A view for each account", description: "Open one inbox when you want to focus on work or personal conversations.", badge: "Account views", colSpan: 1, visualKey: "mail-accounts-step-3" },
        { id: "mail-accounts-out-3", title: "Mail beside your work", description: "Keep email within reach while you work on projects, tasks, and documents.", badge: "Workspace", colSpan: 1, visualKey: "mail-accounts-out-3" },
      ],
    },
  },
  {
    slug: "inbox-triage",
    title: "Catch up on the emails that matter",
    shortTitle: "Inbox catch-up",
    headline: "Catch up on the emails that matter",
    subtitle: "Give client emails, newsletters, and other messages their own views. When you’re catching up, ask KeilHQ AI to summarize what came in and flag messages that may need a reply.",
    summary: "Organize your inbox and ask AI what you missed while you were away.",
    audience: "Anyone who needs to find important requests in a busy inbox.",
    feature: { label: "Inbox & Chat", href: "/features/inbox" },
    heroMockup: {
      light: "/use-cases-mockups/inbox.png",
      dark: "/use-cases-mockups/inbox.png",
      alt: "Email messages in KeilHQ Mailbox",
    },
    theme: "jade",
    highlights: {
      title: "Get back on top of your inbox",
      panels: [
        { id: "mail-catchup-hl-1", title: "See important conversations first", description: "Go straight to client messages and other mail you’ve marked as important.", visualKey: "ib-out-2" },
        { id: "mail-catchup-hl-2", title: "Catch up after time away", description: "Read a summary of new requests and updates, then open the messages you want to review.", visualKey: "mail-catchup-step-3" },
        { id: "mail-catchup-hl-3", title: "Leave newsletters for later", description: "Keep reading material in its own view so you can return to it when you have time.", visualKey: "mail-catchup-out-4" },
      ],
    },
    howItWorks: steps("mail-catchup-step", [
      ["Create views", "Create views around your work", "Set up views for the messages you check often, such as client emails or vendor updates."],
      ["Set rules", "Decide what goes where", "Use rules to put priority senders in your Important view and keep newsletters and promotions apart."],
      ["Ask AI", "Ask AI what you missed", "Ask for a roundup covering the time you were away, including requests and conversations that may need a response."],
      ["Review", "Open the messages you need", "Review the threads you want to act on and leave the rest for later."],
    ]),
    showcase: {
      title: "Views, rules, and AI summaries",
      panels: [
        { id: "mail-catchup-sc-1", title: "Custom inbox views", description: "Group messages around the people and topics that matter to you.", visualKey: "mail-catchup-step-1" },
        { id: "mail-catchup-sc-2", title: "Email rules", description: "Choose which senders belong in Important and which messages can sit outside your main inbox.", visualKey: "mail-catchup-step-2" },
        { id: "mail-catchup-sc-3", title: "AI catch-up", description: "Ask for a summary of recent emails and a list of messages to review first.", visualKey: "mail-catchup-step-3" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "See what needs a response and save the rest for later.",
      cards: [
        { id: "mail-catchup-out-1", title: "Priority conversations", description: "Open the view you’ve set up for important senders and conversations.", badge: "Important", colSpan: 1, visualKey: "ib-out-2" },
        { id: "mail-catchup-out-2", title: "A recap of what you missed", description: "Ask AI to summarize requests and updates from the time you were away.", badge: "Recap", colSpan: 1, visualKey: "mail-catchup-step-3" },
        { id: "mail-catchup-out-3", title: "Replies to review", description: "See which recent messages may need a response.", badge: "Follow-up", colSpan: 1, visualKey: "mail-catchup-step-4" },
        { id: "mail-catchup-out-4", title: "A place for newsletters", description: "Keep newsletters and other reading in a view you can return to later.", badge: "Reading", colSpan: 1, visualKey: "mail-catchup-out-4" },
      ],
    },
  },
  {
    slug: "ai-email-writing",
    title: "Write emails that sound like you",
    shortTitle: "AI email writing",
    headline: "Write emails that sound like you",
    subtitle: "Ask KeilHQ AI to draft an email in your tone and style. It can use relevant conversations, project updates, and company documents from your workspace, so you don’t have to look up the details before writing.",
    summary: "Get a draft in your voice, with relevant workplace details already included.",
    audience: "Anyone who writes client updates, follow-ups, or replies using information from their team’s work.",
    feature: { label: "Inbox & Chat", href: "/features/inbox" },
    heroMockup: {
      light: "/mockups/dashboard/ai-chat-light.png",
      dark: "/mockups/dashboard/ai-chat-dark.png",
      alt: "KeilHQ AI chat",
    },
    theme: "rose",
    highlights: {
      title: "Draft emails in your own voice",
      panels: [
        { id: "mail-writing-hl-1", title: "Keep your voice", description: "Ask for a short, direct note or a warmer reply. You decide how the email should sound.", visualKey: "mail-writing-step-2" },
        { id: "mail-writing-hl-2", title: "Skip the search for updates", description: "Give the AI the goal of the email and ask it to pull in relevant details from work already in KeilHQ.", visualKey: "mail-writing-out-2" },
        { id: "mail-writing-hl-3", title: "Start with a draft you can use", description: "Check the details, edit the wording, and send it when you’re happy with it.", visualKey: "mail-writing-step-3" },
      ],
    },
    howItWorks: steps("mail-writing-step", [
      ["Set the goal", "Say what the email needs to do", "Ask for a new message or a reply, such as a short client update on what shipped this week."],
      ["Choose the tone", "Set the tone", "Describe how you’d say it, or give the AI a short example of your writing."],
      ["Review", "Review the draft", "Check that the AI used the right project details and that the message sounds like you."],
      ["Send", "Edit and send", "Make any last changes and send it from KeilHQ."],
    ]),
    showcase: {
      title: "Tone, business context, and edits",
      panels: [
        { id: "mail-writing-sc-1", title: "Tone and style instructions", description: "Guide the draft with a description of your voice or a sample you provide.", visualKey: "mail-writing-step-2" },
        { id: "mail-writing-sc-2", title: "Business context for drafts", description: "Draw on relevant email conversations, project work, and company documents available to KeilHQ AI.", visualKey: "mail-writing-out-2" },
        { id: "mail-writing-sc-3", title: "Editable email drafts", description: "Check wording, facts, and recipients before sending.", visualKey: "mail-writing-step-4" },
      ],
    },
    outcomesGrid: {},
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Start with a draft that uses your voice and your team’s context.",
      cards: [
        { id: "mail-writing-out-1", title: "An email in your tone", description: "Get a draft guided by your instructions or a writing sample you provide.", badge: "Your voice", colSpan: 1, visualKey: "mail-writing-step-3" },
        { id: "mail-writing-out-2", title: "Updates already in the draft", description: "Bring in relevant details from the business context available to KeilHQ AI.", badge: "Business context", colSpan: 1, visualKey: "mail-writing-out-2" },
        { id: "mail-writing-out-3", title: "A message you can edit and send", description: "Review the draft and make the final choices before you send it.", badge: "Ready to review", colSpan: 1, visualKey: "mail-writing-step-4" },
      ],
    },
  },
  {
    slug: "email-to-action",
    title: "Turn emails into tasks, events, and notes",
    shortTitle: "Email follow-up",
    headline: "Turn emails into tasks, events, and notes",
    subtitle: "When an email includes a request, a meeting time, or a decision worth keeping, ask KeilHQ AI to turn it into a project task, a calendar event, or a Motion document.",
    summary: "Give email requests, meeting details, and decisions a place in KeilHQ.",
    audience: "Teams that receive requests, meeting details, and decisions by email.",
    feature: { label: "Inbox & Chat", href: "/features/inbox" },
    heroMockup: {
      light: "/mockups/project-tasks-events/tasks-listview-light.png",
      dark: "/mockups/project-tasks-events/tasks-listview-dark.png",
      alt: "A project task list in KeilHQ",
    },
    theme: "slate",
    highlights: {
      title: "Follow through on what’s in your inbox",
      panels: [
        { id: "mail-action-hl-1", title: "Give requests a next step", description: "Turn a client change request into a task with a clear owner and due date.", visualKey: "mail-action-out-1" },
        { id: "mail-action-hl-2", title: "Put agreed meetings on the calendar", description: "Use the details from the thread to set up the event.", visualKey: "mail-action-out-2" },
        { id: "mail-action-hl-3", title: "Keep decisions where your team can find them", description: "Save useful feedback and decisions in a shared document.", visualKey: "mail-action-out-3" },
      ],
    },
    howItWorks: steps("mail-action-step", [
      ["Open", "Open the email", "Start with the thread that contains the request, appointment, or decision."],
      ["Ask AI", "Ask for the action you want", "Tell AI to create a task, set up an event, or capture the details in a document."],
      ["Review", "Check the details", "Review what AI pulled from the thread and fill in anything missing, such as the task owner or meeting time zone."],
      ["Confirm", "Confirm the result", "Approve the action and see it in the project, calendar, or document where it belongs."],
    ]),
    showcase: {
      title: "Turn a thread into work",
      panels: [
        { id: "mail-action-sc-1", title: "Tasks from email threads", description: "Turn a request into a project task with the owner and deadline you confirm.", visualKey: "mail-action-out-1" },
        { id: "mail-action-sc-2", title: "Calendar events from email", description: "Use the agreed meeting details to prepare a calendar event.", visualKey: "mail-action-out-2" },
        { id: "mail-action-sc-3", title: "Documents from email", description: "Capture feedback, decisions, and useful context in a Motion document.", visualKey: "mail-action-out-3" },
      ],
    },
    outcomesGrid: {},
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Put the follow-up where your team can act on it.",
      cards: [
        { id: "mail-action-out-1", title: "A task your team can track", description: "Keep the request, owner, and due date in the project where the work happens.", badge: "Task", colSpan: 1, visualKey: "mail-action-out-1" },
        { id: "mail-action-out-2", title: "A calendar event", description: "Use the time, attendees, and other meeting details you confirmed.", badge: "Event", colSpan: 1, visualKey: "mail-action-out-2" },
        { id: "mail-action-out-3", title: "A record your team can revisit", description: "Keep feedback and decisions in a Motion document.", badge: "Document", colSpan: 1, visualKey: "mail-action-out-3" },
      ],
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

  // From conversation to project work
  {
    slug: "ai-research",
    title: "Turn an AI conversation into work",
    shortTitle: "AI task creation",
    headline: "Turn an AI conversation into work",
    subtitle: "Talk through a plan with KeilHQ AI, then ask it to create a document and tasks. Review the details before the work goes into your project.",
    summary: "Turn a conversation into a shared plan and assigned tasks.",
    audience: "Teams turning an idea, request, or decision into project work.",
    feature: { label: "AI & Intelligence", href: "/features/ai-intelligence" },
    heroMockup: {
      light: "/mockups/project-tasks-events/tasks-overviewpage-light.png",
      dark: "/mockups/project-tasks-events/tasks-overviewpage-dark.png",
      alt: "A project task in KeilHQ",
    },
    theme: "violet",
    highlights: {
      title: "Give an idea a clear next step",
      panels: [
        { id: "conversation-work-highlights-1", title: "Put the plan in writing", description: "Capture what you’ve agreed to and what needs to happen in a document.", visualKey: "conversation-work-plan" },
        { id: "conversation-work-highlights-2", title: "Give work an owner and a date", description: "Create tasks with clear descriptions, assignees, and deadlines.", visualKey: "conversation-work-task" },
        { id: "conversation-work-highlights-3", title: "Check what goes into the project", description: "Review the proposed document and tasks before approving the changes.", visualKey: "conversation-work-review" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "conversation-work-step-1", label: "Discuss", title: "Explain what you want to get done", description: "Talk through the goal and any constraints, such as the launch date or who’s available to help.", visualKey: "conversation-work-goal" },
        { id: "conversation-work-step-2", label: "Request", title: "Ask for a document and tasks", description: "Ask AI to capture the plan and break it into tasks. Include the owners and deadlines you already know.", visualKey: "conversation-work-task" },
        { id: "conversation-work-step-3", label: "Review", title: "Check the proposed details", description: "Review the draft plan, task descriptions, assignees, and dates. Fill in anything that’s missing.", visualKey: "conversation-work-review" },
        { id: "conversation-work-step-4", label: "Approve", title: "Put the approved work in the project", description: "Confirm the changes, then open the document and tasks in KeilHQ.", visualKey: "conversation-work-saved" },
      ],
    },
    showcase: {
      title: "Create and review work from chat",
      panels: [
        { id: "conversation-work-showcase-1", title: "Document creation", description: "Ask AI to turn the discussion into a Motion document.", visualKey: "conversation-work-plan" },
        { id: "conversation-work-showcase-2", title: "Task creation and assignment", description: "Ask for project tasks with descriptions, owners, and due dates.", visualKey: "conversation-work-task" },
        { id: "conversation-work-showcase-3", title: "Review before applying", description: "Check what AI proposes before approving it.", visualKey: "conversation-work-review" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Keep the plan, tasks, and responsibilities where your team works.",
      cards: [
        { id: "conversation-work-out-1", title: "A written plan", description: "Summarize the goal, decisions, and next steps in a document.", badge: "Plan", colSpan: 1, visualKey: "conversation-work-plan" },
        { id: "conversation-work-out-2", title: "Tasks in the project", description: "Give each piece of work a description the team can use.", badge: "Tasks", colSpan: 1, visualKey: "conversation-work-task" },
        { id: "conversation-work-out-3", title: "Owners and due dates", description: "See who’s responsible and when each task is due.", badge: "Assignments", colSpan: 1, visualKey: "conversation-work-review" },
        { id: "conversation-work-out-4", title: "A record the team can work from", description: "Open the approved document and tasks from your workspace.", badge: "Workspace", colSpan: 1, visualKey: "conversation-work-saved" },
      ],
    },
  },
  {
    slug: "team-brainstorming",
    title: "Brainstorm with your team and AI",
    shortTitle: "Brainstorming",
    headline: "Brainstorm with your team and AI",
    subtitle: "Work together in a shared document. Ask KeilHQ AI to use your team’s existing notes and documents to suggest ideas and help you compare them.",
    summary: "Collect ideas with your team, explore options with AI, and agree on what to try.",
    audience: "Teams exploring a new idea or solving a problem together.",
    feature: { label: "Docs & Notes", href: "/features/docs-notes" },
    heroMockup: {
      light: `${M}/motion-AIchat-light.png`,
      dark: `${M}/motion-AIchat-dark.png`,
      alt: "A KeilHQ document with the AI chat open",
    },
    theme: "indigo",
    highlights: {
      title: "Find an idea worth trying",
      panels: [
        { id: "bs-hl-1", title: "Hear from the whole team", description: "Give everyone one place to add ideas, even if they’re working at different times.", visualKey: "bs-step-2" },
        { id: "bs-hl-2", title: "Build on what you already know", description: "Use past research and notes to explore ideas without briefing AI from scratch.", visualKey: "bs-step-3" },
        { id: "bs-hl-3", title: "Agree on what to try next", description: "Compare your options and write down the one the team wants to test.", visualKey: "bs-out-4" },
      ],
    },
    howItWorks: steps("bs-step", [
      ["Start", "Write down the question", "Open a shared document and describe the problem you want to solve. Include any constraints the team should consider."],
      ["Collect", "Invite your team to add ideas", "Share the document so teammates can add ideas and build on each other’s suggestions."],
      ["Explore", "Ask AI for more options", "Ask KeilHQ AI to draw on relevant workspace documents, suggest other approaches, or help compare the ideas you already have."],
      ["Decide", "Record what you’ll try", "Pick an option together and capture the decision and next step in the same document."],
    ]),
    showcase: {
      title: "Tools for a team brainstorm",
      panels: [
        { id: "bs-sc-1", title: "Shared documents", description: "Invite teammates to edit the same page and contribute as ideas take shape.", visualKey: "bs-step-1" },
        { id: "bs-sc-2", title: "AI that uses workspace context", description: "Draw on relevant notes, research, and earlier decisions when you ask for suggestions.", visualKey: "bs-out-2" },
        { id: "bs-sc-3", title: "AI prompts for exploring ideas", description: "Ask for alternatives, group similar suggestions, or compare options against your constraints.", visualKey: "bs-out-3" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("bs-out", "Keep the ideas, the reasoning, and the next step in one document.", [
      ["A shared list of ideas", "See what the team suggested and build on ideas that are worth exploring.", "Ideas", 1],
      ["Context for the discussion", "Keep the relevant notes and research close to the ideas they informed.", "References", 1],
      ["A shortlist to compare", "See how the most promising ideas fit the problem and your constraints.", "Shortlist", 1],
      ["A decision you can revisit", "Write down what you chose, why you chose it, and what you’ll try next.", "Decision", 1],
    ]),
  },
  {
    slug: "file-management",
    title: "Keep your work files in one place",
    shortTitle: "Files",
    headline: "Keep your work files in one place",
    subtitle: "Organize documents, presentations, PDFs, and images in folders. Link files from Google Drive and preview supported files directly in KeilHQ.",
    summary: "Organize, link, and preview work files in your workspace.",
    audience: "Teams that keep project materials in Google Drive and across other folders.",
    feature: { label: "Docs & Notes", href: "/features/docs-notes" },
    heroMockup: {
      light: `${M}/motion-folder-light.png`,
      dark: `${M}/motion-folder-dark.png`,
      alt: "Folders and their contents in KeilHQ",
    },
    theme: "champagne",
    highlights: {
      title: "Find and review the files you need",
      panels: [
        { id: "fm-hl-1", title: "Know where to look", description: "Group related materials so the team knows where to find the brief, research, or latest deck.", visualKey: "fm-step-1" },
        { id: "fm-hl-2", title: "Keep using your Drive files", description: "Link existing Google Drive files alongside new work without uploading another copy.", visualKey: "fm-step-2" },
        { id: "fm-hl-3", title: "Review files as you work", description: "Open supported previews to check what’s in a file without starting a download.", visualKey: "fm-step-4" },
      ],
    },
    howItWorks: steps("fm-step", [
      ["Organize", "Set up folders for your work", "Make folders for a project or topic, such as customer research, product docs, or launch materials."],
      ["Link", "Link files from Google Drive", "Connect Google Drive and link the files you want to access from your workspace. The originals stay in Drive."],
      ["Upload", "Add the rest of your files", "Upload the documents, PDFs, presentations, or images you want to keep with the rest of the material."],
      ["Preview", "Open a file when you need it", "Go to its folder and open the file. When a preview is available, review it directly in KeilHQ."],
    ]),
    showcase: {
      title: "Folders, file links, and previews",
      panels: [
        { id: "fm-sc-1", title: "Folders and uploads", description: "Keep uploaded files and related KeilHQ documents together by project or topic.", visualKey: "fm-step-3" },
        { id: "fm-sc-2", title: "Google Drive links", description: "Add links to existing Drive files so the team can reach the originals from the right folder.", visualKey: "fm-out-2" },
        { id: "fm-sc-3", title: "In-app file previews", description: "Check the contents of supported files while staying in your workspace.", visualKey: "fm-step-4" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: outcomes("fm-out", "Open one folder to find the files that go with the work.", [
      ["Folders your team can navigate", "Give related materials a predictable place, from early research to the final deck.", "Folders", 1],
      ["Links to the original Drive files", "Get back to the source documents already stored in Google Drive.", "Google Drive", 1],
      ["Supporting files beside your docs", "Keep uploads such as PDFs and images alongside the notes your team already uses.", "Uploads", 1],
      ["A quick look inside a file", "Use an available preview to check the contents before moving on.", "Previews", 1],
    ]),
  },

  {
    slug: "ai-updates-and-reports",
    title: "Get updates and write reports with AI",
    shortTitle: "AI updates & reports",
    headline: "Get updates and write reports with AI",
    subtitle: "Ask KeilHQ what changed across your work. Get a quick update or turn it into a project, sales, or finance report using information already in your workspace.",
    summary: "Turn workspace updates into a brief or a shareable report.",
    audience: "Team leads and founders who regularly collect project or business updates.",
    feature: { label: "AI & Intelligence", href: "/features/ai-intelligence" },
    heroMockup: {
      light: "/mockups/project-tasks-events/tasks-activity-light.png",
      dark: "/mockups/project-tasks-events/tasks-activity-dark.png",
      alt: "Project activity in KeilHQ",
    },
    theme: "ocean",
    highlights: {
      title: "Know what changed and what needs attention",
      panels: [
        { id: "work-reports-highlights-1", title: "Catch up on the work that matters", description: "Ask what moved, what’s due, and what’s still open for the period you care about.", visualKey: "work-reports-update" },
        { id: "work-reports-highlights-2", title: "Build a report from existing work", description: "Use the tasks, notes, and records your team already keeps in KeilHQ.", visualKey: "work-reports-sources" },
        { id: "work-reports-highlights-3", title: "Share an update others can read", description: "Turn the key points and next steps into a document.", visualKey: "work-reports-document" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "work-reports-step-1", label: "Choose a scope", title: "Say what you want to review", description: "Name the project, pipeline, or finance book and the period to cover.", visualKey: "work-reports-scope" },
        { id: "work-reports-step-2", label: "Get an update", title: "Ask for progress and open items", description: "Ask what changed, what’s coming up, and what needs follow-up.", visualKey: "work-reports-update" },
        { id: "work-reports-step-3", label: "Draft a report", title: "Ask AI to organize the findings", description: "Pick the audience and format, such as a weekly project update with progress, blockers, and next steps.", visualKey: "work-reports-document" },
        { id: "work-reports-step-4", label: "Review", title: "Check the details and share the report", description: "Review the source records and edit the document before sharing it.", visualKey: "work-reports-sources" },
      ],
    },
    showcase: {
      title: "Summaries and reports on request",
      panels: [
        { id: "work-reports-showcase-1", title: "Updates for a project or period", description: "Ask for a roundup of the work you want to review.", visualKey: "work-reports-scope" },
        { id: "work-reports-showcase-2", title: "Relevant workspace records", description: "Use available task, CRM, and finance information to shape the update.", visualKey: "work-reports-sources" },
        { id: "work-reports-showcase-3", title: "Editable Motion reports", description: "Turn the summary into a document the team can review and share.", visualKey: "work-reports-document" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Go from a status question to a report with clear follow-up.",
      cards: [
        { id: "work-reports-out-1", title: "A summary of what changed", description: "See progress and recent updates for the scope you chose.", badge: "Status update", colSpan: 1, visualKey: "work-reports-update" },
        { id: "work-reports-out-2", title: "A list of open items", description: "See what’s due, blocked, or waiting for a decision.", badge: "Follow-up", colSpan: 1, visualKey: "kb-out-3" },
        { id: "work-reports-out-3", title: "Records to verify the details", description: "Go back to the tasks and records behind the report.", badge: "Sources", colSpan: 1, visualKey: "work-reports-sources" },
        { id: "work-reports-out-4", title: "A report you can share", description: "Keep the finished update in an editable Motion document.", badge: "Report", colSpan: 1, visualKey: "work-reports-document" },
      ],
    },
  },

  {
    slug: "custom-ai-agents",
    title: "Build an AI agent for a specific job",
    shortTitle: "Custom AI agents",
    headline: "Build an AI agent for a specific job",
    subtitle: "Set up a personal agent for work you do often, such as competitor research. Give it a job, instructions, and the tools it needs, then call on it from chat.",
    summary: "Create a personal agent you can invoke for a recurring type of work.",
    audience: "People who regularly ask AI to do a specific kind of research or review.",
    feature: { label: "AI & Intelligence", href: "/features/ai-intelligence" },
    heroMockup: {
      light: "/mockups/dashboard/ai-websearch-light.png",
      dark: "/mockups/dashboard/ai-websearch-dark.png",
      alt: "KeilHQ AI researching on the web",
    },
    theme: "cobalt",
    highlights: {
      title: "Set up an assistant around the job",
      panels: [
        { id: "personal-agents-highlights-1", title: "Give the agent one clear responsibility", description: "Describe the kind of work it should handle and what a good result looks like.", visualKey: "personal-agents-purpose" },
        { id: "personal-agents-highlights-2", title: "Choose the tools it needs", description: "Set the tools it can use for the job, such as web research.", visualKey: "personal-agents-tools" },
        { id: "personal-agents-highlights-3", title: "Call on it when you need help", description: "Use the same agent for the next request and give it the details for that run.", visualKey: "personal-agents-result" },
      ],
    },
    howItWorks: {
      variant: "segmented",
      headline: "How it works",
      headlineAccent: "in four steps",
      tabs: [
        { id: "personal-agents-step-1", label: "Describe", title: "Describe the agent you want", description: "Tell KeilHQ AI what the agent should do, such as compare competitors’ pricing and link to sources.", visualKey: "personal-agents-purpose" },
        { id: "personal-agents-step-2", label: "Configure", title: "Review the instructions and tools", description: "Check the agent’s draft, adjust the instructions, and choose the tools it needs.", visualKey: "personal-agents-tools" },
        { id: "personal-agents-step-3", label: "Create", title: "Save your personal agent", description: "Create the agent once the job and tool choices are clear.", visualKey: "personal-agents-save" },
        { id: "personal-agents-step-4", label: "Run", title: "Mention the agent and give it a request", description: "Choose it in chat, tell it what to work on this time, and review the result.", visualKey: "personal-agents-result" },
      ],
    },
    showcase: {
      title: "Personal agents you configure and invoke",
      panels: [
        { id: "personal-agents-showcase-1", title: "Custom agent instructions", description: "Give the agent a role, a set of instructions, and a format for the result.", visualKey: "personal-agents-purpose" },
        { id: "personal-agents-showcase-2", title: "Tool selection", description: "Choose the supported tools the agent needs for the job.", visualKey: "personal-agents-tools" },
        { id: "personal-agents-showcase-3", title: "On-demand use in chat", description: "Mention the agent when you want it to work on a request.", visualKey: "personal-agents-result" },
      ],
    },
    outcomesGrid: { featured: true, spans: [4, 2, 2, 4] },
    outcomes: {
      variant: "bento",
      title: "What you get",
      description: "Keep a personal agent ready for the next time you have the same kind of work.",
      cards: [
        { id: "personal-agents-out-1", title: "A personal agent for your job", description: "Save the role and instructions so you can use them again.", badge: "Agent", colSpan: 1, visualKey: "personal-agents-save" },
        { id: "personal-agents-out-2", title: "Tools chosen for the task", description: "Give the agent the tools it needs to work within your access.", badge: "Tools", colSpan: 1, visualKey: "personal-agents-tools" },
        { id: "personal-agents-out-3", title: "A job you can request in chat", description: "Add the specific details when you call on the agent.", badge: "Request", colSpan: 1, visualKey: "personal-agents-purpose" },
        { id: "personal-agents-out-4", title: "A result you can review", description: "Read the brief or research output and check the sources it provides.", badge: "Result", colSpan: 1, visualKey: "personal-agents-result" },
      ],
    },
  },
];

export function getUseCaseBySlug(slug: string): UseCaseData | undefined {
  return USE_CASES.find((uc) => uc.slug === slug);
}
