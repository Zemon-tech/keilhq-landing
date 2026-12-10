# Use Case 15: Run a One-Person or Very Small Team on One Workspace

## 1. Use case overview

**What it is.** A solo founder, freelancer, indie builder or team of two to ten uses one workspace as the operating system for the business: projects and backlogs, docs, leads and customers, calls, invoices, and an AI assistant that can see all of it. Coding agents in the IDE log their work to the same task layer.

**Who owns it.** The founder, with a co-founder or operations partner in a team of two to five. Everyone owns their own tasks and notes.

**When you need it.** You are the developer, marketer, support desk, salesperson and bookkeeper at once; context is lost between products or clients; and each extra subscription is a cost and a login.

## 2. The problem it solves

**In buyer language.**
- "I spend half a day each week remembering where I left things."
- "Feedback and leads get lost between email, X and forms."
- "I shipped it and never announced it."
- "I pay for ten tools and use a third of each."

**What it costs when unsolved.**
- The solo case study models about 4 hours a week on context recovery, 2.5 hours on triage and retyping, 3 hours drafting launch content, 6 hours on support and 2 hours on invoicing and admin for a founder running three live products ([case study](../case-studies/solo-indie-builder-build-in-public.md)).
- Market data on the broader problem: Stack Overflow's 2026 survey found 75% of developers spend five or more hours a week searching for answers and 53% say information is spread across too many tools.
- For founders who sell, Salesforce's 2026 report says reps spend 60% of the week on non-selling work, and for solo founders that is everything.

## 3. How it works in KeilHQ

**Modules.** Spaces and tasks, Motion, Forms and CRM, Mailbox (templates via slash commands), Scheduling, Finance, Meetings, GitHub, MCP, AI assistant, skills. **Plans.** A 30-day free trial of personal Pro on sign-up (5M AI tokens, 3 hours of transcription); Pro at $25 a month for a personal workspace; Teams at $25 a seat a month for a managed organisation. Confirm current terms.

Limits that matter at this size:
- **Personal organisations hide the Activity, Dependencies and History tabs.** Agent notes from the MCP server, and the audit history, are not visible in a personal org. If you want agents to log work you can read, use a company (non-personal) organisation. Check whether a one-seat Teams organisation is allowed before you commit.
- No online payment link on invoices; no one-click email-to-task; Notion pages import as tasks, not as docs.
- Recording quota: 3 hours a month on Pro; 30 minutes a seat on Teams.
- Desktop web only.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Pick the workspace type | Personal for one person; a company organisation if you want agent notes visible or a small team | Org switcher |
| 2 | Setup | One space per product or client | Backlog, notes and launch plan together | Projects page |
| 3 | Setup | Connect GitHub | Link repos; name the task in PRs; issues sync to tasks | GitHub connect |
| 4 | Setup | Forms into a CRM database | Feedback and waitlist forms with `?utm_source=` links; one Leads database with Source | Form builder; CRM table |
| 5 | Setup | Mailbox snippets | The five most common replies as slash-command snippets | Composer slash menu |
| 6 | Setup | Booking page | A page with a slug like `intro-call`; Google Calendar connected | Booking page |
| 7 | Daily | Plan with the assistant | "What should I focus on today?" and "What is blocked?" | AI prompt bar |
| 8 | Daily | Let the IDE agent keep the task current | MCP with the Kiro or Antigravity templates; confirm done yourself | Task with "via agent" notes |
| 9 | Weekly | Ship-to-post loop | Done tasks and PRs feed a release-notes skill that drafts the launch note; you edit and post elsewhere | Motion launch note |
| 10 | Monthly | Invoice and review | Invoices from Finance, payments recorded by hand; export a copy of the data | Finance invoice |

Live check needed: step 1 (what a one-seat company organisation costs and shows), step 6 (booking creates a calendar event only), step 8 (MCP in your IDE).

## 4. Best practices

**Set up correctly on day one**
- Do not move everything at once. The case study rolls out in three weeks, one workflow at a time, with the old notes tool read-only for two weeks.
- Write one page, "How I work": spaces, naming, what goes where, what the assistant may do.
- Keep every product's launch plan and decisions in its space, so the assistant can answer "where did this product stand?"
- Put your ICP and pricing logic in Motion once; reuse in skills.

**Recommended configuration**

