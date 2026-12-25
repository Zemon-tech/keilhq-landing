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
  | { t: "activity"; summary: string; entries: { name: string; initials: string; time: string; via?: string; lines: string[] }[] }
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
  // Workspace answers
  "work-answers-context": { t: "ask", q: "Why did we change pricing for the June launch?", a: "The launch team chose simpler tiers after reviewing customer feedback.", chips: ["June launch", "Pricing review"] },
  "work-answers-sources": { t: "list", title: "Sources for the pricing decision", icon: "link", rows: [["June 12 pricing review", "Meeting"], ["Pricing tiers", "Motion doc"], ["PRC-12 Update tiers", "Task"]] },

  // Work created from chat
  "conversation-work-goal": { t: "ask", q: "Help me plan next Friday’s launch.", a: "Start with the release notes, then review and schedule the customer announcement.", chips: ["Launch project", "Friday deadline"] },
  "conversation-work-plan": { t: "list", title: "Friday launch plan", icon: "file", rows: [["Goal", "Announce the new signup flow"], ["Before launch", "Review release notes"], ["On Friday", "Send customer announcement"]] },
  "conversation-work-task": { t: "table", cols: ["Task", "Owner", "Due"], rows: [["Draft release notes", "Maya", "Wednesday"], ["Review announcement", "Priya", "Thursday"], ["Send customer update", "Sam", "Friday"]] },
  "conversation-work-review": { t: "approve", title: "Review proposed changes", items: [["Create Friday launch plan", "Motion document"], ["Draft release notes", "Maya · Wednesday"], ["Review announcement", "Priya · Thursday"]], cta: "Approve" },
  "conversation-work-saved": { t: "list", title: "Launch project", icon: "folder", rows: [["Friday launch plan", "Document", "ok"], ["Draft release notes", "Assigned to Maya", "ok"], ["Review announcement", "Assigned to Priya", "ok"]] },

  // On-demand updates and reports
  "work-reports-scope": { t: "ask", q: "What changed in the launch project this week?", a: "I’ll focus on finished work, open blockers, and deadlines for next week.", chips: ["Launch project", "This week"] },
  "work-reports-update": { t: "list", title: "Launch project this week", icon: "file", rows: [["Signup flow", "Shipped", "ok"], ["Help page", "In review", "info"], ["Release announcement", "Waiting on approval", "warn"]] },
  "work-reports-sources": { t: "list", title: "Records behind the update", icon: "link", rows: [["Signup rollout", "Completed task"], ["Help page draft", "Motion document"], ["Launch review", "Meeting notes"]] },
  "work-reports-document": { t: "list", title: "Weekly launch update", icon: "file", right: "Motion document", rows: [["Progress", "Signup flow shipped"], ["Open item", "Approve the announcement"], ["Next week", "Publish the help page"]] },

  // Shared AI skills
  "shared-skills-method": { t: "list", title: "Write a client proposal", icon: "file", rows: [["Use when", "A client asks for a proposal"], ["Start with", "Client goals and known requirements"], ["Check", "Scope and assumptions"]] },
  "shared-skills-format": { t: "list", title: "Proposal guidelines", icon: "file", rows: [["Sections", "Goals, scope, timeline, next steps"], ["Tone", "Clear and direct"], ["If a detail is missing", "Flag it for review"]] },
  "shared-skills-use": { t: "ask", q: "@write-client-proposal Draft a proposal for Northstar.", a: "I’ll use the shared format and flag the dates that still need confirmation.", chips: ["Proposal skill", "Northstar brief"] },

  // Personal agents
  "personal-agents-purpose": { t: "list", title: "Competitor research agent", icon: "spark", rows: [["Job", "Compare competitor pricing"], ["Output", "A short table with source links"], ["Priority", "Use official pricing pages"]] },
  "personal-agents-tools": { t: "check", title: "Tools for competitor research", items: [["Search the web", true], ["Read accessible workspace documents", true]] },
  "personal-agents-save": { t: "list", title: "My agents", icon: "spark", rows: [["Competitor research", "Ready", "ok"], ["Instructions", "Saved"], ["Web research", "Selected"]] },
  "personal-agents-result": { t: "ask", q: "@Competitor Research Compare these three pricing pages.", a: "I’ve summarized each entry plan and linked the source for you to review.", chips: ["Three pricing pages", "Comparison table"] },

  // Income, spending, and profit
  "money-income": { t: "table", cols: ["Income", "Amount"], rows: [["Client projects", "₹36,000"], ["Retainers", "₹12,000"], ["Total", "₹48,000"]] },
  "money-spending": { t: "table", cols: ["Category", "Spend"], rows: [["Contractors", "₹22,000"], ["Software", "₹6,000"], ["Marketing", "₹3,000"]] },
  "money-activity": { t: "list", title: "Recent transactions", icon: "receipt", rows: [["Northstar retainer", "+₹12,000", "ok"], ["Design tools", "−₹6,000"], ["Launch assets", "−₹3,000"]] },
  "money-profit": { t: "stats", title: "Profit and loss", tiles: [["Income", "₹48k"], ["Expenses", "₹31k"], ["Profit", "₹17k"]] },

  // Subscriptions and bills
  "bills-entry": { t: "list", title: "Design tools", icon: "receipt", rows: [["Vendor", "Studio tools"], ["Amount", "₹1,200"], ["Repeats", "Monthly"]] },
  "bills-dates": { t: "table", cols: ["Bill", "Next due"], rows: [["Design tools", "May 5"], ["Office rent", "May 10"], ["Domain", "June 1"]] },

  // Bank statement imports
  "statement-upload": { t: "form", title: "Import statement", fields: [["Account", "Business checking"], ["File", "april-statement.pdf"]], cta: "Review statement" },
  "statement-mapping": { t: "list", title: "Map statement fields", icon: "file", rows: [["Transaction date", "Date"], ["Details", "Description"], ["Debit and credit", "Amount"]] },
  "statement-preview": { t: "table", cols: ["Date", "Description", "Amount"], rows: [["Apr 2", "Design tools", "−₹1,200"], ["Apr 8", "Client payment", "+₹24,000"], ["Apr 9", "Hosting", "−₹4,500"]] },

  // Invoicing
  "billing-create": { t: "form", title: "New invoice", fields: [["Client", "Northstar"], ["Line item", "Website milestone"], ["Total", "₹48,000"], ["Terms", "Net 15"]], cta: "Save invoice" },
  "billing-payment": { t: "list", title: "Invoice INV-102", icon: "receipt", rows: [["Invoice total", "₹48,000"], ["Payment recorded", "₹24,000", "ok"], ["Balance due", "₹24,000", "warn"]] },

  // Project and team budgets
  "budget-project": { t: "list", title: "Website launch budget", icon: "folder", rows: [["Project", "Website launch"], ["Allocated", "₹30,000"]] },
  "budget-person": { t: "list", title: "Team budget", icon: "users", rows: [["Teammate", "Priya"], ["Purpose", "Event travel"], ["Allocated", "₹12,000"]] },
  "budget-spending": { t: "stats", title: "Website launch", tiles: [["Allocated", "₹30k"], ["Spent", "₹18k"], ["Remaining", "₹12k"]] },

  // Receipt photo expenses
  "receipt-upload": { t: "form", title: "Add a receipt image", fields: [["Image", "office-supplies.jpg"], ["Book", "Studio Co"]], cta: "Review details" },
  "receipt-details": { t: "list", title: "Details from the receipt", icon: "receipt", rows: [["Vendor", "Stationery shop"], ["Date", "April 9"], ["Total", "₹1,250"]] },
  "receipt-saved": { t: "list", title: "Office supplies", icon: "receipt", rows: [["Amount", "₹1,250"], ["Expense", "Logged", "ok"], ["Receipt image", "Attached", "ok"]] },
  "receipt-attachment": { t: "list", title: "Expense attachments", icon: "file", rows: [["office-supplies.jpg", "Receipt image", "ok"]] },

  // Revenue reports and forecasts
  "revenue-history": { t: "table", cols: ["Month", "Recorded revenue"], rows: [["February", "₹42,000"], ["March", "₹45,000"], ["April", "₹48,000"]] },
  "revenue-forecast": { t: "table", cols: ["Month", "Estimated revenue"], rows: [["May", "₹52,000"], ["June", "₹55,000"], ["July", "₹59,000"]] },
  "revenue-months": { t: "stats", title: "Recorded revenue", tiles: [["February", "₹42k"], ["March", "₹45k"], ["April", "₹48k"]] },
  "revenue-plan": { t: "list", title: "June planning", icon: "calendar", rows: [["Revenue estimate", "₹55,000"], ["Upcoming cost", "Launch materials"], ["Next review", "After month end"]] },

  // CRM lead capture
  "capture-out-1": { t: "table", cols: ["Enquiry", "Source", "Status"], rows: [["Northstar", "Website form", "New"], ["Verve", "Meta Lead Ads", "New"], ["Acme", "WhatsApp", "In review"]] },
  "capture-out-2": { t: "list", title: "Northstar enquiry", icon: "users", rows: [["Contact", "Maya Chen"], ["Source", "Website form"], ["Enquiry", "Asked for a demo"]] },
  "capture-out-4": { t: "list", title: "Northstar follow-up", icon: "users", rows: [["Owner", "Priya"], ["Next step", "Reply to demo request"], ["Due", "Thursday"]] },

  // AI prospecting
  "prospect-step-1": { t: "ask", q: "Find UK logistics software companies with 50–200 employees.", a: "Here’s a shortlist with company websites and evidence for each match.", chips: ["Logistics software", "United Kingdom", "50–200 employees"] },
  "prospect-out-1": { t: "table", cols: ["Company", "Location", "Focus"], rows: [["Northstar", "London", "Freight software"], ["Verve", "Bristol", "Fleet operations"], ["Acme", "Leeds", "Warehouse software"]] },
  "prospect-out-2": { t: "list", title: "People at Northstar", icon: "users", rows: [["Maya Chen", "Head of Operations"], ["Sam Patel", "Founder"], ["Company team page", "Source"]] },
  "prospect-out-3": { t: "list", title: "Contact research", icon: "link", rows: [["Maya Chen", "Head of Operations"], ["Company team page", "Role source"], ["Work email", "Available", "ok"]] },
  "prospect-step-4": { t: "approve", title: "Save reviewed prospects", items: [["Northstar", "Logistics software"], ["Verve", "Fleet operations"]], cta: "Add to CRM" },

  // Deal tracking
  "pipeline-boards": { t: "list", title: "Sales boards", icon: "folder", rows: [["New business", "6 open deals"], ["Renewals", "4 open deals"]] },
  "pipeline-deal": { t: "list", title: "Northstar deal", icon: "file", rows: [["Stage", "Proposal sent", "info"], ["Latest update", "Proposal sent on Tuesday"], ["Next step", "Confirm review date"]] },
  "pipeline-task": { t: "list", title: "Northstar follow-up", icon: "file", rows: [["Task", "Send revised proposal"], ["Owner", "Priya"], ["Due", "Friday"]] },

  // Sales call preparation
  "sales-prep-record": { t: "list", title: "Northstar", icon: "users", rows: [["Contact", "Maya Chen"], ["Meeting", "Proposal review"], ["Previous call", "Demo on Tuesday"]] },
  "sales-prep-brief": { t: "ask", q: "Prepare me for Northstar’s proposal review.", a: "Maya asked how invoice downloads work in the demo. The revised proposal is ready to review. Confirm who needs to sign off.", chips: ["Northstar record", "Demo notes", "Proposal task"] },
  "sales-prep-history": { t: "list", title: "Since the last call", icon: "clock", rows: [["Demo completed", "Tuesday", "ok"], ["Invoice downloads discussed", "Demo notes"], ["Confirm sign-off owner", "Open", "warn"]] },
  "sales-prep-agenda": { t: "check", title: "Proposal review agenda", items: [["Review invoice download requirements", false], ["Confirm who signs off", false], ["Agree on a decision date", false]] },

  // Connected email accounts
  "mail-accounts-step-1": { t: "list", title: "Connected accounts", icon: "plug", rows: [["Personal Gmail", "Connected", "ok"], ["Work Zoho", "Connected", "ok"]] },
  "mail-accounts-step-2": { t: "list", title: "All inboxes", icon: "mail", rows: [["Northstar launch update", "Work Zoho"], ["Your appointment details", "Personal Gmail"], ["Proposal review", "Work Zoho"]] },
  "mail-accounts-step-3": { t: "list", title: "Work Zoho", icon: "mail", rows: [["Northstar launch update", "New", "info"], ["Proposal review", "Read"]] },
  "mail-accounts-out-3": { t: "list", title: "KeilHQ workspace", icon: "folder", rows: [["Projects"], ["Mailbox", "Open", "info"], ["Documents"]] },

  // Inbox catch-up
  "mail-catchup-step-1": { t: "list", title: "Mailbox views", icon: "folder", rows: [["Important"], ["Client conversations"], ["Newsletters"]] },
  "mail-catchup-step-2": { t: "list", title: "Email rules", icon: "mail", rows: [["Northstar team", "Important", "info"], ["Design Weekly", "Newsletters"], ["Store offers", "Promotions"]] },
  "mail-catchup-step-3": { t: "ask", q: "What did I miss this morning?", a: "Northstar asked for the updated launch date. Verve confirmed the proposal review for Thursday.", chips: ["Northstar launch", "Verve proposal"] },
  "mail-catchup-step-4": { t: "list", title: "Messages to review", icon: "mail", rows: [["Northstar launch date", "May need reply", "warn"], ["Verve proposal review", "Confirmed", "ok"]] },
  "mail-catchup-out-4": { t: "list", title: "Newsletters", icon: "mail", rows: [["Design Weekly"], ["Product Brief"], ["Industry Roundup"]] },

  // AI email writing
  "mail-writing-step-1": { t: "ask", q: "Draft a short client update on what shipped this week.", a: "The new signup flow shipped on Tuesday. The help page is next, with a draft ready for review.", chips: ["Launch project", "Help page task"] },
  "mail-writing-step-2": { t: "list", title: "Draft instructions", icon: "file", rows: [["Tone", "Warm and direct"], ["Length", "Three sentences"], ["Include", "What shipped and what’s next"]] },
  "mail-writing-step-3": { t: "list", title: "Client update", icon: "mail", right: "Draft", rows: [["Hi Maya, a quick update from us."], ["The new signup flow shipped Tuesday."], ["We’ll share the help page for review next."]] },
  "mail-writing-step-4": { t: "form", title: "Review email", fields: [["To", "Maya at Northstar"], ["Subject", "This week’s launch update"], ["Message", "Edited draft"]], cta: "Send" },
  "mail-writing-out-2": { t: "list", title: "Context for the draft", icon: "file", rows: [["Launch project", "Signup flow shipped"], ["Help page task", "Draft ready"], ["Client thread", "Weekly update requested"]] },

  // Email follow-up
  "mail-action-step-1": { t: "list", title: "Northstar change request", icon: "mail", rows: [["From", "Maya at Northstar"], ["Request", "Add invoice downloads"], ["Requested by", "Friday"]] },
  "mail-action-step-2": { t: "ask", q: "Turn this request into a task for Priya.", a: "Add invoice downloads to the Billing project. Priya is the proposed owner and Friday is the requested deadline.", chips: ["Northstar change request", "Billing project"] },
  "mail-action-step-3": { t: "check", title: "Review the task details", items: [["Billing project", true], ["Priya owns the task", true], ["Due Friday", true]] },
  "mail-action-step-4": { t: "approve", title: "Create project task", items: [["Add invoice downloads", "Priya · Friday"]], cta: "Approve" },
  "mail-action-out-1": { t: "list", title: "Billing project task", icon: "file", rows: [["Add invoice downloads", "To do", "info"], ["Owner", "Priya"], ["Due", "Friday"]] },
  "mail-action-out-2": { t: "list", title: "Northstar review", icon: "calendar", rows: [["When", "Thursday, 2 PM"], ["Attendees", "Maya and Priya"], ["Agenda", "Review the proposal"]] },
  "mail-action-out-3": { t: "list", title: "Customer feedback", icon: "file", rows: [["Source", "Northstar email"], ["Request", "Download invoices"], ["Reason", "Faster month-end reporting"]] },
  // Team brainstorming
  "bs-step-1": { t: "list", title: "Improve new-user onboarding", icon: "file", rows: [["Question", "Where do people get stuck?"], ["Goal", "Help users reach their first project"], ["Constraint", "One week to test"]] },
  "bs-step-2": { t: "list", title: "Team ideas", icon: "users", rows: [["Start with a sample project", "Maya"], ["Add a short checklist", "Sam"], ["Offer a quick walkthrough", "Priya"]] },
  "bs-step-3": { t: "ask", q: "What could we try based on user interviews?", a: "Several users asked for an example. Try a sample project they can explore and edit.", chips: ["User interviews", "Onboarding notes"] },
  "bs-step-4": { t: "list", title: "Decision", icon: "file", rows: [["Try a sample project", "Selected", "ok"], ["Build one example", "Next step"], ["Test with new users", "Follow-up"]] },
  "bs-out-1": { t: "list", title: "Ideas we explored", icon: "file", rows: [["Sample project"], ["Getting-started checklist"], ["Quick walkthrough"]] },
  "bs-out-2": { t: "list", title: "What we learned", icon: "file", rows: [["User interviews", "People wanted examples"], ["Onboarding notes", "Blank projects stalled users"]] },
  "bs-out-3": { t: "table", cols: ["Idea", "What it helps with"], rows: [["Sample project", "Show what finished work looks like"], ["Checklist", "Guide the first few steps"]] },
  "bs-out-4": { t: "list", title: "What we’ll try", icon: "file", rows: [["Sample project", "Chosen", "ok"], ["Why", "Users can learn by exploring"], ["Next step", "Test one example"]] },

  // File management
  "fm-step-1": { t: "list", title: "Launch materials", icon: "folder", rows: [["Customer research", "Folder"], ["Product docs", "Folder"], ["Creative assets", "Folder"]] },
  "fm-step-2": { t: "list", title: "Google Drive", icon: "link", rows: [["Launch deck", "Linked", "ok"], ["Customer interviews", "Linked", "ok"]] },
  "fm-step-3": { t: "list", title: "Creative assets", icon: "folder", rows: [["Brand guide.pdf", "PDF"], ["Product screenshot.png", "Image"], ["Launch brief", "KeilHQ doc"]] },
  "fm-step-4": { t: "list", title: "Brand guide.pdf", icon: "file", right: "Preview", rows: [["Logo usage"], ["Color palette"], ["Typography"]] },
  "fm-out-1": { t: "list", title: "Launch materials", icon: "folder", rows: [["Launch brief", "Document"], ["Research summary.pdf", "PDF"], ["Launch deck", "Drive link"]] },
  "fm-out-2": { t: "list", title: "Linked source files", icon: "link", rows: [["Launch deck", "Google Drive"], ["Customer interviews", "Google Drive"]] },
  "fm-out-3": { t: "list", title: "Product docs", icon: "folder", rows: [["Product notes", "KeilHQ doc"], ["Release checklist.pdf", "Upload"], ["Setup screenshot.png", "Upload"]] },
  "fm-out-4": { t: "list", title: "Research summary.pdf", icon: "file", right: "Preview", rows: [["Key findings"], ["Interview notes"], ["Open questions"]] },
  "ds-step-1": { t: "ask", q: "Plan my day around my meetings", a: "Scheduled time to finish the project brief and review the proposal around your client call.", chips: ["Calendar", "Tasks"] },
  "ds-step-2": { t: "thread", title: "Change of plans", msgs: [["You", "My client call ran 30 minutes over, and I need to review a proposal before 3."]] },
  "ds-step-3": { t: "list", title: "Revised afternoon", icon: "calendar", rows: [["Review proposal", "2:15 PM", "warn"], ["Finish project brief", "3:15 PM", "info"], ["Organize notes", "Tomorrow", "mute"]] },
  "ds-out-1": { t: "list", title: "Today", icon: "calendar", rows: [["Client call", "1:00 PM", "mute"], ["Review proposal", "2:15 PM", "warn"], ["Finish project brief", "3:15 PM", "info"]] },
  "ds-out-2": { t: "list", title: "Focus time", icon: "clock", rows: [["Finish project brief", "3:15–4:00 PM", "info"]] },
  "ds-out-3": { t: "list", title: "Schedule changes", icon: "calendar", rows: [["Review proposal", "Moved earlier", "warn"], ["Organize notes", "Tomorrow", "mute"]] },
  "ds-out-4": { t: "check", title: "Up next", items: [["Client call", true], ["Review proposal", false], ["Finish project brief", false]] },
  // ── 1. Projects ──────────────────────────────────────────────────────────
  "pm-problem-1": { t: "thread", title: "# launch-project", msgs: [["Sam", "Where is the latest brief?"], ["Priya", "Drive? Or the old wiki page?"], ["Sam", "I found three versions"]], note: "No single source" },
  "pm-problem-2": { t: "activity", summary: "The redesign is in progress and due Friday. Maya finished the new homepage layout. Dev added checkout tokens. No blockers noted.", entries: [{ name: "Maya", initials: "MR", time: "8 days ago", via: "via agent", lines: ["Homepage layout done"] }, { name: "Dev", initials: "DK", time: "about 2 hours ago", lines: ["Added checkout tokens", "Left: mobile review"] }] },
  "pm-problem-3": { t: "check", title: "Client call notes", right: "Nothing saved", items: [["Decisions written down", false], ["Owners assigned", false], ["Tasks created", false]] },
  "pm-step-1": { t: "list", title: "Spaces", icon: "folder", rows: [["Website redesign", "Space", "ok"], ["Q4 launch", "Space", "ok"], ["Client onboarding", "Space", "ok"]], foot: "+ New space" },
  "pm-step-2": { t: "ask", q: "Create tasks from this project brief", a: "Drafted 5 tasks from the launch brief, each with an owner and a due date.", chips: ["Launch brief", "5 tasks"], foot: "Review and create" },
  "pm-step-3": { t: "board", cols: [["To do", [["Design review"], ["Copy edits"]]], ["In progress", [["Landing page", "info"], ["API keys", "warn"]]], ["Done", [["Brand assets", "ok"]]]], foot: "API keys is blocked by sign-off" },
  "pm-step-4": { t: "approve", title: "Weekly review", items: [["Send revised quote", "Priya, Fri"], ["Fix checkout bug", "Dev, Thu"]], cta: "Approve 2 tasks" },
  "pm-out-1": { t: "stats", tiles: [["Done this week", "12"], ["In progress", "7"], ["Blocked", "1"]], rows: [["Website redesign", "On track", "ok"]] },
  "pm-out-2": { t: "list", title: "Call summary", icon: "mic", rows: [["Ship the redesign Friday", "Decision", "ok"], ["Update pricing page", "Maya", "info"], ["Send the recap", "Sam", "info"]] },
  "pm-out-3": { t: "check", title: "Weekly review", right: "Friday", items: [["Overdue tasks reviewed", true], ["Blocked work cleared", true], ["Next week planned", false]] },
  "pm-out-4": replaces(["Task tracker", "Wiki for briefs", "Status spreadsheets"]),
  "pm-out-5": { t: "list", title: "Meeting summary", icon: "mic", rows: [["Ship the redesign Friday", "Decision", "ok"], ["Update pricing page", "Maya", "info"], ["Send the recap", "Sam", "info"]] },
  "pm-know-1": limit("file", "Tasks and documents", "In the project", "Seen only by its members"),
  "pm-know-2": limit("receipt", "CRM and finance", "In the project", "Seen only by its members"),
  "pm-know-3": limit("chat", "Chat and meetings", "In the project", "Seen only by its members"),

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
  "lg-know-2": limit("users", "Lead routing", "Not built", "Assign by hand or saved view"),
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
  "ea-step-2": { t: "ask", q: "Create a task for the sign-in fix", a: "Created a task to fix the sign-in error.", chips: ["Sign-in fix"] },
  "ea-step-3": { t: "list", title: "Activity", icon: "chat", rows: [["via agent", "Started rate-limit fix", "info"], ["via agent", "Tests pass, one flaky", "info"], ["via agent", "Summary updated", "info"]] },
  "ea-step-4": { t: "list", title: "Pull request #318", icon: "git", rows: [["Merged in GitHub", "Merged", "ok"], ["Linked project task", "Done", "ok"]] },
  "ea-out-1": { t: "list", title: "Task activity", icon: "chat", rows: [["Started the sign-in fix", "via agent", "info"], ["Added a test for the error", "via agent", "info"]] },
  "ea-out-2": { t: "list", title: "Pull request activity", icon: "git", rows: [["Maya", "Contributor", "mute"], ["Reviewed the change", "Comment", "info"]] },
  "ea-out-3": { t: "list", title: "Linked task", icon: "git", rows: [["Pull request #318", "Merged", "ok"], ["Project task", "Done", "ok"]] },
  "ea-out-4": { t: "list", title: "Project updates", icon: "folder", rows: [["Task description updated", "via agent", "info"], ["Pull request merged", "GitHub", "ok"]] },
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
  "mc-step-4": { t: "approve", title: "Proposed from the meeting", items: [["Update pricing page", "Assign to Maya"], ["Write the launch brief", "Create document"], ["Add Northstar", "Create CRM lead"], ["Log design expense", "Finance entry"]], cta: "Approve actions" },
  "mc-out-1": { t: "list", title: "After the call", icon: "mic", rows: [["Summary", "Ready", "ok"], ["Tasks created", "3", "ok"]], foot: "Done before the next meeting" },
  "mc-out-2": { t: "ask", q: "What did we decide about pricing in June?", a: "Ship the Pro tier in July. Source: pricing review, June 12.", chips: ["Source linked"] },
  "mc-out-3": { t: "check", title: "Follow-up", items: [["Summary shared", true], ["Tasks owned", true], ["Recap email needed", false]] },
  "mc-out-4": { t: "ask", q: "What did we agree about the launch brief?", a: "Write the brief before Friday and include the revised pricing.", chips: ["Launch meeting"] },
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
  "tc-step-2": { t: "list", title: "Decide", icon: "plug", rows: [["Wiki, tracker, meeting notes", "Replace", "ok"], ["Forms and expenses", "Replace", "ok"], ["Chat and mail", "Partly", "info"], ["Accounting, help desk", "Keep", "mute"]] },
  "tc-step-3": { t: "stats", title: "Per seat", tiles: [["Tools replaced", "3"], ["Seats", "8"]], rows: [["Compare per seat", "Use your numbers", "info"]] },
  "tc-step-4": { t: "check", title: "Pilot plan", items: [["One workflow, one team", true], ["Parallel run, two weeks", true], ["Old tool read-only", false], ["Cancel at renewal", false]] },
  "tc-out-1": { t: "list", title: "Logins", icon: "lock", rows: [["KeilHQ", "One login", "ok"]], foot: "Instead of six" },
  "tc-out-2": { t: "list", title: "One decision, one place", icon: "link", rows: [["Decision", "Meeting summary", "ok"], ["Task", "Created from it", "ok"], ["Deal update", "Proposed", "ok"]] },
  "tc-out-3": { t: "list", title: "Before and after", icon: "receipt", rows: [["Tools paid for", "6 to 3", "ok"], ["Logins per person", "6 to 2", "ok"]] },
  "tc-out-4": replaces(["A wiki and a tracker", "A meeting-notes tool", "Forms and expense tools", "A light CRM"]),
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

  // ── 16. Roadmap planning ─────────────────────────────────────────────────
  "rm-problem-1": { t: "thread", title: "# launch", msgs: [["Founder", "Launch is June 30. What leads to it?"], ["PM", "I have a doc somewhere"]], note: "No plan to point at" },
  "rm-problem-2": { t: "list", title: "Milestones", icon: "alert", rows: [["Beta ready", "?", "mute"], ["Pricing live", "?", "mute"], ["Launch", "?", "mute"]], foot: "Which one is late?" },
  "rm-problem-3": { t: "list", title: "Two tools", icon: "file", rows: [["Marketing checklist", "Tool A", "mute"], ["Engineering plan", "Tool B", "mute"]], foot: "The plan and the work drift apart" },
  "rm-step-1": { t: "list", title: "Launch backlog", icon: "folder", rows: [["Test signup", "High priority", "warn"], ["Update pricing copy", "Due Thursday", "info"], ["Draft launch email", "Due Friday", "info"]] },
  "rm-step-2": { t: "ask", q: "Suggest a plan for this week’s launch work", a: "Start with signup testing. Here are suggested owners and dates around work already planned.", chips: ["3 tasks", "Draft plan"] },
  "rm-step-3": { t: "approve", title: "Review the proposed plan", items: [["Test signup", "Maya · Wed"], ["Update pricing copy", "Dev · Thu"], ["Draft launch email", "Priya · Fri"]], cta: "Confirm assignments" },
  "rm-step-4": { t: "list", title: "Next 14 days", icon: "calendar", rows: [["Beta checklist", "Jun 3", "ok"], ["Pricing sign-off", "Jun 4", "warn"], ["Press kit", "Jun 8", "info"]], foot: "Cycle review on Friday" },
  "rm-out-1": { t: "list", title: "Prioritized tasks", icon: "file", rows: [["Test signup", "First", "info"], ["Update pricing copy", "Next", "mute"], ["Draft launch email", "Later", "mute"]] },
  "rm-out-2": { t: "list", title: "Suggested owners", icon: "users", rows: [["Test signup", "Maya", "info"], ["Update pricing copy", "Dev", "info"], ["Draft launch email", "Priya", "info"]] },
  "rm-out-3": { t: "list", title: "Proposed dates", icon: "calendar", rows: [["Test signup", "Wednesday", "info"], ["Update pricing copy", "Thursday", "info"], ["Draft launch email", "Friday", "info"]] },
  "rm-out-4": { t: "list", title: "Plan review", icon: "file", rows: [["Priorities", "Ready to review", "info"], ["Owners and dates", "Suggestions", "mute"]], foot: "Review before assigning" },
  "rm-know-1": limit("clock", "Sprints and velocity", "Not built", "Use a 14-day window"),
  "rm-know-2": limit("alert", "Milestone object", "A parent task with a label", "Name them M1, M2, M3"),
  "rm-know-3": limit("calendar", "Roadmap page", "Track and Calendar views", "No themes or quarters"),

  // ── 17. Books and reports ────────────────────────────────────────────────
  "bk-problem-1": { t: "list", title: "Subscriptions", icon: "receipt", rows: [["Design tool", "Renews?", "mute"], ["Analytics", "Renews?", "mute"], ["Old CRM", "Still billing?", "warn"]], foot: "Nobody owns the list" },
  "bk-problem-2": { t: "list", title: "Month end", icon: "clock", rows: [["Match every bank line", "Saturday", "mute"], ["Find the receipts", "Sunday", "mute"]], foot: "Eats the weekend" },
  "bk-problem-3": { t: "list", title: "Runway", icon: "alert", rows: [["Cash in the bank", "?", "mute"], ["Monthly spend", "?", "mute"], ["Months left", "?", "mute"]] },
  "bk-step-1": { t: "form", title: "New book", fields: [["Name", "Studio Co"], ["Currency", "INR"]], cta: "Create book" },
  "bk-step-2": { t: "list", title: "Accounts and vendors", icon: "folder", rows: [["Current account", "Bank", "info"], ["UPI account", "UPI", "info"], ["Design tool", "Vendor", "mute"]] },
  "bk-step-3": { t: "list", title: "Transaction", icon: "receipt", rows: [["Design tool subscription", "INR 1,200"], ["Category", "Software"], ["Receipt", "Attached", "ok"], ["Repeats", "Monthly", "info"]] },
  "bk-step-4": { t: "list", title: "Reconcile", icon: "receipt", rows: [["Bank line: design tool", "Matched", "ok"], ["Bank line: hosting", "Reconciled", "ok"], ["Bank line: unknown", "Unverified", "warn"]] },
  "bk-out-1": { t: "table", cols: ["Vendor", "Cost", "Repeats"], rows: [["Design tool", "1,200", "Monthly"], ["Hosting", "4,500", "Monthly"], ["Domain", "900", "Yearly"]] },
  "bk-out-2": { t: "check", title: "Month close", items: [["Statement imported", true], ["Receipts attached", true], ["Lines reconciled", false]] },
  "bk-out-3": { t: "stats", title: "Reports", tiles: [["Income", "48k"], ["Spend", "31k"], ["Runway", "9 mo"]] },
  "bk-out-4": replaces(["Expense spreadsheets", "Receipt folders", "Subscription trackers"]),
  "bk-know-1": limit("file", "Live bank feed", "Statement upload only", "Import each month"),
  "bk-know-2": limit("shield", "Automatic matching", "Not confirmed", "A person sets the status"),
  "bk-know-3": limit("receipt", "Accounting", "Not included", "Tax and payroll stay elsewhere"),

  // ── 18. Inbox and chat ───────────────────────────────────────────────────
  "ib-problem-1": { t: "list", title: "Mail tabs", icon: "mail", rows: [["Gmail", "24 unread", "mute"], ["Zoho", "9 unread", "mute"], ["Client inbox", "5 unread", "mute"]], foot: "Three places to check" },
  "ib-problem-2": { t: "list", title: "Inbox", icon: "mail", rows: [["Newsletter: weekly digest", "", "mute"], ["Promo: members only offer", "", "mute"], ["Client: contract question", "Buried", "warn"]] },
  "ib-problem-3": { t: "thread", title: "# team", msgs: [["Priya", "Can you send Northstar the quote?"], ["You", "(forgot)"]], note: "Never became a task" },
  "ib-step-1": { t: "list", title: "Connect account", icon: "plug", rows: [["Google", "Connected", "ok"], ["Zoho", "Connected", "ok"]], foot: "+ Add mailbox" },
  "ib-step-2": { t: "list", title: "Views and rules", icon: "folder", rows: [["Important", "View", "ok"], ["Northstar", "View", "info"], ["Promotions", "Excluded", "mute"]] },
  "ib-step-3": { t: "list", title: "Important", icon: "mail", rows: [["Northstar: contract question", "New", "warn"], ["Verve: invoice copy", "New", "info"], ["Acme: kickoff time", "Read", "mute"]] },
  "ib-step-4": { t: "ask", q: "Create a task from the Northstar thread", a: "Created: send the contract answer, owner Maya, due Friday.", chips: ["From the thread"], foot: "Approve task" },
  "ib-out-1": { t: "list", title: "One inbox", icon: "mail", rows: [["Gmail", "Included", "ok"], ["Zoho", "Included", "ok"]] },
  "ib-out-2": { t: "list", title: "Important view", icon: "mail", rows: [["Northstar: contract question", "Top", "ok"], ["Verve: invoice copy", "Second", "ok"]] },
  "ib-out-3": { t: "check", title: "Requests", items: [["Asked in chat", true], ["Task created", true], ["Owner and date set", true]] },
  "ib-out-4": replaces(["Several mail tabs", "Rules set up in each inbox", "Forgotten chat requests"]),
  "ib-know-1": limit("mail", "Titan and IMAP", "Not supported", "Google and Zoho only"),
  "ib-know-2": limit("spark", "Spam classification", "Not automatic", "Set rules by sender"),
  "ib-know-3": limit("link", "Email to task", "No one-click action", "Ask the assistant"),

  // ── 19. Docs, wiki, and forms ────────────────────────────────────────────
  "dw-problem-1": { t: "thread", title: "# general", msgs: [["Sam", "Where is the spec?"], ["Priya", "Drive? Or the old wiki?"]], note: "Searching three tools" },
  "dw-problem-2": { t: "list", title: "Feedback", icon: "mail", rows: [["Email", "Some", "mute"], ["Chat", "Some", "mute"], ["Call notes", "Some", "mute"]], foot: "Nobody counts it" },
  "dw-problem-3": { t: "list", title: "Shared doc", icon: "file", rows: [["Sent to the client", "Yesterday", "mute"], ["Opened?", "Unknown", "mute"]] },
  "dw-step-1": { t: "list", title: "Folders", icon: "folder", rows: [["10 Specs"], ["20 Meetings"], ["30 Wiki"], ["40 Files"]] },
  "dw-step-2": { t: "list", title: "Pricing spec", icon: "file", rows: [["Maya is editing", "Live", "ok"], ["Share link", "View only", "info"]], foot: "Co-edit in real time" },
  "dw-step-3": { t: "form", title: "Feedback form", fields: [["How is onboarding?", "Rating 1 to 5"], ["What should we fix?", "Free text"], ["Source", "utm_source=email"]], cta: "Publish" },
  "dw-step-4": { t: "stats", title: "Form analytics", tiles: [["Views", "120"], ["Submitted", "34"], ["Completed", "28%"]] },
  "dw-out-1": { t: "list", title: "Search: onboarding", icon: "spark", rows: [["Onboarding spec", "Page", "info"], ["Customer interview", "Meeting", "info"], ["Feedback form", "Form", "info"]] },
  "dw-out-2": { t: "list", title: "Feedback triage", icon: "chat", rows: [["Slow setup", "New", "warn"], ["Love the board", "Triaged", "ok"]] },
  "dw-out-3": { t: "stats", title: "Share link", tiles: [["Views", "8"], ["Visitors", "3"]] },
  "dw-out-4": replaces(["Docs scattered across drives", "A separate form tool", "Feedback in email"]),
  "dw-know-1": limit("folder", "File drive sync", "Not a drive", "Store reference files"),
  "dw-know-2": limit("chat", "Survey module", "Not built", "Use rating questions"),
  "dw-know-3": limit("lock", "Forms on a phone", "Desktop-only screen", "Test on a phone first"),

  // ── 20. Support tickets ──────────────────────────────────────────────────
  "st-problem-1": { t: "list", title: "Inbox", icon: "mail", rows: [["Acme: login broken", "Wrote twice", "warn"], ["Verve: invoice issue", "No reply", "bad"]] },
  "st-problem-2": { t: "list", title: "Two tools", icon: "users", rows: [["Support", "Tool A", "mute"], ["Engineering", "Tool B", "mute"]], foot: "The bug and the ticket never meet" },
  "st-problem-3": { t: "list", title: "Bug: export fails", icon: "alert", rows: [["Customers affected", "?", "mute"], ["Linked tickets", "?", "mute"]] },
  "st-step-1": { t: "form", title: "Support form", fields: [["Customer", "Acme"], ["Problem", "Export fails"], ["Severity", "High"]], cta: "Submit ticket" },
  "st-step-2": { t: "board", cols: [["New", [["Acme: export fails", "warn"]]], ["In progress", [["Verve: invoice", "info"]]], ["Resolved", [["Orbit: login", "ok"]]]] },
  "st-step-3": { t: "list", title: "Ticket T-12", icon: "git", rows: [["Customer", "Acme", "info"], ["Bug task", "ENG-91", "info"], ["GitHub issue", "#412", "ok"]] },
  "st-step-4": { t: "approve", title: "Reply to customer", items: [["Email Acme: fix shipped", "From the record"]], cta: "Send and resolve" },
  "st-out-1": { t: "check", title: "Every ticket", items: [["Owner assigned", true], ["First reply logged", true], ["Status current", true]] },
  "st-out-2": { t: "list", title: "ENG-91", icon: "git", rows: [["Linked tickets", "3", "info"], ["Status", "In review", "warn"]] },
  "st-out-3": { t: "list", title: "Open tickets, oldest first", icon: "clock", rows: [["T-09 Export fails", "6 days", "warn"], ["T-12 Invoice issue", "2 days", "info"]] },
  "st-out-4": replaces(["Support in a shared inbox", "Bug reports in chat", "Spreadsheet ticket logs"]),
  "st-know-1": limit("users", "Help desk features", "Not built", "Queues and SLAs need a help desk"),
  "st-know-2": limit("mail", "Inbound replies", "Not linked to the record", "Log key replies as notes"),
  "st-know-3": limit("alert", "Severity and SLAs", "No model", "Use priority and due dates"),

  // ── 21. AI research ──────────────────────────────────────────────────────
  "ar-problem-1": { t: "thread", title: "General chatbot", msgs: [["You", "Summarise our top customers"], ["Chatbot", "I don't have access to your customers"]], note: "No company data" },
  "ar-problem-2": { t: "thread", title: "AI chat", msgs: [["You", "Background: we sell to small agencies..."], ["You", "(again, in a new chat)"]], note: "Pasting it every time" },
  "ar-problem-3": { t: "list", title: "Research chore", icon: "globe", rows: [["Search the web", "Step 1", "mute"], ["Copy the findings", "Step 2", "mute"], ["Write the doc", "Step 3", "mute"]] },
  "ar-step-1": { t: "ask", q: "What did Acme ask for on our last call?", a: "They asked for a CSV export and a security review. Sources are linked below.", chips: ["Meeting: Acme sync", "Task ENG-88"] },
  "ar-step-2": { t: "ask", q: "Research the top three competitors' pricing", a: "Three competitors compared, with a link to each pricing page.", chips: ["Live web search", "6 sources"] },
  "ar-step-3": { t: "approve", title: "Multi-step request", items: [["Write Motion doc: pricing research", "New page"], ["Assign review task to Priya", "Due Friday"]], cta: "Approve both" },
  "ar-step-4": { t: "list", title: "After approval", icon: "file", rows: [["Doc", "Ready to edit", "ok"], ["Review task", "Assigned", "ok"], ["Repeat chore", "Make it a skill", "info"]] },
  "ar-out-1": { t: "ask", q: "Which deals are stuck?", a: "Acme and Verve have sat in Proposal for over ten days.", chips: ["CRM records"] },
  "ar-out-2": { t: "list", title: "Brief", icon: "globe", rows: [["Competitor pricing", "Sourced", "ok"], ["Market overview", "Sourced", "ok"]] },
  "ar-out-3": { t: "check", title: "One request", items: [["Research done", true], ["Doc written", true], ["Task assigned", true]] },
  "ar-out-4": replaces(["A separate chatbot for work questions", "Copy and paste into AI chats", "Manual research write-ups"]),
  "ar-know-1": limit("receipt", "Token pool", "Shared per seat", "Check your plan quota"),
  "ar-know-2": limit("globe", "Web research", "Can be wrong", "Open the sources"),
  "ar-know-3": limit("clock", "Slides and schedules", "Not confirmed", "Agents run when asked"),
};
