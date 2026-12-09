# Case Study: The Product and Engineering Team at a B2B SaaS Company

> **Illustrative scenario.** "Cindral" and every person in it are fictional. The team profile is a composite built from 2025-2026 public surveys, benchmarks, pricing pages and practitioner write-ups about product and engineering teams at venture-backed B2B software companies (Appendix C). It is not a real KeilHQ customer, and no company or person named in the sources has used or endorsed KeilHQ. Hours and dollars are modeled from stated assumptions (Appendix A). Several research sources are vendors who sell tools in this category; they are labeled.

---

## 0. Working notes (what the skill phases produced)

### Phase 0: Scope

- **Team type:** the product and engineering (P&E) organization of a "pure tech" B2B company, meaning the company sells software (a SaaS app plus an API) to other businesses and has no services or hardware arm. Size chosen: 44 people inside a 92-person Series B company.
- **Purpose:** product validation and value proposition. It should show where KeilHQ fits this team well, where it does not, and what return is realistic.
- **Path:** hypothetical. Output kept in `docs/plans/` (outside the Mintlify site).
- **Framing up front:** the code toolchain (GitHub, CI, observability, on-call, Figma, coding agents) stays where it is. KeilHQ's fit is the work *around* the code: specs, decisions, meetings, customer requests, status, and task tracking. KeilHQ is weaker on agile mechanics (sprints, estimates, velocity) and on enterprise identity (SSO), and the study treats both as decision gates, not footnotes.

### What these teams actually do (from 2025-2026 sources)

- **They lose most of their time outside the code.** Atlassian's 2026 developer experience survey (1,155 developers and 405 engineering leaders) lists the top friction points as finding information (51%), meetings (50%), context switching (45%), technical debt (44%) and unclear requirements (40%). Coding has never appeared on the list. Only 28% of developers report noticeably less friction since adopting AI, and the share saving 10+ hours a week through AI fell from 68% in 2025 to 25-26% in 2026, as review and correction of AI output took up the gain.
- **Context is scattered across tools.** Stack Overflow's 2026 survey (30,903 responses) found that 75% of developers spend five or more hours a week searching for answers, 53% say information is spread across too many tools, 61% say important context lives in people's heads, and 79% at least sometimes discover important context only after starting a task. The context developers most want their AI agents to have is project goals or requirements (85%), then code and docs (73%), then prior decisions (44%).
- **Product teams ship faster but decide no faster.** Atlassian's State of Product 2027 (1,000 product professionals, fielded August 2026) found that 69% say decision-making has not sped up even with AI, 77% log feedback formally but 64% say it is not used consistently, 41% say feedback is spread across too many tools or channels, and only 4% can trace every roadmap decision to customer evidence. A separate Q4 2025 survey of about 250 product professionals found 40% run strategy, discovery, roadmaps and launch plans across multiple tools with little or no integration, and 40.5% are already consolidating product tools, mainly to cut cost (50%).
- **Customer requests travel through support and sales.** Practitioner write-ups describe the same loop: requests arrive in the support desk, Slack and sales notes; someone deduplicates them and counts the accounts behind each; a weekly "goalie" triages bugs to engineering and requests to product; the loop closes when the fix ships. Linear documents its own version of this loop publicly. The failure mode named again and again is a request left in a Slack thread with no owner, no status and no link back to the customer.
- **Meetings eat the planning roles.** Reclaim's 2025 analysis of 10,000+ Outlook users found product staff attend 13.0 meetings a week (they want 9.1) and engineers 10.5 (they want 7.2). Engineers get 12.5 hours of focus time against the 21.4 they want. Microsoft's 2025 telemetry found nearly a third of meetings now span time zones.
- **AI amplifies whatever system it lands in.** DORA's 2025 report (about 5,000 respondents) found 90% AI adoption and higher throughput, but also higher delivery instability and no reduction in friction or burnout. Its 2026 ROI report models a temporary productivity dip during adoption (a "J-curve") and warns that local gains are lost to downstream bottlenecks. Jellyfish's 2026 survey (636 respondents) found Claude Code is now the most-used AI coding tool and 84% call engineering productivity a top management concern.
- **Tool bills keep rising without new tools.** Zylo's 2026 index found portfolios flat in app count but spend up 8%, driven by AI tiers and price changes; 36% of licenses go unused. Atlassian raised Jira and Confluence Cloud list prices about 7% on 13 October 2026, Slack Business+ rose from $12.50 to $15 (annual) in 2025, Notion Business rose from $15 to $20 and Linear from $8/$14 to $10/$16 in 2026.
- **Org shape.** ICONIQ's engineering benchmark puts product at about 10-20% of R&D headcount, with engineering the rest. Benchmarkit's 2026 data puts median ARR per employee at $155K for companies with $5-20M ARR. Onboarding a new engineer still takes about a month to the tenth merged PR (DX, 33 days in its 2026 data, with AI use).

### Phase 1: Team profile

**Company**

| Field | Value (assumed) |
|---|---|
| Name | Cindral (fictional) |
| Product | Data-pipeline monitoring for mid-market data teams: a web app, a REST API, Python and dbt connectors, alerting into Slack and PagerDuty |
| Model | Annual subscriptions priced by monitored tables, with a self-serve trial and sales-led contracts |
| Customers | About 380 companies in the US, UK and EU; buyers are heads of data and platform engineering |
| Stage | Series B, about $14M ARR, 92 employees (about $152K ARR per employee) |
| Geography | Engineering and most product in Bengaluru (IST). Head of Product, one PM, one designer and product ops in Austin (US Central). Overlap is about two hours a day (IST 7:30-9:30 pm). |
| Compliance | SOC 2 Type II. Security policy asks for SSO on systems that hold customer data. |
| Pressure | Grow net revenue retention, win larger accounts that send security questionnaires, ship an enterprise tier, hire 8 engineers in 12 months |

**Company headcount (92)**

| Group | Headcount |
|---|---|
| Leadership (CEO, CTO, CRO, CFO) | 4 |
| Product and engineering (in scope) | 44 |
| Go-to-market (14 sales, 6 marketing, 10 CS and support, 4 solutions engineers) | 34 |
| G&A (finance, people, IT, security) | 10 |

