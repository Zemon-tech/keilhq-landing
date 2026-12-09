/**
 * Content for every use case card's faux UI. Keys are card ids from
 * `app/_lib/use-cases.ts`: `<page>-problem-N`, `<page>-step-N`,
 * `<page>-out-N`, `<page>-know-N`. Keep each spec small enough to fit a
 * 230px card stage (about 4 rows).
 */

export type Tone = "ok" | "warn" | "bad" | "info" | "mute";

export type IconName =
  | "alert"
  | "calendar"
  | "clock"
  | "file"
  | "folder"
  | "git"
  | "globe"
  | "link"
  | "lock"
  | "mail"
  | "chat"
  | "mic"
  | "plug"
  | "receipt"
  | "shield"
  | "spark"
  | "users";

export type VisualSpec =
  | { t: "list"; title: string; icon?: IconName; right?: string; rows: [string, string?, Tone?][]; foot?: string }
  | { t: "board"; cols: [string, [string, Tone?][]][]; foot?: string }
  | { t: "thread"; title: string; msgs: [string, string][]; note?: string }
  | { t: "form"; title: string; fields: [string, string][]; cta: string }
  | { t: "ask"; q: string; a: string; chips: string[]; foot?: string }
  | { t: "approve"; title: string; items: [string, string][]; cta: string }
  | { t: "check"; title: string; right?: string; items: [string, boolean][] }
  | { t: "stats"; title?: string; tiles: [string, string][]; rows?: [string, string, Tone?][] }
  | { t: "table"; cols: string[]; rows: string[][] }
  | { t: "limit"; icon: IconName; title: string; note: string; use: string };

const limit = (icon: IconName, title: string, note: string, use: string): VisualSpec => ({
  t: "limit",
  icon,
  title,
  note,
  use,
});

const replaces = (items: string[]): VisualSpec => ({
  t: "list",
  title: "Works in place of",
  icon: "plug",
  rows: items.map((i): [string, string, Tone] => [i, "Replaced", "ok"]),
});

