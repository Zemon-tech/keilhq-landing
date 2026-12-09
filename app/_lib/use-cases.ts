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
  problems: VisualGridData;
  howItWorks: SegmentedShowcaseData;
  outcomes: BentoShowcaseData;
  goodToKnow: VisualGridData;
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

const steps = (id: string, rows: StepRow[]): SegmentedShowcaseData => ({
  variant: "segmented",
  headline: "How it works",
  headlineAccent: "in four steps",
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
    headline: "Every project in one place, with no more chasing updates.",
    subtitle:
      "Give each project a space for its tasks, docs, chat, and meetings, so everyone sees the plan and the status without having to ask.",
    summary: "One space per project, with the board, the brief, and the decisions together.",
    audience: "Project managers, ops leads, and founders running three or more projects at once.",
    feature: { label: "Project Management", href: "/features/task-management" },
    heroMockup: {
      light: `${T}/tasks-overviewpage-light.png`,
      dark: `${T}/tasks-overviewpage-dark.png`,
      alt: "KeilHQ project overview",
    },
    problems: grid("pm-problem", "Sound familiar?", [
      ["\u201CI can't find the latest brief.\u201D", "Keep the brief, tasks, and chat in one project space."],
      ["\u201CI keep asking for status.\u201D", "Read progress from the board instead of asking for updates."],
      ["\u201CNobody wrote down what we decided.\u201D", "Record the call and approve the tasks it proposes."],
    ]),
    howItWorks: steps("pm-step", [
      ["Create a space", "Give every project its own home", "Invite your team, set roles, and keep the board, docs, and chat for the project in one space."],
      ["Plan", "Write the brief and make the tasks", "Put the goal and owners in a Motion page, then create tasks by hand or by asking the assistant. Give each task an owner and a due date."],
      ["Work", "Move cards as work happens", "Use the board, list, or calendar. Mark what blocks what with dependencies, and sync dated tasks with Google Calendar."],
      ["Review", "Review weekly, not daily", "Record the weekly review, approve the tasks it proposes, and ask the assistant for a summary of what got done."],
    ]),
    outcomes: outcomes("pm-out", "Fewer status questions, fewer lost decisions, and a calm weekly rhythm.", [
      ["Fewer status questions", "The brief, tasks, and decisions sit together, so people stop asking where things are.", "Clarity", 2],
      ["Nothing lost after a call", "Recorded meetings turn decisions into tasks that a person approves.", "Follow-through", 1],
      ["A calm weekly rhythm", "A short review of overdue and blocked work replaces daily check-ins.", "Rhythm", 1],
      ["Works in place of", "A separate task tracker, a wiki for briefs, and status spreadsheets.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("pm-know", "Good to know", [
        ["No sprints or estimates", "Story points and velocity are not stored. Plan with due-date windows instead."],
        ["No Gantt or timesheets", "Portfolio planning tools are stronger if you need them."],
        ["Best up to about 50 people", "Larger teams will want SSO, estimates, and portfolio views that are not available today."],
      ]),
      ctaLabel: "Explore Project Management",
      ctaHref: "/features/task-management",
    },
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
      ["Summarize", "Send one weekly summary", "Ask the assistant to draft what finished and what is blocked, edit it, and share it."],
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
      light: `${C}/crm-record-overview-light.png`,
      dark: `${C}/crm-record-overview-dark.png`,
      alt: "KeilHQ client record",
    },
    problems: grid("cm-problem", "Sound familiar?", [
      ["\u201CWhat did we promise this client last month?\u201D", "Keep calls, notes, and decisions on the client record."],
      ["\u201CThe request never became a task.\u201D", "Use one intake form, and turn each request into a task."],
      ["\u201CEvery client update takes an hour.\u201D", "Draft it from done work, then edit and share."],
    ]),
    howItWorks: steps("cm-step", [
      ["Record", "Set up a Clients database", "Track contract dates, monthly value, owner, and health in one table."],
      ["Space", "Open a space for each client", "Connect it to the record so the work, docs, and meetings sit under the same name."],
      ["Capture", "Capture requests and calls", "Use one intake form, record client calls, and approve the tasks they create."],
      ["Update", "Send a weekly update", "Draft it from done work, share it as a view-only page, and see whether the client opened it."],
    ]),
    outcomes: outcomes("cm-out", "Requests, history, and updates stop depending on one person's memory.", [
      ["Nothing falls through", "Every request has one path and becomes a task within a working day.", "Reliability", 2],
      ["Easy handoffs", "A new account manager can read one page and know the client.", "Continuity", 1],
      ["Updates in minutes", "Draft from finished work instead of writing from memory.", "Time saved", 1],
      ["Works in place of", "Client spreadsheets, request threads in email, and shared update documents.", "Replaces", 2],
    ]),
    goodToKnow: {
      ...grid("cm-know", "Good to know", [
        ["No client portal", "Clients see what you share by link, or you add them as members, which uses a seat."],
        ["Email logging is manual", "Inbound email is not linked to records automatically. Log the key emails as notes."],
        ["No timesheets", "Billable hours stay in your current time tool or a spreadsheet."],
      ]),
      ctaLabel: "Explore CRM",
      ctaHref: "/features/crm",
    },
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
        ["Bookings are not CRM records", "Booking pages create calendar events only."],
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
      ["Log", "Log every touch", "Add notes, calls, and emails from the record, and set a dated next step."],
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
      ["Research", "Run research on a record", "It searches the web, fills empty fields, and adds a dated summary with its sources."],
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
        ["Contact lookups are paid", "Email and phone lookups use a paid provider and run only when you ask. Confirm billing before a large batch."],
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
      ["Ship", "Ship and close the loop", "Connect GitHub so a merged pull request completes the task, then tell the accounts that asked."],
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
      ["Fewer follow-up emails", "The summary and the tasks replace the recap message.", "Less admin", 1],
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
      ["Decide", "Mark replace, partly, or keep", "Docs, tasks, meeting notes, and a light CRM often overlap. Chat and accounting often stay."],
      ["Count", "Run the numbers per seat", "KeilHQ is priced per seat for everyone, so count the whole team against what you would cancel."],
      ["Pilot", "Pilot, run in parallel, then cancel", "Move one workflow, keep the old tool read-only for two weeks, and cancel at renewal."],
    ]),
    outcomes: outcomes("tc-out", "Fewer logins and fewer copy-paste steps first. Savings follow when the math works.", [
      ["Fewer logins", "One place to look instead of six.", "Simplicity", 2],
      ["Less copy and paste", "A decision, a task, and a deal no longer get typed into three tools.", "Efficiency", 1],
      ["A clearer bill", "Savings appear when the tools you cancel cost more per seat than KeilHQ does.", "Cost", 1],
      ["Works in place of", "A wiki and a tracker, a meeting-notes tool, and a light CRM.", "Replaces", 2],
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
];

export function getUseCaseBySlug(slug: string): UseCaseData | undefined {
  return USE_CASES.find((uc) => uc.slug === slug);
}