**Product and engineering org (44)**

| Function | Roles | Headcount |
|---|---|---|
| Product | Head of Product (reports to CEO), 4 PMs, 1 product ops lead | 6 |
| Design | Design lead, 2 product designers | 3 |
| Engineering leadership | VP Engineering (reports to CTO), 4 engineering managers | 5 |
| Product squads | 4 squads (Connectors, Detection, Alerts and Workflow, Enterprise and Admin), 5 engineers each | 20 |
| Platform and SRE | Staff engineer (lead), 4 platform/SRE engineers | 5 |
| Architecture | 1 principal engineer | 1 |
| Quality | 3 QA / SDET engineers, shared | 3 |
| Data | 1 data engineer (internal analytics, usage metrics) | 1 |
| **Total** | | **44** |

Product is 9 of 44 (20%), at the top of ICONIQ's range, which fits a company building a new enterprise tier.

**Roles (summary)**

| Role | Daily work | Tools | Biggest friction | Attitude |
|---|---|---|---|---|
| PM (4) | Discovery calls, PRDs, backlog grooming, sprint planning, answering "when does X ship" from sales | Notion, Jira, Jira Product Discovery, Fireflies, Slack, HubSpot (read) | Retyping meeting outcomes into Jira; chasing who asked for a feature and how big the account is | Neutral to positive |
| Head of Product (1, US) | Roadmap, exec updates, big-customer calls | Same plus Google Slides | Weekly roll-up assembled from four squads | Champion if it cuts reporting |
| Product ops (1, US) | Feature-request intake, dedupe, roadmap hygiene, release notes | Slack, HubSpot, Intercom, JPD, spreadsheets | About 6 hours a week copying requests into JPD | Champion |
| Designers (3) | Figma work, design reviews, research synthesis | Figma, Notion, Fireflies, Loom | Research notes in Notion that engineers never open | Neutral |
| EMs (4) | 1:1s, sprint planning, unblocking, hiring, weekly status for the US sync | Jira, GitHub, Slack, Confluence | Two hours a week compiling status from Jira, GitHub and Slack | Mixed: one EM relies on story points |
| Engineers (20 squad + 1 principal + 1 data) | Code, review, RFCs, on-call rotation | GitHub, IDE with Claude Code or Copilot (some on Kiro), Jira, Confluence, Slack, Datadog, Sentry | Finding the current spec and the decision behind it; ticket upkeep | Skeptical of new tools; want fewer, not more |
| Platform/SRE (5) | Infra, incidents, postmortems, runbooks | PagerDuty, Datadog, Jira (incident tickets), Confluence runbooks | Runbooks out of date | Resistant: Jira workflows tuned for incidents |
| QA (3) | Test plans, regression, bug verification | Jira, spreadsheets, Loom | Bugs filed by CS without repro steps | Neutral |

**Workload (assumed)**