| Item | Setting |
|---|---|
| Spaces | One per product or client; one "Business" space for finance and admin |
| CRM databases | Leads, Customers; add Partners or Sponsors only when you have them |
| Skills | `write-release-notes`, `prep-discovery-call`, `write-weekly-client-update` |
| Agent tokens | One per machine; 90 days; revoke old laptops |
| Cadence | 5 minutes daily plan; 30 minutes Friday review; monthly export |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Using the personal org and expecting agent notes | Use a company org |
| Building a perfect system first | Run one workflow for a week, then add |
| Treating the AI's draft as final | Edit; it cannot know what you decided off-record |
| Assuming a payment link on invoices | Add your payment instructions to the invoice notes |
| Skipping the export | Quarterly export; you own the data |
| Recording calls beyond the 3-hour quota | Record only discovery and client calls |

**Roll out (micro-teams of 2 to 10).** Pilot with the founder and one person for two weeks. Add roles, a weekly planning meeting recorded in KeilHQ and an approver for member tasks. Add skills only after the second hire is working on it.

**Governance.** Even in a team of five: two owners, a written rule for what may not be stored (customer secrets, card data), and a monthly revoke of old tokens and links.

**Habits of high performers.** A 15-minute Monday plan; every meeting ends in owned tasks; every shipped feature gets a note the same week; every lead has a next step date; the assistant answers context questions before anyone digs.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Spaces, tasks, notes, a form to CRM, invoices |
| Intermediate | GitHub-linked tasks, booking page, Mailbox snippets, weekly review, a few skills |
| Advanced | MCP-driven task logging, the ship-to-post loop, recorded calls that update CRM, a personal agent for overdue and pipeline checks, quarterly export |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Hours a week on admin and context recovery | Weekly time note | The case study models saving 4.6 to 8.6 hours. Because two of its steps assume features that are not in the code (a hosted invoice link and one-click email-to-task), plan for about 3.5 to 6.7 hours (adjusted estimate) |
| Feedback items with a record | Form submissions vs requests you remember | All of them |
| Leads with a next step date | CRM saved view | 100% |
| Shipped features with a launch note within 7 days | Count | Rising |
| Days from work done to invoice sent | Task done vs invoice date | Same week |
| Tool spend | Your card statement | Compare before and after; savings are small if you were on free tiers |

## 6. Variations by team size or industry

| | 1 person | 2 to 5 | 6 to 10 |
|---|---|---|---|
| Plan | Personal Pro or a one-seat company org | Teams, 2 to 5 seats | Teams; start using roles and approval |
| Focus | Context and ship-to-post | Handoffs and shared context | Process, skills and governance |

- **Freelancers and consultants.** Clients database, a space per client, view-only links, invoices ([UC03](uc03-client-management-and-collaboration.md), [UC13](uc13-deal-to-invoice-to-cash.md)).
- **Indie builders.** GitHub, MCP and release-notes skill ([UC09](uc09-engineer-and-ai-agent-tracking.md)).
- **Small agencies.** See [UC03](uc03-client-management-and-collaboration.md) and the growth-agency study.
- **Anyone handling regulated data.** Not recommended without security documents.

- **Solo use of the new pages.** Finance books ([UC17](uc17-finance-books-and-reporting.md)), one inbox ([UC18](uc18-team-conversation-and-mailbox-triage.md)) and assistant research ([UC21](uc21-ai-assistant-research-and-agentic-work.md)) apply with one seat.
## 7. Getting started

**Prerequisites.** A Google account for calendar and mail; a GitHub account if you build; a list of products or clients; a decision on personal or company organisation.

**Playbooks.** [Naming rules](templates-and-playbooks.md), [skills](templates-and-playbooks.md), [30-day pilot](templates-and-playbooks.md), [governance checklist](templates-and-playbooks.md).

**Help docs.** [Account and workspace](../../product/setup/account-and-workspace.mdx), [Who is KeilHQ for](../../product/who-is-it-for.mdx) (its note that real-time editing is unsupported is out of date), [Mailbox composer and templates](../../product/features/mailbox/composer-templates-and-crm.mdx), [IDE setup for MCP](../../integrations-and-storage/mcp-ide-setup.mdx).

## 8. See how teams use this

- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): three live products, a build-in-public audience, modeled 4.6 to 8.6 hours a week saved.
- [In-house growth and GTM team](../case-studies/product-led-growth-gtm-team.md): an 11-person lean team using skills and shared databases.
- [Growth agency](../case-studies/growth-agency-consulting-automation.md): the same operating system for a small agency.