export const USE_CASE_VISUAL_DATA: Record<string, VisualSpec> = {
  // ── 1. Projects ──────────────────────────────────────────────────────────
  "pm-problem-1": { t: "thread", title: "# launch-project", msgs: [["Sam", "Where is the latest brief?"], ["Priya", "Drive? Or the old wiki page?"], ["Sam", "I found three versions"]], note: "No single source" },
  "pm-problem-2": { t: "thread", title: "# redesign", msgs: [["Maya", "Status on the redesign?"], ["Dev", "Almost done"], ["Maya", "Which part? It is due Friday"]], note: "Asking again tomorrow" },
  "pm-problem-3": { t: "check", title: "Client call notes", right: "Nothing saved", items: [["Decisions written down", false], ["Owners assigned", false], ["Tasks created", false]] },
  "pm-step-1": { t: "list", title: "Spaces", icon: "folder", rows: [["Website redesign", "Space", "ok"], ["Q4 launch", "Space", "ok"], ["Client onboarding", "Space", "ok"]], foot: "+ New space" },
  "pm-step-2": { t: "ask", q: "Create tasks from this project brief", a: "Drafted 5 tasks from the launch brief, each with an owner and a due date.", chips: ["Launch brief", "5 tasks"], foot: "Review and create" },
  "pm-step-3": { t: "board", cols: [["To do", [["Design review"], ["Copy edits"]]], ["In progress", [["Landing page", "info"], ["API keys", "warn"]]], ["Done", [["Brand assets", "ok"]]]], foot: "API keys is blocked by sign-off" },
  "pm-step-4": { t: "approve", title: "Weekly review", items: [["Send revised quote", "Priya, Fri"], ["Fix checkout bug", "Dev, Thu"]], cta: "Approve 2 tasks" },
  "pm-out-1": { t: "stats", tiles: [["Done this week", "12"], ["In progress", "7"], ["Blocked", "1"]], rows: [["Website redesign", "On track", "ok"]] },
  "pm-out-2": { t: "list", title: "Call summary", icon: "mic", rows: [["Ship the redesign Friday", "Decision", "ok"], ["Update pricing page", "Maya", "info"], ["Send the recap", "Sam", "info"]] },
  "pm-out-3": { t: "check", title: "Weekly review", right: "Friday", items: [["Overdue tasks reviewed", true], ["Blocked work cleared", true], ["Next week planned", false]] },
  "pm-out-4": replaces(["Task tracker", "Wiki for briefs", "Status spreadsheets"]),
  "pm-know-1": limit("clock", "Sprints and estimates", "Not stored", "Plan by due-date windows"),
  "pm-know-2": limit("calendar", "Gantt and timesheets", "Not available", "Use a portfolio tool"),
  "pm-know-3": limit("lock", "SSO and SCIM", "Not available today", "Best up to about 50 people"),

  // ── 2. Team progress ─────────────────────────────────────────────────────
  "tp-problem-1": { t: "list", title: "Status update draft", icon: "file", rows: [["Pull tasks from the tracker", "Copy", "mute"], ["Check GitHub pull requests", "Copy", "mute"], ["Ask Dev for an update", "Waiting", "warn"]], foot: "Assembled by hand every week" },
  "tp-problem-2": { t: "list", title: "Team workload", icon: "users", rows: [["Maya", "?", "mute"], ["Dev", "?", "mute"], ["Priya", "?", "mute"]], foot: "Nobody can say who has room" },
  "tp-problem-3": { t: "thread", title: "Thursday sync", msgs: [["Lead", "Round the table: any updates?"], ["Dev", "Same as on the board"], ["Maya", "Nothing new from me"]], note: "A meeting to read out progress" },
  "tp-step-1": { t: "check", title: "Definition of done", items: [["Pull request merged", true], ["Reviewer approved", true], ["Owner and due date set", true]] },
  "tp-step-2": { t: "list", title: "Saved views", icon: "folder", rows: [["Due this week", "9", "info"], ["Overdue", "2", "bad"], ["Blocked", "1", "warn"], ["No owner or date", "0", "ok"]] },
  "tp-step-3": { t: "list", title: "Task AUTH-42", icon: "git", rows: [["Pull request #318 opened", "In review", "info"], ["Pull request #318 merged", "Completed", "ok"]], foot: "Status followed the code" },
  "tp-step-4": { t: "ask", q: "Write a brief summary of what the team accomplished this week", a: "Finished 12 tasks across 3 projects. One item is blocked: API key sign-off.", chips: ["12 done", "1 blocked"], foot: "Edit and share" },
  "tp-out-1": { t: "stats", tiles: [["Done", "12"], ["In review", "3"], ["Blocked", "1"]], rows: [["Weekly digest", "Draft ready", "ok"]] },
  "tp-out-2": { t: "list", title: "Blocked and overdue", icon: "alert", rows: [["Release sign-off", "Waiting on QA", "warn"], ["Invoice follow-up", "3 days overdue", "bad"]] },
  "tp-out-3": { t: "list", title: "This week", icon: "calendar", rows: [["Thursday status sync", "Removed", "mute"], ["Weekly review", "Kept", "ok"]] },
  "tp-out-4": replaces(["Status spreadsheets", "Weekly update emails", "Manual progress reports"]),
  "tp-know-1": limit("alert", "Velocity and heatmaps", "Not available", "Use counts, dates, and WIP"),
  "tp-know-2": limit("file", "Cycle time reports", "Not built in", "Export and use a sheet"),
  "tp-know-3": limit("spark", "AI weekly summary", "Reads what is in tasks", "A lead edits it first"),

  // ── 3. Clients ───────────────────────────────────────────────────────────
  "cm-problem-1": { t: "thread", title: "Client check-in", msgs: [["Account manager", "What did we promise Northstar in June?"], ["Designer", "Email? Or the sheet?"], ["Account manager", "Still looking"]], note: "History in three places" },
  "cm-problem-2": { t: "list", title: "Inbox", icon: "mail", rows: [["Northstar: can you add a banner?", "Unread", "warn"], ["Re: Q3 scope", "Read", "mute"]], foot: "No task was created" },
  "cm-problem-3": { t: "list", title: "Client update", icon: "file", rows: [["Gather the done work", "Step 1", "mute"], ["Write the recap", "Step 2", "mute"], ["Format and send", "Late", "bad"]], foot: "Rebuilt by hand every week" },
  "cm-step-1": { t: "table", cols: ["Client", "Owner", "Renewal", "Health"], rows: [["Northstar", "Maya", "Mar 14", "Good"], ["Verve", "Dev", "Jun 2", "At risk"], ["Acme", "Priya", "Sep 9", "Good"]] },
  "cm-step-2": { t: "list", title: "Client spaces", icon: "folder", rows: [["Northstar", "Linked to record", "ok"], ["Verve", "Linked to record", "ok"], ["Acme", "Linked to record", "ok"]], foot: "Connect Space on each record" },
  "cm-step-3": { t: "form", title: "Client request", fields: [["Client", "Northstar"], ["Request", "Add a promo banner"], ["Due", "Friday"]], cta: "Submit request" },
  "cm-step-4": { t: "ask", q: "Draft this week's client update", a: "3 tasks shipped, homepage review on Thursday, next up is the banner design.", chips: ["View-only page", "Opened twice"], foot: "Edit and share" },
  "cm-out-1": { t: "check", title: "Request path", right: "Same day", items: [["Form submitted", true], ["Task created", true], ["Owner assigned", true]] },
  "cm-out-2": { t: "list", title: "Northstar record", icon: "users", rows: [["Owner", "Maya"], ["Renewal", "Mar 14"], ["Last call", "Notes saved", "ok"]], foot: "A new manager reads it in minutes" },
  "cm-out-3": { t: "ask", q: "Draft the weekly client update", a: "Ready to review: 3 tasks shipped and 1 in review.", chips: ["From done tasks"], foot: "Edit and send" },
  "cm-out-4": replaces(["Client spreadsheets", "Email request threads", "Shared update documents"]),
  "cm-know-1": limit("users", "Client portal", "Not available", "Share by link or add as member"),
  "cm-know-2": limit("mail", "Inbound email linking", "Not automatic", "Log key emails as notes"),
  "cm-know-3": limit("clock", "Timesheets", "Not included", "Keep hours in a time tool"),

  // ── 4. Onboarding ────────────────────────────────────────────────────────
  "co-problem-1": { t: "list", title: "Deal closed", icon: "file", rows: [["Acme signed", "Won", "ok"], ["Kickoff date", "?", "mute"], ["Access received", "?", "mute"]], foot: "Two weeks later, still waiting" },
  "co-problem-2": { t: "list", title: "Onboarding emails", icon: "mail", rows: [["Re: logins?", "Thread 1", "mute"], ["Re: brand assets", "Thread 2", "mute"], ["Re: kickoff time", "Thread 3", "mute"]], foot: "A new set for every client" },
  "co-problem-3": { t: "list", title: "Waiting on", icon: "clock", rows: [["Acme", "Us or them?", "mute"], ["Verve", "Us or them?", "mute"], ["Northstar", "Us or them?", "mute"]] },
  "co-step-1": { t: "board", cols: [["Signed", [["Acme"]]], ["Access collected", [["Verve"]]], ["Kickoff booked", [["Northstar", "ok"]]]], foot: "Handed to delivery comes next" },
  "co-step-2": { t: "list", title: "Add to onboarding", icon: "folder", rows: [["Acme record", "Added to list", "ok"], ["Client space", "Connected", "ok"]], foot: "Two clicks and a checklist" },
  "co-step-3": { t: "form", title: "Client intake", fields: [["Brand assets", "Uploaded"], ["Primary contact", "Maya Rao"], ["Kickoff slot", "Tuesday 11:00"]], cta: "Send" },
  "co-step-4": { t: "approve", title: "Kickoff call", items: [["Set up the shared channel", "Priya"], ["Share the access doc", "Dev"]], cta: "Approve 2 tasks" },
  "co-out-1": { t: "check", title: "Onboarding checklist", items: [["Intake form sent", true], ["Access collected", true], ["Kickoff booked", false], ["Tasks created", false]] },
  "co-out-2": { t: "board", cols: [["Signed", [["Verve", "warn"]]], ["Kickoff booked", [["Acme", "ok"]]]], foot: "Verve has waited longest" },
  "co-out-3": { t: "list", title: "Lists", icon: "folder", rows: [["Clients - Onboarding", "Active", "ok"], ["Renewals", "Active", "ok"], ["Partner onboarding", "Active", "ok"]] },
  "co-out-4": replaces(["Onboarding email threads", "Checklist documents", "Onboarding spreadsheets"]),
  "co-know-1": limit("alert", "Closed Won trigger", "Does not start onboarding", "Add the record by hand"),
  "co-know-2": limit("calendar", "Booking page", "Creates a calendar event", "Tick the stage by hand"),
  "co-know-3": limit("lock", "Forms on a phone", "Desktop-only screen", "Test on a phone first"),

  // ── 5. Lead generation ───────────────────────────────────────────────────
  "lg-problem-1": { t: "list", title: "Meta lead ads", icon: "plug", rows: [["Priya S.", "3 days old", "warn"], ["Rahul K.", "3 days old", "warn"]], foot: "Sitting in the ad platform" },
  "lg-problem-2": { t: "table", cols: ["Campaign", "Won revenue"], rows: [["Spring promo", "?"], ["Webinar", "?"], ["Referral", "?"]] },
  "lg-problem-3": { t: "list", title: "Prospecting week", icon: "globe", rows: [["Search company sites", "Mon", "mute"], ["Copy into a sheet", "Tue", "mute"], ["Check emails", "Wed", "mute"]], foot: "It takes the whole week" },
  "lg-step-1": { t: "table", cols: ["Field", "Type"], rows: [["Source", "Select"], ["Owner", "Person"], ["Status", "Select"], ["Next step date", "Date"]] },
  "lg-step-2": { t: "list", title: "Channels", icon: "plug", rows: [["Web form", "Embedded", "ok"], ["Meta lead ads", "Connected", "ok"], ["WhatsApp", "Connected", "ok"], ["Tally", "Webhook", "info"]] },
  "lg-step-3": { t: "list", title: "Duplicate review", icon: "users", rows: [["Priya S. and Priya Sharma", "Likely match", "warn"], ["rahul@acme.com", "Merged", "ok"]], foot: "You decide the close ones" },
  "lg-step-4": { t: "ask", q: "Find 20 companies matching our ideal customer", a: "Found 20 B2B software teams of 20 to 100 people. They are added after you approve.", chips: ["Live web search", "20 records"], foot: "Approve batch" },
  "lg-out-1": { t: "list", title: "New leads", icon: "users", rows: [["Priya S.", "Owner: Maya", "ok"], ["Rahul K.", "Owner: Dev", "ok"]], foot: "Owner and next step set on arrival" },
  "lg-out-2": { t: "table", cols: ["Source", "Leads", "Won"], rows: [["Web form", "24", "3"], ["Meta ad", "31", "2"], ["Referral", "9", "4"]] },
  "lg-out-3": { t: "ask", q: "Find companies like our best customers", a: "12 matches. Sources are saved on each record for you to check.", chips: ["Sources saved"], foot: "Review and approve" },
  "lg-out-4": replaces(["Lead spreadsheets", "Ad platform copy and paste", "A separate form tool"]),
  "lg-know-1": limit("mail", "Email sequences", "Not included", "A person sends every message"),
  "lg-know-2": limit("calendar", "Booking requests", "Calendar events only", "Add the lead by hand"),
  "lg-know-3": limit("lock", "Forms on a phone", "Desktop-only screen", "Test links before ads"),

  // ── 6. Pipeline ──────────────────────────────────────────────────────────
  "crm-problem-1": { t: "list", title: "Proposal sent", icon: "file", rows: [["Acme", "? days", "mute"], ["Verve", "? days", "mute"]], foot: "Nobody knows how long" },
  "crm-problem-2": { t: "thread", title: "Before the Acme call", msgs: [["Rep", "What did we last say to them?"], ["Founder", "Check email? I forget"]], note: "No history on the deal" },
  "crm-problem-3": { t: "list", title: "Heavy CRM", icon: "alert", rows: [["Too many required fields", "Skipped", "warn"], ["Updated once a month", "Stale", "bad"]] },
  "crm-step-1": { t: "board", cols: [["Lead", [["Acme"]]], ["Qualified", [["Verve"]]], ["Proposal sent", [["Northstar", "info"]]]] },
  "crm-step-2": { t: "list", title: "Acme activity", icon: "chat", rows: [["Call logged", "Today", "info"], ["Email sent from the record", "Yesterday", "mute"], ["Next step: send proposal", "Fri", "warn"]] },
  "crm-step-3": { t: "ask", q: "Prep me for my Acme call", a: "Last touch was the demo on Tuesday. Open question: security review. Suggested pitch is ready.", chips: ["Record history", "Last 3 touches"], foot: "Record the call next" },
  "crm-step-4": { t: "list", title: "Stalled view", icon: "alert", rows: [["Acme", "14 days in Proposal", "warn"], ["Verve", "11 days in Proposal", "warn"]], foot: "Each needs a dated next step" },
  "crm-out-1": { t: "check", title: "Next steps", items: [["Acme: send proposal, Fri", true], ["Verve: book demo, Mon", true], ["Northstar: no date set", false]] },
  "crm-out-2": { t: "list", title: "Account history", icon: "users", rows: [["Demo call", "Notes saved", "ok"], ["Email sent", "Logged", "ok"], ["Rep changed", "History kept", "info"]] },
  "crm-out-3": { t: "stats", title: "Value by stage", tiles: [["Lead", "$12k"], ["Qualified", "$38k"], ["Proposal", "$54k"]] },
  "crm-out-4": replaces(["Spreadsheet pipeline", "Heavy CRM nobody updates"]),
  "crm-know-1": limit("alert", "Forecasting and scoring", "Not included", "Sum value, weight in a sheet"),
  "crm-know-2": limit("plug", "Sync to other CRMs", "Not available", "Import open deals from CSV"),
  "crm-know-3": limit("users", "Large sales teams", "Built for small teams", "Over about 10 sellers, go deeper"),

  // ── 7. Lead research ─────────────────────────────────────────────────────
  "le-problem-1": { t: "list", title: "Morning research", icon: "globe", rows: [["Open LinkedIn", "Tab 1", "mute"], ["Open the company site", "Tab 2", "mute"], ["Search the news", "Tab 3", "mute"]], foot: "Before writing one email" },
  "le-problem-2": { t: "table", cols: ["Company", "Industry", "Size"], rows: [["Acme", "-", "-"], ["Verve", "-", "-"], ["Northstar", "-", "-"]] },
  "le-problem-3": { t: "thread", title: "First email", msgs: [["Draft", "Hi, we help companies like yours grow"], ["Reply", "(no reply)"]], note: "Generic, so ignored" },
  "le-step-1": { t: "table", cols: ["Field", "State"], rows: [["Industry", "Empty"], ["Size band", "Empty"], ["Website", "Empty"], ["Key people", "Empty"]] },
  "le-step-2": { t: "list", title: "Research brief", icon: "file", rows: [["Good fit", "B2B software, 20 to 200 people"], ["Look for", "Funding, team, recent news"]] },
  "le-step-3": { t: "ask", q: "Research acme.com", a: "B2B logistics software, about 80 people, raised a seed round last year. Sources are saved with a date.", chips: ["3 sources", "Dated"], foot: "Empty fields filled in" },
  "le-step-4": { t: "form", title: "Contact lookup", fields: [["Person", "Head of Operations"], ["Company", "acme.com"]], cta: "Find work email" },
  "le-out-1": { t: "list", title: "Research summary", icon: "file", rows: [["Founded 2019", "Source: company site", "info"], ["Raised a seed round", "Source: news", "info"]] },
  "le-out-2": { t: "ask", q: "Draft a first message to Acme", a: "Mentions their new warehouse launch and links it to your tracking feature.", chips: ["Uses the research"], foot: "Edit and send" },
  "le-out-3": { t: "table", cols: ["Company", "Industry", "Size"], rows: [["Acme", "Logistics", "80"], ["Verve", "Retail", "45"], ["Northstar", "Media", "20"]] },
  "le-out-4": replaces(["Manual LinkedIn research", "Enrichment spreadsheets"]),
  "le-know-1": limit("receipt", "Email and phone lookups", "Paid, on request only", "Confirm billing first"),
  "le-know-2": limit("spark", "AI summaries", "Can be wrong", "A person checks them"),
  "le-know-3": limit("lock", "Public contact data", "Still personal data", "Check rules in your markets"),

  // ── 8. Product development ───────────────────────────────────────────────
  "pd-problem-1": { t: "thread", title: "# feedback", msgs: [["Sales", "A big customer wants CSV export"], ["Support", "Three others asked for dark mode"], ["PM", "Who is the biggest?"]], note: "The loudest voice wins" },
  "pd-problem-2": { t: "thread", title: "# build", msgs: [["Engineer", "The spec says export all, the ticket says one"], ["PM", "Which one is right?"]], note: "Spec and ticket disagree" },
  "pd-problem-3": { t: "list", title: "CSV export", icon: "git", rows: [["Feature shipped", "Done", "ok"], ["Customers told", "No", "bad"]] },
  "pd-step-1": { t: "form", title: "Feature request", fields: [["Account", "Acme"], ["Problem", "Cannot export billing history"], ["Source link", "Discovery call"]], cta: "Submit" },
  "pd-step-2": { t: "board", cols: [["New", [["CSV export"]]], ["Planned", [["Dark mode", "info"]]], ["Merged", [["Export to PDF", "mute"]]]] },
  "pd-step-3": { t: "list", title: "Spec: billing export", icon: "file", rows: [["Problem", "Cannot export history"], ["Evidence", "3 accounts"], ["Linked task", "ENG-88", "info"]] },
  "pd-step-4": { t: "list", title: "Release", icon: "git", rows: [["Pull request #204 merged", "Task complete", "ok"], ["Requests marked Shipped", "3 accounts", "ok"], ["Release notes", "Drafted", "info"]] },
  "pd-out-1": { t: "table", cols: ["Request", "Accounts"], rows: [["CSV export", "Acme, Verve, Northstar"], ["Dark mode", "Orbit"]] },
  "pd-out-2": { t: "list", title: "ENG-88", icon: "git", rows: [["Spec", "Linked", "ok"], ["Pull request", "#204", "info"], ["Status", "In review", "warn"]] },
  "pd-out-3": { t: "list", title: "Notify accounts", icon: "mail", rows: [["Acme", "CSV export shipped", "ok"], ["Verve", "CSV export shipped", "ok"]] },
  "pd-out-4": replaces(["Feedback scattered in Slack", "A separate request tracker", "Specs nobody opens"]),
  "pd-know-1": limit("calendar", "Roadmap and scoring views", "Not available", "A Planned list and a page"),
  "pd-know-2": limit("git", "GitLab and Bitbucket", "Not supported", "GitHub only"),
  "pd-know-3": limit("alert", "Unnamed pull requests", "Create noise tasks", "Agree a naming rule first"),

  // ── 9. Engineer and agent tracking ───────────────────────────────────────
  "ea-problem-1": { t: "list", title: "Agent session", icon: "git", rows: [["Edited several files", "No notes", "mute"], ["Changed the auth flow", "Why?", "warn"]], foot: "No record of why" },
  "ea-problem-2": { t: "list", title: "AUTH-42", icon: "alert", rows: [["Status", "To do", "mute"], ["Last update", "3 weeks ago", "bad"]], foot: "Work finished, ticket stale" },
  "ea-problem-3": { t: "stats", title: "Delivery", tiles: [["AI usage", "High"], ["PRs merged", "Flat"], ["Reopened", "Up"]] },
  "ea-step-1": { t: "form", title: "Agent API token", fields: [["Name", "maya-laptop"], ["Lifetime", "90 days"]], cta: "Create token" },
  "ea-step-2": { t: "list", title: "Repo templates", icon: "folder", rows: [["mcp.json", "Settings", "ok"], ["keil-task-sync.md", "Steering", "ok"], ["keil-task-sync.json", "Hook", "ok"]] },
  "ea-step-3": { t: "list", title: "Activity", icon: "chat", rows: [["via agent", "Started rate-limit fix", "info"], ["via agent", "Tests pass, one flaky", "info"], ["via agent", "Summary updated", "info"]] },
  "ea-step-4": { t: "approve", title: "Mark done?", items: [["AUTH-42 Rate limit fix", "PR #318 merged"]], cta: "Confirm done" },
  "ea-out-1": { t: "list", title: "Task activity", icon: "chat", rows: [["via agent", "Added retry logic", "info"], ["Maya", "Reviewed, one comment", "mute"]], foot: "Beside the pull request" },
  "ea-out-2": { t: "list", title: "AUTH-42", icon: "file", rows: [["Summary", "Current", "ok"], ["Notes since morning", "4", "info"]] },
  "ea-out-3": { t: "check", title: "Controls", items: [["Token limited to one organisation", true], ["Done needs a confirmation", true], ["No delete or reassign", true]] },
  "ea-out-4": replaces(["Manual ticket updates", "Chasing developers for status"]),
  "ea-know-1": limit("file", "Motion pages and CRM", "Not exposed", "MCP covers tasks only"),
  "ea-know-2": limit("lock", "Personal organisation", "Hides the Activity tab", "Use a company organisation"),
  "ea-know-3": limit("plug", "Other agents", "Templates for two", "Kiro and Antigravity"),

  // ── 10. Meetings ─────────────────────────────────────────────────────────
  "mc-problem-1": { t: "check", title: "Meeting notes", right: "Nothing saved", items: [["Decisions written down", false], ["Owners assigned", false], ["Tasks created", false]] },
  "mc-problem-2": { t: "list", title: "Notes emails", icon: "mail", rows: [["Recap: Thursday sync", "Unread", "mute"], ["Recap: client review", "Unread", "mute"]] },
  "mc-problem-3": { t: "thread", title: "Transcript", msgs: [["Maya", "Hum kal tak share kar denge, okay?"], ["Tool", "\"hum call tag share kar den\""]], note: "Mixed-language calls garbled" },
  "mc-step-1": { t: "list", title: "Which meetings", icon: "calendar", rows: [["Weekly planning", "Record", "ok"], ["Client reviews", "Record", "ok"], ["One-to-ones", "Skip", "mute"]], foot: "Add one line of consent to the invite" },
  "mc-step-2": { t: "list", title: "Recorder", icon: "mic", rows: [["Record in the browser", "No bot joins", "ok"], ["Upload a file", "Zoom or Teams", "info"]] },
  "mc-step-3": { t: "list", title: "Summary", icon: "file", rows: [["Ship Friday", "Decision", "ok"], ["API key sign-off", "Blocker", "warn"], ["Pricing tier?", "Open question", "info"]] },
  "mc-step-4": { t: "approve", title: "Proposed from the call", items: [["Create task: update pricing page", "Maya, Fri"], ["Update contact: Acme", "Role changed"], ["Create task: send recap", "Sam"]], cta: "Approve batch" },
  "mc-out-1": { t: "list", title: "After the call", icon: "mic", rows: [["Summary", "Ready", "ok"], ["Tasks created", "3", "ok"]], foot: "Done before the next meeting" },
  "mc-out-2": { t: "ask", q: "What did we decide about pricing in June?", a: "Ship the Pro tier in July. Source: pricing review, June 12.", chips: ["Source linked"] },
  "mc-out-3": { t: "check", title: "Follow-up", items: [["Summary shared", true], ["Tasks owned", true], ["Recap email needed", false]] },
  "mc-out-4": replaces(["Meeting-bot note takers", "Follow-up recap emails", "Typing action items by hand"]),
  "mc-know-1": limit("mic", "Zoom and Teams desktop", "Not captured", "Upload the recording"),
  "mc-know-2": limit("clock", "Live transcription", "Runs after you stop", "Review after the call"),
  "mc-know-3": limit("receipt", "Recording minutes", "Limited per seat", "Check your plan quota"),

  // ── 11. Skills and agents ────────────────────────────────────────────────
  "in-problem-1": { t: "thread", title: "Two prompts", msgs: [["Maya", "Write release notes, short and friendly"], ["Dev", "Write release notes, detailed and technical"]], note: "Same job, two results" },
  "in-problem-2": { t: "list", title: "Our best process", icon: "users", rows: [["Weekly client brief", "Only Priya knows", "warn"], ["House style", "In her head", "warn"]] },
  "in-problem-3": { t: "thread", title: "AI chat", msgs: [["You", "Use our format: three sections, no jargon..."], ["You", "(pasting the format again)"]], note: "Explaining it every time" },
  "in-step-1": { t: "list", title: "Weekly processes", icon: "calendar", rows: [["Release notes", "Weekly", "ok"], ["Discovery call prep", "Weekly", "info"], ["Client update", "Weekly", "info"]] },
  "in-step-2": { t: "list", title: "Skill: write-release-notes", icon: "file", rows: [["Use when", "A release ships"], ["Steps", "Collect done tasks"], ["Output", "Three short sections"]] },
  "in-step-3": { t: "ask", q: "@write-release-notes this week", a: "Three sections: New, Improved, and Fixed, built from 6 done tasks.", chips: ["Skill applied"], foot: "Edit and post" },
  "in-step-4": { t: "form", title: "New personal agent", fields: [["Name", "Pipeline Agent"], ["Tools", "Search deals (read only)"]], cta: "Create agent" },
  "in-out-1": { t: "list", title: "Same format for everyone", icon: "users", rows: [["Maya", "House style", "ok"], ["Dev", "House style", "ok"]] },
  "in-out-2": { t: "list", title: "A new hire, day one", icon: "users", rows: [["@write-release-notes", "Works", "ok"], ["@prep-discovery-call", "Works", "ok"]] },
  "in-out-3": { t: "approve", title: "Agent wants to", items: [["Update 3 deals", "Pipeline stage"], ["Send a follow-up email", "To Acme"]], cta: "Approve" },
  "in-out-4": replaces(["Prompt libraries kept in docs", "Copy-pasted prompts"]),
  "in-know-1": limit("clock", "Scheduled runs", "Not available", "Agents run when asked"),
  "in-know-2": limit("users", "Sharing agents", "Personal only", "Share skills instead"),
  "in-know-3": limit("lock", "Skill contents", "Readable by every member", "Never store secrets"),

  // ── 12. Shared context ───────────────────────────────────────────────────
  "kb-problem-1": { t: "thread", title: "# general", msgs: [["Sam", "Why did we change pricing?"], ["Priya", "Ask Maya, she was on the call"]], note: "The context is in one head" },
  "kb-problem-2": { t: "thread", title: "AI chat", msgs: [["You", "Background: we sell to small agencies..."], ["You", "Context: our ideal customer is..."]], note: "Pasting it every time" },
  "kb-problem-3": { t: "list", title: "The build", icon: "alert", rows: [["Assumption: users want X", "Never checked", "bad"], ["Reason for the decision", "Not written", "bad"]] },
  "kb-step-1": { t: "table", cols: ["Information", "Lives in"], rows: [["Specs and decisions", "Motion"], ["Work", "Tasks"], ["Customers", "CRM"], ["Code", "GitHub"]] },
  "kb-step-2": { t: "list", title: "Folders", icon: "folder", rows: [["00 Brief"], ["10 Specs"], ["20 Meetings"], ["30 Decisions"], ["90 Archive"]] },
  "kb-step-3": { t: "list", title: "Task ENG-88", icon: "link", rows: [["Spec", "Billing export", "info"], ["Meeting", "Discovery call", "info"], ["Pull request", "#204", "info"]] },
  "kb-step-4": { t: "ask", q: "Why did we change the pricing model in June?", a: "To simplify tiers after the June 12 review. Sources are linked below.", chips: ["Pricing review", "Task PRC-12"] },
  "kb-out-1": { t: "list", title: "Cmd+K: pricing", icon: "spark", rows: [["Pricing review", "Meeting", "info"], ["PRC-12 Update tiers", "Task", "info"], ["Pricing spec", "Page", "info"]] },
  "kb-out-2": { t: "list", title: "New joiner reading list", icon: "file", rows: [["How we work", "Page"], ["Current specs", "Folder"], ["Last 10 decisions", "Folder"]] },
  "kb-out-3": { t: "ask", q: "What is blocking the launch?", a: "Two tasks are blocked, ENG-88 and the API key sign-off.", chips: ["Cited from your work"] },
  "kb-out-4": replaces(["A wiki nobody updates", "Decisions buried in chat", "Pasting context into AI chats"]),
  "kb-know-1": limit("chat", "Chat history", "Not indexed", "Decide in a page"),
  "kb-know-2": limit("plug", "Outside coding agents", "Read tasks only", "Put context in the task"),
  "kb-know-3": limit("clock", "Stale pages", "Go out of date", "Give each an owner"),

  // ── 13. Finance ──────────────────────────────────────────────────────────
  "fin-problem-1": { t: "list", title: "Billing", icon: "receipt", rows: [["Project delivered", "Mar 28", "ok"], ["Invoice sent", "Apr 22", "bad"]], foot: "Almost a month later" },
  "fin-problem-2": { t: "list", title: "Invoices", icon: "receipt", rows: [["INV-102", "Overdue?", "mute"], ["INV-103", "Paid?", "mute"], ["INV-104", "Sent?", "mute"]], foot: "No clear list" },
  "fin-problem-3": { t: "list", title: "Monthly retainer", icon: "receipt", rows: [["Copy last month's invoice", "Step 1", "mute"], ["Fix the dates", "Step 2", "mute"], ["Send it by hand", "Step 3", "mute"]] },
  "fin-step-1": { t: "form", title: "New finance book", fields: [["Name", "Northstar Studio"], ["Currency", "INR"], ["Template", "Modern"]], cta: "Create book" },
  "fin-step-2": { t: "list", title: "Northstar space", icon: "folder", rows: [["Tasks", "12", "info"], ["Finance book", "Linked", "ok"]], foot: "Delivery and finance share a record" },
  "fin-step-3": { t: "list", title: "Invoice INR 48,000", icon: "receipt", rows: [["Trigger", "Milestone done", "ok"], ["Status", "Sent as PDF", "ok"], ["Due", "Net 15"]] },
  "fin-step-4": { t: "list", title: "Reconcile", icon: "receipt", rows: [["INV-102 paid", "Matched", "ok"], ["Bank line: NEFT 48,000", "Matched", "ok"], ["Bank line: UPI 5,000", "Unmatched", "warn"]] },
  "fin-out-1": { t: "list", title: "Invoice timing", icon: "receipt", rows: [["Milestone done", "Mar 28", "ok"], ["Invoice sent", "Mar 28", "ok"]], foot: "Same day" },
  "fin-out-2": { t: "table", cols: ["Invoice", "Status"], rows: [["INV-102", "Overdue"], ["INV-104", "Sent"], ["INV-101", "Paid"]] },
  "fin-out-3": { t: "stats", title: "Cash", tiles: [["Income", "48k"], ["Spend", "31k"], ["Runway", "9 mo"]] },
  "fin-out-4": replaces(["Invoice templates in documents", "Billing spreadsheets"]),
  "fin-know-1": limit("link", "Online payment link", "Not on invoices", "Record payments by hand"),
  "fin-know-2": limit("users", "Customer details", "Typed in, not pulled", "Copy from the record"),
  "fin-know-3": limit("receipt", "Accounting", "Not included", "Tax and payroll stay elsewhere"),

  // ── 14. Tool consolidation ───────────────────────────────────────────────
  "tc-problem-1": { t: "table", cols: ["Tool", "Seats"], rows: [["Wiki", "8"], ["Tracker", "8"], ["Meeting notes", "4"], ["CRM", "3"]] },
  "tc-problem-2": { t: "table", cols: ["Tool", "Last used"], rows: [["Old notes app", "?"], ["Spare CRM seats", "?"], ["Second tracker", "?"]] },
  "tc-problem-3": { t: "list", title: "New hire logins", icon: "lock", rows: [["Chat"], ["Wiki"], ["Tracker"], ["CRM"], ["Notes tool"]] },
  "tc-step-1": { t: "table", cols: ["Tool", "Owner", "Cost"], rows: [["Wiki", "Maya", "Monthly"], ["Tracker", "Dev", "Monthly"], ["Notes tool", "Sam", "Monthly"]] },
  "tc-step-2": { t: "list", title: "Decide", icon: "plug", rows: [["Wiki and tracker", "Replace", "ok"], ["Meeting notes", "Replace", "ok"], ["Chat", "Keep", "mute"], ["Accounting", "Keep", "mute"]] },
  "tc-step-3": { t: "stats", title: "Per seat", tiles: [["Tools replaced", "3"], ["Seats", "8"]], rows: [["Compare per seat", "Use your numbers", "info"]] },
  "tc-step-4": { t: "check", title: "Pilot plan", items: [["One workflow, one team", true], ["Parallel run, two weeks", true], ["Old tool read-only", false], ["Cancel at renewal", false]] },
  "tc-out-1": { t: "list", title: "Logins", icon: "lock", rows: [["KeilHQ", "One login", "ok"]], foot: "Instead of six" },
  "tc-out-2": { t: "list", title: "One decision, one place", icon: "link", rows: [["Decision", "Meeting summary", "ok"], ["Task", "Created from it", "ok"], ["Deal update", "Proposed", "ok"]] },
  "tc-out-3": { t: "list", title: "Before and after", icon: "receipt", rows: [["Tools paid for", "6 to 3", "ok"], ["Logins per person", "6 to 2", "ok"]] },
  "tc-out-4": replaces(["A wiki and a tracker", "A meeting-notes tool", "A light CRM"]),
  "tc-know-1": limit("receipt", "Free tiers", "KeilHQ costs more", "The case is time saved"),
  "tc-know-2": limit("lock", "SSO and SCIM", "Not available", "Very large teams"),
  "tc-know-3": limit("plug", "Importers", "No Notion or Jira import", "Move active work by hand"),

  // ── 15. Solo and micro-team ──────────────────────────────────────────────
  "sm-problem-1": { t: "list", title: "Where did I leave this?", icon: "alert", rows: [["Notes app", "Maybe", "mute"], ["Task tool", "Maybe", "mute"], ["Email draft", "Maybe", "mute"]] },
  "sm-problem-2": { t: "list", title: "Leads", icon: "mail", rows: [["Email", "2 new", "mute"], ["Direct messages", "1 new", "mute"], ["Form tool", "3 new", "mute"]], foot: "Three places to check" },
  "sm-problem-3": { t: "list", title: "Launch", icon: "git", rows: [["Feature shipped", "Done", "ok"], ["Announcement", "Never written", "bad"]] },
  "sm-step-1": { t: "list", title: "Spaces", icon: "folder", rows: [["Product A", "Backlog and notes", "ok"], ["Product B", "Backlog and notes", "ok"], ["Client work", "Backlog and notes", "ok"]] },
  "sm-step-2": { t: "form", title: "Waitlist form", fields: [["Email", "you@company.com"], ["utm_source", "x"]], cta: "Join waitlist" },
  "sm-step-3": { t: "ask", q: "What should I focus on today?", a: "Ship the billing fix, reply to 2 leads, and clear one overdue task.", chips: ["3 priorities"] },
  "sm-step-4": { t: "list", title: "Month end", icon: "receipt", rows: [["Release notes drafted", "Done", "ok"], ["Invoices sent", "3", "ok"]] },
  "sm-out-1": { t: "list", title: "Product A space", icon: "folder", rows: [["Backlog", "12 tasks"], ["Launch plan", "Page"], ["Notes", "Page"]] },
  "sm-out-2": { t: "list", title: "Replaced", icon: "plug", rows: [["Notes app", "Replaced", "ok"], ["Task tool", "Replaced", "ok"], ["Form tool", "Replaced", "ok"], ["Simple CRM", "Replaced", "ok"]] },
  "sm-out-3": { t: "list", title: "Planning", icon: "clock", rows: [["Daily plan", "Minutes", "ok"], ["Launch note draft", "Minutes", "ok"]] },
  "sm-out-4": replaces(["A notes app", "A task tool", "A form tool", "A simple CRM"]),
  "sm-know-1": limit("lock", "Personal organisation", "Hides agent notes", "Use a company organisation"),
  "sm-know-2": limit("mic", "Recording time", "Limited each month", "Record client calls first"),
  "sm-know-3": limit("globe", "Mobile app", "Not available", "Desktop web only"),
};