- Two-week sprints in Jira with story points; about 140 Jira issues closed per sprint.
- About 70 PRs merged a week (2 per engineer).
- 60-80 feature requests a week from the 34 GTM staff (Slack #product-feedback, HubSpot notes, Intercom tags) and about 25 bug reports a week from CS.
- In-scope meetings that produce follow-ups: 17 a week (2 sprint plannings, 4 grooming sessions, 3 design reviews, 2 RFC reviews, 6 customer and discovery calls). Average 45 minutes.
- Weekly deploy train plus continuous deploys; release notes every two weeks; 2-3 sev-2 incidents a month.
- 8 engineering hires planned in the next 12 months.

Consistency check: Reclaim's 2025 numbers (13 meetings a week for product, 10.5 for engineering) leave engineers with roughly 12-13 focus hours, which matches 2 PRs a week plus review load. The 17 in-scope meetings are a subset of the total meeting load.

**Work diversity.** A PM can run a discovery call at 9 am Austin time, rewrite a PRD section, triage requests, and then write the follow-up for a sprint planning that the Bengaluru team held overnight. An EM moves between 1:1s, an incident review, a hiring loop and the weekly status note. An engineer switches between a coding agent, PR review, a Confluence RFC and a Jira board several times an hour.

**Operations (idea to release to feedback)**

1. Request arrives: AE notes in HubSpot, CS tags in Intercom, a message in Slack #product-feedback. (Owner: GTM. Handoff 1: product ops copies into JPD weekly.)
2. Discovery: PM runs calls (Fireflies records), writes a PRD in Notion. (Handoff 2: PRD link pasted into JPD and later into Jira epics.)
3. Design: Figma files and a design review meeting; research notes in Notion. (Handoff 3: decisions from the review are typed into Jira by the PM.)
4. Technical design: RFC in Confluence, RFC review meeting. (Handoff 4: decisions recorded in Confluence comments or Slack.)
5. Planning: sprint planning in Jira with story points. (Handoff 5: action items from the meeting retyped by the EM or PM.)
6. Build: branches, PRs, reviews in GitHub; coding agents in the IDE. (Handoff 6: engineers update Jira status by hand; the GitHub-for-Jira app was installed but commit conventions were never enforced.)
7. Status: EMs compile a weekly written update for the Thursday US sync. (Handoff 7: pulled from Jira, GitHub and Slack.)
8. Release: release notes by product ops. (Handoff 8: product ops tells AEs and CSMs which requests shipped, from memory and JPD links.)
9. Support and bugs: CS files bugs in Jira; QA chases repro steps.

**Current tool stack (P&E-relevant, monthly list prices)**

| Tool | Purpose | Users | Monthly cost | Fate in this study |
|---|---|---|---|---|
| Jira Software Standard | Sprints, bugs, incidents | 52 (44 P&E + 8 CS/solutions) | 52 x $9.70 = $504.40 | Replaced in Phase 2 (Platform moves to Jira Free) |
| Confluence Standard | RFCs, runbooks, company handbook, security policies | 92 (company-wide) | 92 x $7.15 = $657.80 | Kept for the handbook and policies; no saving counted |
| Notion Plus | PRDs, research notes | 12 | 12 x $10 = $120 | Replaced by Motion |
| Jira Product Discovery Standard | Ideas board, roadmap | 5 creators | 5 x $10.50 = $52.50 | Replaced by a CRM feature-request database |
| Fireflies Business (annual) | Meeting notes | 15 | 15 x $19 = $285 | Partly replaced (meeting quota limits this; see Phase 3) |
| Slack Pro | Company chat, shared customer channels | 92 | 92 x $8.75 = $805 | Kept |
| Loom Business (annual) | Async demos, bug videos | 25 | 25 x $15 = $375 | Kept (KeilHQ has no screen-video recorder) |
| GitHub, CI, Datadog, Sentry, PagerDuty, Figma, coding agents | Code toolchain | Engineering | Not modeled | Kept, out of scope |
| HubSpot, Intercom, Gong | GTM systems | GTM | Not modeled | Kept; KeilHQ has no integration with them |

In-scope spend on the tools KeilHQ could replace: $962.40 a month. Planning and knowledge tools a typical engineer touches each week: Jira, Confluence, Notion, Slack, plus Fireflies emails (5). For a PM: Jira, JPD, Notion, Confluence, Slack, Fireflies, HubSpot (7).

**Constraints**

- SOC 2 policy asks for SSO on systems with customer data. Feature requests carry customer names and contract sizes.
- Engineers resist anything that adds a tool. Platform/SRE depend on Jira incident workflows.
- One EM runs capacity planning on story points and does not want to lose velocity charts.
- Shared Slack channels with about 40 customers cannot move.
- Budget: the CFO wants tool spend flat or lower.

### Phase 2: Product truth sheet (verified)

| Feature | What it does | Source | Limits / gaps |
|---|---|---|---|
| Spaces and roles | A space per team or project. Roles: owner, admin, manager, member. | `backend/src/migrations/000_consolidated_schema.sql` (`member_role`); `docs/core-features/projects/rbac.mdx` | Roles are coarse. No custom workflows per role. |
| Task views and statuses | List, Kanban (columns from the space's stages), Calendar, and an activity Track view. Statuses include backlog, todo, in-progress, in-review, testing, done. Subtasks, checklists, recurring tasks. | `docs/core-features/projects/task-views.mdx`; schema `task_status` | No timeline/Gantt view in code. |
| Dependencies | Blocked-by / blocking links. | Schema `task_dependencies` | |
| Member task approval | An org flag lets members create tasks as `pending`; space admins and managers approve or reject. | `docs/core-features/projects/rbac.mdx` | The flag is org-wide, so anyone who should create tasks directly needs a manager or admin role in that space. |
| "Sprints" | The task rail groups work into a current and next two-week window based on due dates, and a filter offers sprint windows. | `frontend/src/components/tasks/views/TaskListPane.tsx` (`getSprintStatus`), `ListView.tsx` | **No sprint object, no story points, no stored estimates.** The API accepts `story_points` and `time_estimate` but the service drops them before saving (`backend/src/services/org-task.service.ts`, line 607), and the schema has no such columns. The capacity widget therefore has no data. The product page `docs/product/features/tasks/sprints-and-capacity.mdx` describes story points and velocity that the code does not store. |
| GitHub integration | Per-user OAuth; link repos to spaces; GitHub issues become tasks and tasks can be pushed as issues; PR and contributor view in the task. A commit that mentions a task ID or a synced issue number (`fixes #123`) moves the task to in-progress, or to completed on the tracking branch. Opening a PR that references a task moves it to in-review. Webhooks with HMAC validation and an hourly polling fallback. | `docs/integrations-and-storage/github.mdx`; `backend/src/services/github-webhook.service.ts` | PRs that reference no task create a new `PR #...` task, and commits on the tracking branch that match no task create done `Commit: ...` tasks. That adds noise unless commit conventions are enforced. GitHub only; no GitLab or Bitbucket. |
| MCP server for IDE agents | Seven tools (`list_workspaces`, `find_tasks`, `get_task`, `start_work`, `log_activity`, `update_description`, `set_status`). Local stdio or hosted at `https://mcp.keilhq.in/mcp`. Agent notes show a "via agent" badge and never notify anyone; `done` requires the developer's confirmation. | `docs/integrations-and-storage/mcp-tools.mdx`, `mcp-ide-setup.mdx`, `agent-approvals.mdx`; `keil-mcp/templates/` | Ready-made templates exist only for Kiro and Antigravity. Other MCP clients (Claude Code, Copilot) are not documented. Tokens are bound to one org and nine routes; writes are rate-limited (30/min; comments 20/min). |
| Personal API tokens | `keil_pat_` tokens, hashed, expiring (90 days default), for the MCP server and task scripts. | `docs/integrations-and-storage/agent-api-tokens.mdx` | Can create and read tasks; cannot change assignees after creation, dependencies, or delete. |
| Motion docs | Block-based pages in folders inside a space; comments, sharing, public links, Markdown export, AI editor and brainstorm chat; files and Google Drive references. | `docs/core-features/motion/overview.mdx` | No Markdown or Confluence import. The Notion integration imports Notion pages **as tasks**, and exports Motion pages to Notion; it does not bring Notion docs into Motion. |
| Meetings | Chrome (MV3) extension records the meeting tab plus microphone, no bot; Sarvam transcription with diarization; summary with decisions, blockers and open questions; action proposals (create task, update task) that a person reviews and approves; save to Motion. | `docs/ai-intelligence/browser-meeting-recorder.mdx`; `backend/src/services/meeting-action-executor.service.ts`; `docs/product/features/meetings/summaries-and-action-proposals.mdx` | Browser-tab meetings only (no Zoom/Teams desktop app); Chromium browsers only; a click to start. A Recall.ai bot integration exists for Meet/Zoom/Teams but is set up per org with a separate Recall account and is aimed at CRM deals. |
| Meeting quota | Teams plan pools 30 minutes of recording per seat per month (44 seats = 22 hours a month). Admin overrides can raise an org's limit. | `backend/src/types/billing.ts` (`TEAMS_MEETING_SECONDS_PER_SEAT`); `backend/src/services/entitlement.service.ts` | No published price for extra minutes. |
| Global search | Searches tasks, Motion pages, folders and files, meeting recordings, CRM, mailbox, finance, spaces and people. | `backend/src/services/search/global-search.service.ts` | **Chat messages are not searchable** in global search. |
| AI assistant | Supervisor plus task, Motion, CRM, chat and GitHub specialists. Sees tasks, docs, meeting transcripts and summaries, CRM records, calendar, recent chat. Writes go through approval cards. | `docs/product/ai/what-the-ai-can-do.mdx`; `backend/src/mastra/agents/` | Usage pooled at 3M tokens per seat per month on Teams. |
| AI task summary | Each task keeps an AI summary refreshed from comments and batched agent notes. | `docs/integrations-and-storage/agent-approvals.mdx` | |
| CRM custom databases | Typed databases (people, companies, deals, custom) with your own fields, lists/pipelines and record detail with Activity, Notes and Tasks tabs; tasks can be created from a record. | `docs/core-features/crm/overview.mdx`, `record-detail.mdx` | No HubSpot, Salesforce, Intercom or Zendesk integration; data entry is by form or by hand. No automatic deduplication. |
| Forms | Classic or conversational forms with a public link (no login), submissions written into a CRM database. | `docs/core-features/crm/forms.mdx`; `docs/product/features/forms/overview.mdx` | A public link has no sign-in, so it relies on an unlisted URL. |
| Messages | Realtime DMs and group channels scoped to a space. | `docs/core-features/messages/overview.mdx` | No shared channels with other companies documented. Does not replace Slack for this company. |
| Analytics | A tasks-completed-per-day metric and dashboards built from CSV or live sources. | `backend/src/routes/analytics.routes.ts`; `frontend/src/components/analytics/` | No cycle time, lead time or DORA metrics. |
| Sign-in and security | Email/password, Google sign-in, TOTP two-factor. Paid plans: data not used for training. | `docs/database-and-security/authentication.mdx`; `backend/src/types/billing.ts` | **No SAML SSO or SCIM in code**, although the Teams plan lists `sso: true`. Offboarding is manual. |
| Pricing | Teams plan $25 per seat per month. | `docs/product/setup/account-and-workspace.mdx` | Verify current price before quoting. |
| Data export | Org-wide CSV/JSON export. | `docs/product/features/platform/data-export.mdx` | |
| Not available | Jira or Linear import, Slack integration, Sentry, Figma, Intercom, HubSpot. | `docs/integrations-and-storage/integrations.mdx` directory | |

### Phase 3: Pain-to-feature mapping

| # | Pain (specific) | Where it happens | Cost (from profile) | KeilHQ feature (verified) | How the flow changes | Residual gap |
|---|---|---|---|---|---|---|
| 1 | The current spec and the decision behind it live in four places: PRD in Notion, RFC in Confluence, idea in JPD, decision in a Fireflies email or Slack thread. | Engineers and designers opening a ticket and hunting for context | 44 people x 2.0 h/week of internal-context search (A3) = 88 h/week | Motion pages in each squad space linked to tasks; global search across tasks, docs and meetings; AI assistant that reads tasks, docs and transcripts | PRDs and RFCs are Motion pages in the squad space. The task links to its PRD, RFC and the meeting where it was decided. An engineer searches once or asks the assistant "why did we drop the Snowflake retry?" | Slack threads stay outside and are not searchable in KeilHQ. Confluence stays for the handbook. No import, so only active docs are moved by hand. |
| 2 | A PM in Austin retypes action items from Fireflies summaries into Jira after the Bengaluru team has signed off, so tickets appear the next working day. | Planning, grooming, design reviews, RFC reviews, customer calls (17 a week) | 17 x 20 min = 5.7 h/week of follow-up writing, plus about 1 working day of lag | Meetings recorder, AI summary (decisions, blockers, open questions), action proposals approved in a review drawer, save to Motion | The meeting host records in the browser tab. After the call the PM or EM opens the proposals, assigns owners and approves; tasks land in the squad space within minutes. | Only browser-tab meetings. The Teams pool (22 h/month) covers about 6 of the 17 weekly meetings. Customer calls stay on Fireflies unless the org limit is raised. |
| 3 | EMs compile a weekly written status from Jira, GitHub and Slack for the US sync; PMs answer "when does X ship" pings from sales. | EMs, Head of Product, PMs | 4 EMs x 2 h + 1.5 h (Head of Product) + 4 PMs x 1.5 h = 15.5 h/week | GitHub-driven status (PR opened to in-review, merge to completed), AI task summaries, AI assistant over tasks and meeting notes | The task already shows its PR, its last agent note and an AI summary. The EM asks the assistant for a squad digest and edits it, instead of assembling it. | Works only after tasks move to KeilHQ (Phase 2). Depends on commit and PR conventions. |
| 4 | Engineers update Jira status and paste PR links by hand. | ICs, many times a week | 35 engineers (squads, platform, QA... see A5) x 1 h/week = 35 h/week | GitHub sync; MCP server so the coding agent logs notes and status from the IDE | A PR that says `fixes #123` moves the task. Engineers on Kiro or Antigravity let the agent call `start_work` and `log_activity`; `done` waits for their confirmation. | Templates only for Kiro and Antigravity; most of this team uses Claude Code or Copilot. Unmatched PRs and commits create noise tasks. |
| 5 | Feature requests arrive in Slack, HubSpot and Intercom; product ops copies them into JPD weekly; PMs then chase which customer asked and how large the account is. | Product ops, PMs, GTM | 6 h/week (product ops) + 4 PMs x 1 h = 10 h/week | Classic form with required fields (account, contract size band, problem, source link) writing into a CRM custom "Feature requests" database related to a "Customers" database; Kanban list as the triage board; linked tasks from the record | AEs and CSMs submit the form from a bookmarked link. The weekly product goalie merges duplicates by hand, moves records along the triage board, and creates linked tasks. When a task ships, product ops filters requests by status to tell the right AEs. | No HubSpot or Intercom sync, so it is one more form for GTM. No automatic dedupe. Public form link has no login. |
| 6 | Sprint planning and capacity run on story points and velocity in Jira. | EMs, PMs | Not a time cost; a working method | **Not solved.** KeilHQ groups tasks into two-week due-date windows; it stores no estimates and no sprint objects. | Squads that move plan by due-date windows and WIP limits on the Kanban board. The EM who depends on velocity keeps it in a spreadsheet or the squad does not move. | Real gap and a go/no-go criterion. |
| 7 | New engineers spend their first month asking where things are. | 8 hires a year, plus their onboarding buddies | Not modeled (overlaps with row 1) | Same as row 1, plus recorded design and RFC reviews in the space | A new hire reads the squad space: PRDs, RFCs, decisions and recordings in one tree. | Benefit is plausible but unquantified here. |
| 8 | Security policy asks for SSO. | Security, IT | Risk, not hours | **Not solved.** Google sign-in plus enforced TOTP 2FA is available. | Security accepts Google sign-in through the company's Google Workspace as a compensating control for the pilot. | No SAML or SCIM. If SSO is a hard rule, adoption stops at a pilot. |
| 9 | Incidents and on-call. | Platform/SRE | n/a | Unaffected. | PagerDuty, Datadog and Slack stay. Postmortems may live in Motion. | Platform keeps Jira Free (up to 10 users) for incident tickets. |

**Coverage by department:** Product (rows 1, 2, 3, 5), Design (1, 2), Engineering leadership (2, 3, 6), Squads (1, 4, 7), Platform/SRE (4, 9; mostly unaffected), QA (bug intake via row 5 form, testing status in the Kanban), Data engineer (row 1 only), GTM (row 5, submit only).

---

## Case study

### How a 44-person product and engineering team at a B2B SaaS company could win back 18 to 76 hours a week with KeilHQ (expected about 48), without lowering its tool bill

### Snapshot

| | |
|---|---|
| Company | Cindral (fictional), data-pipeline monitoring SaaS, Series B, about $14M ARR |
| Team in scope | 44: product 6, design 3, engineering leadership 5, four squads of 5, platform/SRE 5, principal 1, QA 3, data 1 |
| Locations | Bengaluru (40) and Austin (4), two hours of overlap a day |
| Stack before (replaceable part) | Jira, Notion, Jira Product Discovery, Fireflies: $962.40 a month |
| Kept | Slack, Confluence (handbook), GitHub, Figma, Loom, Datadog, Sentry, PagerDuty, HubSpot, Intercom, coding agents |
| KeilHQ modules | Spaces and tasks, GitHub sync, Motion, Meetings, global search, AI assistant, CRM custom database with a form, MCP server for IDE agents |
| Rollout | 12 weeks in two phases with a go/no-go gate at week 8 |
| Modeled result | 18 / 48 / 76 hours a week (low / expected / high); tool spend up $138 to $928 a month |

### Situation

Cindral sells a monitoring product to data teams at about 380 mid-market companies. Its product and engineering org is 44 people: four product squads of five engineers, each with an EM and a PM, plus a platform team, a principal engineer, three QA engineers, three designers and a product ops lead. Engineering sits in Bengaluru. The Head of Product, one PM, one designer and product ops sit in Austin.

The team ships well. It merges about 70 PRs a week, most engineers use a coding agent every day, and it deploys continuously. The friction is in everything around the code. A feature starts as a request in Slack or HubSpot, becomes an idea in Jira Product Discovery, a PRD in Notion, an RFC in Confluence, a design review recorded in Fireflies, and finally an epic in Jira. Each step is a handoff, and the two-hour time-zone overlap turns each handoff into a day.

### Challenge

**The PM in Austin.** Neha (illustrative) runs two discovery calls and the Connectors squad's grooming session in the morning. Fireflies emails her the summaries. She rewrites the action items as Jira tickets in the afternoon, after the Bengaluru engineers have logged off, so they find the tickets the next morning. Then a sales rep asks in Slack whether the Snowflake connector fix will ship this month. She opens Jira, then GitHub, then the squad channel to find out.

**The engineer in Bengaluru.** Rohan (illustrative) picks up a ticket that links to an epic, which links to a Notion PRD that is two versions behind the RFC in Confluence. The decision to drop automatic retries was made in a design review, and the only record is a Fireflies email he never received. He asks the principal engineer, who is in another time zone's meeting. Stack Overflow's 2026 survey found 79% of developers sometimes learn the important context only after they start; Rohan does it most weeks.

**The EM.** Every Wednesday, Kavya (illustrative) spends about two hours building the status note for the Thursday US sync from Jira, GitHub and Slack. Jira status is stale because engineers update it by hand, and the GitHub app was installed but nobody follows a commit convention.

**Product ops.** Sneha (illustrative) spends about six hours a week copying 60-80 feature requests a week from Slack, HubSpot and Intercom into JPD. Half arrive without the account name, so nobody can say how much revenue sits behind each request. This matches Atlassian's finding that only 4% of product teams can trace every roadmap decision to evidence.

Across the org, the modeled cost of these handoffs is about 154 hours a week (Appendix A), about 3.5 hours per person. If nothing changes, the 8 planned engineering hires each go through the same month of hunting for context, and the enterprise tier ships into a roadmap whose customer evidence nobody can find.

### Solution

**Spaces.** One space per squad, one for platform, and a "Product hub" space for strategy docs, the feature-request database and cross-squad meetings. EMs and PMs are space admins. Engineers are managers in their own squad space so they can create tasks directly, because member-created tasks go to approval.

**Engineering (squads, principal, QA, data).** Each squad links its repos to its space. Tasks are pushed to GitHub as issues where the squad wants it, and the team adopts one rule: every PR title or body names the issue (`fixes #123`) or the task ID. A PR then moves its task to in-review, and the merge to `main` closes it. QA uses the `testing` stage on the Kanban board. Engineers who already use Kiro (and two who switch from Copilot to try it) connect the KeilHQ MCP server, so their agent logs short notes and status on the task they are working on.

**Product and design.** Active PRDs and RFCs move to Motion pages inside the squad space, linked from the tasks they describe. Design reviews, RFC reviews and sprint planning are recorded with the browser extension, and the host approves the proposed tasks right after the call. The product hub holds a "Customers" database and a "Feature requests" database with required fields for account, contract size band, problem statement and source link. AEs and CSMs submit through a classic form. The weekly product goalie merges duplicates, moves records through a triage board, and creates linked tasks.

**Leadership.** The Head of Product and EMs ask the AI assistant for squad digests built from tasks, PR states, agent notes and meeting summaries, then edit them before sending.

**What does not change.** Slack stays the company's chat and the home of 40 shared customer channels. Confluence stays for the handbook and security policies. GitHub, Figma, Loom and the observability tools stay. Platform/SRE keep incident tickets in Jira Free.

### Rollout

| Week | Step | Owner |
|---|---|---|
| 0 | Baseline: a two-question pulse survey on weekly search and status time; count recurring meetings; agree gate criteria | VP Engineering, product ops |
| 1 | Create spaces and roles; connect GitHub repos; set the tracking branch; security reviews Google sign-in with enforced 2FA | Product ops, one EM |
| 1-2 | Move about 40 active PRDs and RFCs to Motion by hand; export the Notion archive and store it as files in Motion; cancel Notion and JPD at the end of week 2 | PMs, product ops |
| 2 | Build the feature-request database and form; backfill the top 100 open requests | Product ops |
| 2-6 | Record planning, design reviews and RFC reviews (about 6 meetings a week, within the 22-hour pool); trim Fireflies to 5 seats for customer calls | PMs, EMs |
| 3 | MCP server for volunteers on Kiro or Antigravity | Principal engineer |
| 8 | **Gate.** Move to Phase 2 only if: (a) at least 70% of the 44 use KeilHQ search or docs weekly; (b) squads accept planning without story points; (c) security accepts the sign-in setup | VP Engineering, Head of Product, security lead |
| 8-10 | Connectors and Enterprise squads move task tracking; a script with a personal API token copies their open Jira backlog (about 300 issues, under the 30-writes-a-minute limit); two weeks in parallel | Two EMs |
| 10-12 | Detection and Alerts squads follow; Platform moves incident tickets to Jira Free; Jira paid plan cancelled at the next renewal | EMs, staff engineer |

**Champions:** product ops (row 5 saves her the most time) and the Enterprise squad's EM. **Resistance:** the platform lead, whose Jira incident workflow does not move, and the EM who plans on story points. The plan handles the first by leaving incidents out of scope and the second by making story points an explicit gate. If his squad will not drop them, it stays on Jira and the paid plan is not cancelled, which lands the result between the low and expected cases. Senior engineers who resist new tools are asked to change one habit only: name the issue in the PR.

### Results (modeled)

| Metric | Before | After (expected) | Range (low to high) | Assumption |
|---|---|---|---|---|
| Internal-context search time | 88 h/week | 61.6 h/week | 48.4 to 74.8 | A3 |
| Meeting follow-up writing | 5.7 h/week | 4.6 h/week | 1.7 to 4.9 | A4 |
| Status compilation and "when does X ship" pings | 15.5 h/week | 9.3 h/week | 6.2 to 13.9 | A5 |
| Feature-request consolidation | 10 h/week | 6 h/week | 4 to 7.5 | A6 |
| IC ticket upkeep | 35 h/week | 24.5 h/week | 17.5 to 35 | A7 |
| **Total time recovered** | | **48 h/week** | **18 to 76** | Sum |
| Meeting-to-ticket lag (recorded meetings) | About 1 working day | Same day, minutes after the call | | A8 |
| Feature requests with account and size attached | About 30% | 80-95% | | A9 |
| Planning and knowledge tools per engineer | 5 | 3 (KeilHQ, Slack, Confluence read-only) | | Profile |
| Tool spend (in scope) | $962.40/month | $1,195.50/month | $1,100 to $1,889.90 | A10 |

Forty-eight hours a week is about 1.1 hours per person, or a little over one full-time person's capacity spread across 44 people. It is a small dent in the 10+ hours Atlassian's surveys say developers lose, which is the point: KeilHQ removes handoffs, not meetings or technical debt.

**Money.** At an India-based loaded rate of $32 an hour (A1), the expected case is worth about $71,000 a year in recovered capacity against a net tool cost increase of about $2,800 a year and a one-time setup cost of about $8,000. At a US loaded rate of $98 an hour (DORA's $176,000 example), the same hours are worth about $217,000. These are capacity figures, not cash: they become money only if the team ships more or delays a hire. Allowing for a six-week dip while people learn the tool, payback comes in about the fourth month in the expected case and about the sixth month in the low case.

**By role.** PMs stop retyping meeting outcomes for recorded meetings and stop chasing account details. EMs edit a digest instead of building one. Engineers find the spec, the RFC and the decision on the task. Product ops spends her time on triage instead of copying. Designers' research is next to the work it shaped. QA gets bug reports with required repro fields. Platform/SRE see little change.

### What stays outside KeilHQ, and the open gaps

- **Slack**, because of 40 shared customer channels and company-wide use. Decisions made in Slack threads stay out of KeilHQ search.
- **Confluence** for the handbook and security policies; no saving counted.
- **Jira Free** for Platform incident tickets.
- **Fireflies** (5 seats) for customer calls, because the Teams plan pools only 30 recording minutes per seat per month and extra minutes have no published price.
- **Code toolchain:** GitHub, CI, Figma, Loom, Datadog, Sentry, PagerDuty and coding agents.
- **GTM systems:** HubSpot and Intercom, with no integration, so feature requests need a separate form.
- **Gaps that could stop adoption:** no SAML SSO or SCIM; no sprint objects, story points or velocity; no Jira import; MCP templates only for Kiro and Antigravity while most engineers use Claude Code or Copilot; noise tasks from PRs and commits that reference no task.

### What they could use instead

| Option | Monthly cost for 44 (list) | Strength | Weakness for Cindral |
|---|---|---|---|
| Status quo | $962.40 in scope, rising about 7% a year | No change cost | Every handoff above stays |
| Atlassian Teamwork Collection (Jira, Confluence, Loom, Rovo) plus JPD | From about $14 per user (Standard, Nov 2026 list, varies by tier) plus JPD creators | Keeps Jira workflows, story points and incident setup; Rovo AI search across Atlassian apps; SSO through Atlassian Guard on higher tiers | Still no meeting-to-task flow; PRDs stay split unless Notion users move to Confluence; per-seat price applies to every enabled user |
| Linear Business plus Notion Business | $16 + $20 per user (annual) | Fast tracker with cycles, triage, customer requests, Intercom and Zendesk integrations; Notion notetaker and agents | Two tools and two bills; meeting decisions still need wiring |
| KeilHQ Teams | $25 per seat | Specs, meetings, requests, tasks and GitHub status in one space with one search and one AI assistant | No sprints, estimates or SSO; meeting quota; no GTM integrations |

For a team that lives on story points or must have SSO today, the Atlassian path is the safer choice. KeilHQ fits a team whose main cost is context lost between docs, meetings and tickets, and which is willing to plan by dates and WIP instead of points.

### Value proposition

**For product and engineering teams at B2B software companies who lose more time between tools than inside them, KeilHQ puts the spec, the decision, the meeting, the customer request and the task in one space linked to GitHub, so an engineer can find why something is being built and a PM can see where it stands without asking.**

- **One place to look.** PRDs, RFCs, meeting recordings and tasks in the same space, searchable together and readable by the AI assistant.
- **Meetings that end as tasks.** Planning and review calls become approved tasks minutes after they end, which matters most when the team spans time zones.
- **Status from the code.** PRs and merges move tasks; coding agents can log progress through MCP.
- **Requests with evidence.** Customer requests arrive with the account and contract size attached and stay linked to the work that answers them.

**Good fit:** 20-80 person P&E orgs, GitHub-based, multi-time-zone, with docs split across two or more tools, and willing to plan without story points.
**Poor fit today:** teams that require SAML SSO or SCIM, depend on estimate-based capacity planning, run on GitLab or Bitbucket, or need their tracker wired to Intercom, Zendesk or Salesforce.

---

## Appendix A: Assumptions and calculations

**A1. Loaded hourly rates.** India: average CTC across the P&E mix of about ₹38 LPA (Instahyre and HireStepX 2026 bands for product-company engineers and PMs), loaded x1.25 = ₹47.5 lakh, at ₹88/$ = about $54,000, over 1,700 working hours = **$32/hour**. US: DORA's 2026 ROI example uses $176,000 fully loaded; over 1,800 hours = **$98/hour**. Annual figures use 46 working weeks.

**A2. Effect sizes** follow the skill's guidance ranges (search 20-50%, status assembly 40-80%, notes-to-tasks 40-70%), cut down where KeilHQ covers only part of the flow. Low = Phase 1 only (docs, meetings, requests; Jira kept). Expected = Phase 2 for the four squads. High = Phase 2 plus a raised meeting limit and wider MCP use.

**A3. Internal-context search.** 44 people x 2.0 h/week. Stack Overflow 2026 says 75% spend 5+ hours a week searching; we assume 2 of those hours are spent on internal specs, decisions and ticket history that KeilHQ can hold (the rest is code, external docs and Slack). Reduction 15% / 30% / 45%. Saved: 13.2 / 26.4 / 39.6 h/week. Capped because Slack threads stay outside KeilHQ search.

**A4. Meeting follow-ups.** 17 meetings x 20 min = 5.7 h/week. The Teams pool is 44 x 30 min = 22 h/month, which covers about 6 meetings of 45 minutes a week. Low: 6 meetings x 20 min x 40% = 0.8 h. Expected: 6 x 20 x 55% = 1.1 h. High (raised limit): 17 x 20 x 70% = 4.0 h.

**A5. Status and pings.** 4 EMs x 2 h + Head of Product 1.5 h + 4 PMs x 1.5 h = 15.5 h/week. Reduction 10% (Phase 1: meeting summaries and docs only) / 40% / 60%. Saved: 1.6 / 6.2 / 9.3 h/week.

**A6. Feature requests.** Product ops 6 h + 4 PMs x 1 h = 10 h/week. Reduction 25% / 40% / 60%. Saved: 2.5 / 4.0 / 6.0 h/week. The form adds a step for GTM; we assume it replaces their Slack post rather than adding to it.

**A7. IC ticket upkeep.** 35 people who update tickets (20 squad engineers, 5 platform, 3 QA, 1 principal, 1 data, 4 EMs, 1 VP Engineering) x 1 h/week = 35 h/week. Reduction 0% (Phase 1) / 30% / 50%. Saved: 0 / 10.5 / 17.5 h/week. Expected assumes the PR-naming rule is followed and only Kiro users run MCP.

**Totals:** 18.1 / 48.2 / 76.4 h/week. Annual: 830 / 2,217 / 3,514 hours. At $32: $26,570 / $70,950 / $112,460. At $98: $81,370 / $217,290 / $344,410. No hour is counted twice: A3 is searching, A5 is managers assembling status, A7 is ICs updating tickets.

**A8. Meeting-to-ticket lag.** Before: the PM writes tickets after the Bengaluru team signs off, so they appear the next working day. After: the host approves proposals at the end of the call. Applies only to recorded meetings.

**A9. Request completeness.** Before: about 30% of JPD entries carry an account name and contract size (assumed from product ops' description). After: required form fields; 80-95% allows for requests still entered by hand from Slack.

**A10. Tool spend.**

| | Low | Expected | High |
|---|---|---|---|
| KeilHQ Teams (44 x $25) | $1,100.00 | $1,100.00 | $1,100.00 |
| Notion cancelled | -$120.00 | -$120.00 | -$120.00 |
| JPD cancelled | -$52.50 | -$52.50 | -$52.50 |
| Fireflies seats cancelled | $0 (keep 15) | -$190.00 (keep 5) | -$285.00 (keep 0) |
| Jira paid cancelled (Platform on Jira Free) | $0 | -$504.40 | -$504.40 |
| Raised meeting limit | n/a | n/a | Not priced; excluded |
| **Net change per month** | **+$927.50** | **+$233.10** | **+$138.10** |
| Net change per year | +$11,130 | +$2,797 | +$1,657 |

Remaining in-scope spend after the change (KeilHQ plus kept seats of replaced tools): low $1,889.90 (KeilHQ, Jira, 15 Fireflies seats), expected $1,195.50, high $1,100.00.

**A11. One-time cost.** Low (Phase 1 only): setup 24 h + doc migration 40 h + training 44 x 2 h = 152 h, about $4,860 at $32. Expected and high add backlog migration 48 h and a two-week parallel run of 44 h: about 244 h, about $7,800 at $32 ($23,900 at $98).

**A12. Year one.** Steady-state net capacity value (value minus net tool cost): $15,440 / $68,150 / $110,800 at $32. Subtract one-time cost for year one. Payback assumes no gain in the first six weeks (a learning dip, following the J-curve idea in DORA's 2026 ROI report) and Phase 2 gains from week 12: about month 4 in the expected case and month 6 in the low case.

**Sensitivity.** If the team were 30% smaller (31 people), hours and tool costs scale roughly together and the conclusions hold. If it were 30% larger (57 people), the meeting pool grows with seats, which helps A4, but the story-point gate gets harder because more squads must agree.

## Appendix B: Feature sources

All paths are relative to the repo root.

- Tasks, views, statuses, dependencies: `docs/core-features/projects/task-views.mdx`, `backend/src/migrations/000_consolidated_schema.sql`
- Approval and roles: `docs/core-features/projects/rbac.mdx`
- Sprint windows and the missing estimates: `frontend/src/components/tasks/views/TaskListPane.tsx`, `frontend/src/components/tasks/views/ListView.tsx`, `backend/src/services/org-task.service.ts`
- GitHub: `docs/integrations-and-storage/github.mdx`, `backend/src/services/github-webhook.service.ts`
- MCP and tokens: `docs/integrations-and-storage/mcp-tools.mdx`, `mcp-ide-setup.mdx`, `agent-api-tokens.mdx`, `agent-approvals.mdx`, `keil-mcp/templates/`
- Motion and Notion: `docs/core-features/motion/overview.mdx`, `docs/integrations-and-storage/notion.mdx`
- Meetings: `docs/ai-intelligence/browser-meeting-recorder.mdx`, `docs/product/features/meetings/summaries-and-action-proposals.mdx`, `backend/src/services/meeting-action-executor.service.ts`, `docs/integrations-and-storage/crm-integrations.mdx` (Recall bot)
- Quotas and plans: `backend/src/types/billing.ts`, `backend/src/services/entitlement.service.ts`, `docs/product/setup/account-and-workspace.mdx`
- Search: `backend/src/services/search/global-search.service.ts`
- AI assistant: `docs/product/ai/what-the-ai-can-do.mdx`, `backend/src/mastra/agents/`
- CRM and forms: `docs/core-features/crm/overview.mdx`, `docs/core-features/crm/record-detail.mdx`, `docs/core-features/crm/forms.mdx`, `docs/product/features/forms/overview.mdx`
- Messages: `docs/core-features/messages/overview.mdx`
- Analytics: `backend/src/routes/analytics.routes.ts`, `frontend/src/components/analytics/`
- Sign-in: `docs/database-and-security/authentication.mdx`
- Data export: `docs/product/features/platform/data-export.mdx`

## Appendix C: Research sources (checked December 2026)

Surveys and reports:
- Atlassian, State of Developer Experience 2026 (1,155 developers, 405 leaders; vendor): atlassian.com/teams/software-development/state-of-developer-experience-2026. Friction figures as reported by InfoQ (27 Oct 2026) and LeadDev (28 Oct 2026).
- Atlassian, State of Developer Experience 2025 (3,500 respondents; vendor), for the 68% figure.
- Stack Overflow Developer Survey 2026 (30,903 responses, published 6 Oct 2026): survey.stackoverflow.co/2026, Knowledge and AI sections.
- Atlassian, State of Product 2027 (1,000 product professionals, fielded 13-26 Aug 2026; vendor).
- State of Product Management 2026 (about 250 product professionals, Q4 2025; published via HubSpot-hosted PDF).
- DORA, State of AI-assisted Software Development 2025 (4,867 respondents) and ROI of AI-assisted Software Development (v2026.1, April 2026); InfoQ summary, 11 May 2026.
- Jellyfish, 2026 State of Engineering Management (636 respondents, March 2026; vendor).
- DX, developer ramp-up data (April 2026) and State of AI Impact in Engineering Q2 2026 (vendor).
- Reclaim, Microsoft Outlook Productivity Trends Report (May 2025; vendor).
- Microsoft Work Trend Index, "Breaking down the infinite workday" (June 2025).
- Zylo, 2026 SaaS Management Index (January 2026; vendor).
- ICONIQ, Building Engineering and Product Teams (2024 engineering series).
- Benchmarkit 2026 B2B SaaS and AI-Native Performance Benchmarks, as summarized by SaaSRise and The SaaS CFO (October 2026).
- Instahyre, Software Engineer Salary in India 2026 (May 2026); HireStepX Indian Startup Engineer Salary Report (July 2026); PM salary aggregators (June and September 2026).

Practitioner workflows:
- Linear, "How our Customer Experience team works in Linear" and "How we use Linear Agent at Linear" (vendor).
- IssueLinker, "Managing Feature Requests: Support to Engineering" (June 2026).
- Spedy, "SaaS product teams: one pipeline from ticket to roadmap" (May 2026).

Pricing (list prices, USD):
- Jira and Confluence Cloud price change of 13 Oct 2026: Atlassian FAQ as reported by Tech Help Canada (9 Oct 2026), Huck and Nuclino (October 2026).
- Jira Product Discovery and Productboard: Atlassian pricing page and comparison posts (Aug-Nov 2026).
- Atlassian Teamwork Collection: atlassian.com/collections/teamwork/pricing; Easy8 guide (24 Nov 2026).
- Slack: slack.com/pricing and the June 2025 pricing announcement.
- Linear: linear.app/pricing (2026). Notion: notion.com/pricing (2026).
- Fireflies: fireflies.ai/pricing. Loom: plan comparisons checked October 2026. Otter: otter.ai/pricing.
