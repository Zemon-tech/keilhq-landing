# KeilHQ Use Case Library

> Purpose: someone reading these pages should be able to decide, without a sales call, whether KeilHQ fits their team. Every page names who it is for, what it replaces, what it costs, and where it falls short.
>
> Status: working drafts in `docs/plans/` (outside the Mintlify site). Before publishing, convert to `.mdx`, register in `docs/docs.json`, and fill the screenshot slots (see "Screenshots" below).
>
> Evidence rules: features were checked against the docs and the code in this repo (December 2026). Where a doc claims something the code does not show, the page leaves it out and the claim is listed in section 7. Market figures come from public 2025-2026 sources; vendor-run surveys are labeled. Dollar figures are list prices in USD and change often.

## 1. The library

| # | Use case | Typical owner | Page |
|---|---|---|---|
| 1 | Run projects and track delivery | Project manager, ops lead, founder | [uc01](uc01-project-delivery.md) |
| 2 | See team progress and workload without status meetings | Managers, founders | [uc02](uc02-team-progress-and-workload.md) |
| 3 | Manage clients and collaborate with them | Account manager, agency lead, CS | [uc03](uc03-client-management-and-collaboration.md) |
| 4 | Onboard clients with CRM Lists | Account manager, CS, ops | [uc04](uc04-client-onboarding-with-crm-lists.md) |
| 5 | Generate leads | Founder, growth, SDR | [uc05](uc05-lead-generation.md) |
| 6 | Manage leads and pipeline | Sales lead, founder, RevOps | [uc06](uc06-lead-management-and-pipeline.md) |
| 7 | Enrich and research leads | SDR, founder, RevOps | [uc07](uc07-lead-enrichment-and-research.md) |
| 8 | Track product development, from feedback to release | Head of product, PMs, EMs | [uc08](uc08-product-development-tracking.md) |
| 9 | Track engineers and their AI agents | Engineering manager, tech lead | [uc09](uc09-engineer-and-ai-agent-tracking.md) |
| 10 | Turn meetings into owned work | Everyone who holds meetings | [uc10](uc10-meeting-to-action.md) |
| 11 | Build skills and agents to improve your process | Ops lead, power users, admins | [uc11](uc11-skills-and-custom-agents.md) |
| 12 | Keep shared context that humans and agents can read | Founder, chief of staff, tech lead | [uc12](uc12-shared-context-for-humans-and-agents.md) |
| 13 | Go from deal to invoice to cash | Founder, finance, account manager | [uc13](uc13-deal-to-invoice-to-cash.md) |
| 14 | Consolidate tools and cut the software bill | Founder, ops, finance | [uc14](uc14-tool-consolidation-and-bill-reduction.md) |
| 15 | Run a one-person or very small team | Solo founder, freelancer, indie builder | [uc15](uc15-solo-and-micro-team-operating-system.md) |
| 16 | Plan roadmaps, sprints and milestones | Project manager, product lead, founder | [uc16](uc16-project-planning-roadmap-and-milestones.md) |
| 17 | Run books, transactions and finance reports | Founder, finance lead | [uc17](uc17-finance-books-and-reporting.md) |
| 18 | Use team chat and one triaged inbox | Everyone, account managers | [uc18](uc18-team-conversation-and-mailbox-triage.md) |
| 19 | Keep docs, wiki, files, forms and feedback | Ops lead, product, team leads | [uc19](uc19-docs-wiki-forms-and-feedback.md) |
| 20 | Take a support ticket to resolution | Support lead, account manager, engineering manager | [uc20](uc20-support-ticket-to-resolution.md) |
| 21 | Use the AI assistant for research and workspace work | Everyone | [uc21](uc21-ai-assistant-research-and-agentic-work.md) |

Shared copy-paste material (CRM field sets, naming rules, skill and agent templates, checklists): [templates-and-playbooks.md](templates-and-playbooks.md).

Case studies these pages draw on (all illustrative, with modeled numbers):

| Case study | Team |
|---|---|
| [Growth, marketing and automation agency](../case-studies/growth-agency-consulting-automation.md) | Agency, about 10 people |
| [In-house growth and GTM team](../case-studies/product-led-growth-gtm-team.md) | 11 people, AI product company |
| [Operating core: RevOps, CXO, founder's office, finance](../case-studies/revops-founders-office-finance.md) | 120-person company's core team |
| [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md) | 1 person |
| [B2B AI product company](../case-studies/b2b-ai-product-company-voice-vision.md) | 25 people |
| [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md) | 44 people |
| [Deeptech hardware product team](../case-studies/deeptech-hardware-product-development-team.md) | 38 people |
| [Agritech product team](../case-studies/agritech-product-development-team.md) | 28 people |
| [Healthtech product team](../case-studies/healthtech-product-development-team.md) | 36 people |
| [Sector comparison](../case-studies/sector-comparison-saas-deeptech-agritech-healthtech.md) | Side-by-side |

## 2. Should you use KeilHQ? A 60-second check

Answer for your team. Each "yes" in the first list points toward KeilHQ; each "yes" in the second list is a reason to wait or to use it only alongside other tools.

**Points toward KeilHQ**

1. You have 2 to 50 people and pay for four or more separate tools to run docs, tasks, meetings, CRM and scheduling.
2. The same fact is typed into two tools (a meeting decision into a ticket, an email request into a task, a won deal into a project).
3. People spend real time asking "where is the spec?" or "what did we decide?".
4. You use AI assistants and want them to read your actual tasks, docs and meetings, not a pasted summary.
5. You sell through relationships (agency, consultancy, B2B services, founder-led sales) and delivery follows the sale.
6. Your meetings are in English or an Indian language, often mixed.
7. You work on desktops or laptops.

**Reasons to wait, or to run KeilHQ next to other tools**

1. You need SAML SSO or SCIM from every vendor. There is none in the code today.
2. You plan with story points, sprints and velocity, or need Jira-style workflow rules. Estimates are not saved.
3. Your people work mainly on phones. There is no mobile app, and the web app shows a desktop-only screen on phones.
4. You need a help desk (queues, SLAs, shared inbox) or an ATS, HRIS, payroll, or full accounting.
5. You handle regulated personal data (patient records, payment card data) and need a signed processing agreement, a sub-processor list or a certification report. None is published in the docs.
6. You have 100+ people. The docs themselves say large-enterprise features are in progress.
7. You are on free tiers of Linear, Notion and a free CRM today. KeilHQ will cost more; the case rests on time saved, not money.

If you have mostly "points toward" answers and one or two "wait" answers, run a 30-day pilot on one workflow (see each page's rollout section). If your "wait" answer is SSO, mobile or patient data, wait.

## 3. Which teams is KeilHQ for?

Fit ratings: **Strong** (best option or close), **Good** (works well with a known gap), **Partial** (use for part of the job), **Not today** (use something else).

| Team | Fit | Why | Where alternatives win | Pages |
|---|---|---|---|---|
| Solo founder, freelancer, indie builder | **Strong** | One personal workspace for tasks, docs, CRM, invoices, booking and AI; plan cost is one seat | Free tiers if you only need tasks and notes | 15, 5, 13 |
| Small agency or consultancy (5-30) | **Strong** | Client space, CRM, mailbox, meetings, invoices linked; client sharing by link | No timesheets or billable-hour tracking; no client login portal; invoices have no online pay link | 3, 4, 10, 13 |
| Early-stage startup (5-40), all functions | **Strong** | Docs, tasks, meetings, CRM and AI share one context | Linear and Notion beat it on depth in their own areas | 1, 8, 12, 14 |
| Founder's office, chief of staff, RevOps | **Good** | Cross-team tasks, meeting capture, CRM, finance view, skills for repeatable work | BI and planning tools stay for models and dashboards | 2, 6, 12 |
| Product management | **Good** | Feedback, specs, interviews and tasks linked; AI reads them | No scoring, roadmap or timeline views; Productboard and Jira Product Discovery are deeper | 8, 10 |
| Engineering (under 40, GitHub) | **Good** | Task sync with PRs, specs beside code work, MCP for IDE agents | No sprints, estimates, cycle time, GitLab or Bitbucket; Linear and Jira are stronger trackers | 8, 9 |
| AI-assisted engineering (agents write code) | **Good** | Agents log notes and status on tasks through MCP, labeled "via agent", with approvals | MCP exposes tasks only (seven tools); templates cover Kiro and Antigravity only | 9, 11, 12 |
| Sales, founder-led or small team (up to about 10) | **Good** | Custom CRM, Lists, forms, Meta and WhatsApp intake, web prospecting, enrichment, touch ledger | No email sequences, dialer, forecasting or lead scoring; Pipedrive, HubSpot and Apollo are deeper | 5, 6, 7 |
| Outbound SDR team at volume | **Partial** | Prospecting and enrichment help; no sending engine | Apollo, Clay and sequencing tools | 5, 7 |
| Marketing and growth | **Partial** | Briefs, campaign tasks, forms and attribution capture | No email campaigns, social scheduling, SEO or web analytics | 5, 1 |
| Customer success and account management (B2B) | **Good** | Account records, onboarding lists, meetings, renewals as tasks | Gainsight-type health scoring is not there | 3, 4 |
| Customer support (tickets, queues, SLAs) | **Not today** | No help desk | Freshdesk, Zendesk, Intercom | 20 (closest setup) |
| Design and creative | **Partial** | Briefs, review tasks, client sharing | No design proofing or annotation; Figma stays | 3, 1 |
| Operations and PMO (single company) | **Good** | Spaces, dependencies, approvals, recurring tasks | No Gantt or resource timesheets; Asana and Monday are stronger for portfolios | 1, 2 |
| Finance and bookkeeping | **Partial** | Invoices, multi-currency, bank-statement import, runway view | Not accounting, tax filing or payroll; QuickBooks, Tally, Zoho Books stay | 13, 17 |
| HR, people, recruiting | **Not today** | No ATS, HRIS or payroll. A custom CRM list can track candidates informally | Greenhouse, Lever, Keka, Zoho People | none |
| Legal and compliance operations | **Partial** | Docs, approvals, data export for evidence | No contract lifecycle or e-signature | 12 |
| Hardware and deeptech product teams | **Good** | Decisions, tests and suppliers beside firmware and cloud tasks | No PLM, BOM or change orders | 8, 10 (+ case study) |
| Agritech and field-driven teams | **Partial** | Interview transcription in Indian languages; release tracking | Field staff need phones; not available today | 10 (+ case study) |
| Healthtech (non-device, no patient data in the tool) | **Conditional** | Rule knowledge and project work | Needs security documents first | 12 (+ case study) |
| Enterprise (100+) | **Not today** | No SSO or SCIM | Atlassian, Asana, Microsoft | none |
| Mobile-first field teams | **Not today** | No mobile app | Field tools with offline apps | none |

## 4. Where KeilHQ is competitive, and where it is not

KeilHQ's own strategy docs say the real competitor is "the fragmented stack," not one app. That holds up: the case is strongest when you use KeilHQ in place of four or more tools. Against any single best-in-class tool, KeilHQ usually loses on depth.

| Job | Common tools (list price per seat per month, USD, annual billing unless noted) | KeilHQ's edge | KeilHQ's gap |
|---|---|---|---|
| Tasks and boards | Linear Basic $10 / Business $16; Jira Standard $9.70 (monthly) | Tasks link to meetings, docs, CRM records and PRs | No estimates, cycles or Jira-grade workflows |
| Docs and wiki | Notion Plus $10 / Business $20; Confluence Standard $7.15 (monthly) | Live co-editing (Yjs), docs indexed for AI, linked to tasks | No Notion or Confluence import; fewer page types |
| Team chat | Slack Pro $7.25 annual ($8.75 monthly); Business+ $15 annual | Chat sits inside the project space | Not a Slack replacement for shared customer channels; messages not in global search |
| Meeting notes | Fireflies Business $19; Otter Business $24; Loom Business $15 | Bot-free recording, Indian-language transcription, approved task proposals | 30 recording minutes per seat per month on Teams; browser meetings only |
| CRM | Pipedrive Lite $14 / Growth $39 / Premium $59; HubSpot Starter $20 list (promo $7), Professional $90 plus $1,500 onboarding | Custom databases, Lists, no per-seat charge for CRM access beyond the seat | No sequences, forecasting, lead scoring or outbound CRM sync |
| Prospecting data | Apollo Basic $49 / Professional $79 (verified email 1 credit, phone 8 credits) | Research and enrichment inside the CRM record | Smaller database; paid enrichment per lookup |
| Scheduling | Calendly Standard $10 / Teams $16 | Booking pages on the same calendar as tasks | No round-robin or lead routing found; bookings do not create CRM records |
| General AI seat | ChatGPT Business Standard $20 (monthly $25); Claude Team Standard $20 (monthly $25) | AI that reads your tasks, docs, meetings, CRM and calendar | Not a general-purpose assistant; 3M tokens per seat per month, pooled |
| Invoicing | Zoho Books, QuickBooks, FreshBooks (not priced here) | Invoices tied to clients and projects, multi-currency, bank-statement OCR | No online payment link on invoices; not accounting |

KeilHQ Teams is listed in the repo's docs at **$25 per seat per month**, with a 30-day personal trial and Pro at $25 a month for one person. Confirm current pricing before quoting.

## 5. The money logic

KeilHQ costs $25 per seat for every member. It saves money only when the tools it replaces cost more than $25 per seat across the people who use them.

| Replaced per seat | Monthly | vs $25 |
|---|---|---|
| Linear Basic + Notion Plus | $20 | KeilHQ costs $5 more |
| + Fireflies Business | $39 | Saves $14 |
| + Calendly Standard | $49 | Saves $24 |
| + Pipedrive Growth (sellers only) | $88 | Saves $63 for sellers |

Three worked examples (annual-billing list prices, December 2026; kept tools excluded):

| Team | Replaced tools | Replaced monthly | KeilHQ | Net |
|---|---|---|---|---|
| 8-person agency (3 sellers, 4 note-takers) | Notion x8 $80, Linear x8 $80, Fireflies x4 $76, Pipedrive Growth x3 $117, Calendly x3 $30 | $383 | 8 x $25 = $200 | Saves $183 a month ($2,196 a year) |
| 5-person founder-led startup | Linear x5 $50, Notion x5 $50, Fireflies x3 $57, Pipedrive Lite x2 $28 | $185 | $125 | Saves $60 a month |
| Same startup on free tiers | Linear Free, Notion Free, HubSpot Free (2 users) | $0 | $125 | Costs $125 more a month |
| 44-person product and engineering team | Jira, Notion, Fireflies; Slack and Confluence kept | $748 to $1,200 | 44 x $25 = $1,100 | Costs $138 to $928 more a month (see the SaaS case study) |

Two cautions on larger numbers you may see in older KeilHQ pages. The feature matrix claims a "60-75% reduction in total SaaS bill" and "11 hours per week recovered per knowledge worker." Neither has a stated derivation, and the case studies model 1 to 1.5 hours per person per week for product teams and about 4 to 6 hours a week for a solo operator. Use the modeled ranges. Market context: Zylo's 2026 index (vendor customers, mostly larger organizations) found 36% of SaaS licenses unused and median spend of $9,455 per employee per year; Atlassian raised Jira and Confluence list prices about 7% in October 2026.

## 6. How small, high-performing teams use KeilHQ

The pattern across the case studies is the same: capture once, link everything, let people and agents read the same record, and keep a human approval on writes.

```
Capture            Structure          Link                   Retrieve               Act (with approval)
meetings, forms,   tasks, CRM         task <-> doc <->       search (Cmd+K),        AI proposes tasks,
mail, WhatsApp,    records, Motion    meeting <-> PR <->     AI assistant,          stage moves, drafts;
GitHub, booking    pages, invoices    CRM record             MCP for IDE agents     skills and agents
                                                                                     do repeat work
```

What this gives a team of 5 to 25:

- **One place for the record.** The decision from Tuesday's call, the spec it changed, the task that follows and the PR that closes it are linked. People stop asking where things are (finding information is the top developer friction in Atlassian's 2026 survey at 51%).
- **Context that agents can use.** Developers say the context they most want AI to have is project goals and requirements (85%) and prior decisions (44%) (Stack Overflow 2026). In KeilHQ the in-app assistant reads tasks, Motion docs, meeting transcripts, CRM records, calendar and recent chat. External IDE agents get tasks through MCP, not docs or CRM.
- **Fewer logins and bills,** where the replaced stack is large enough (section 5).
- **Review stays human.** Bulk record updates, financial transactions and client-facing emails show approval cards; agent-created tasks follow the org's approval setting; agents cannot mark tasks done without confirmation.
- **Repeatable work becomes a skill.** An admin writes a playbook once (release notes in house style, a discovery-call brief); anyone can @-mention it.

## 7. Claims register: documented but not confirmed in code

These came up while verifying. The use cases do not rely on them. Fixing the doc or shipping the feature should come first.

| Claim in a KeilHQ page | What the code shows | Effect on the use cases |
|---|---|---|
| Closed Won automatically creates a client project space with onboarding tasks (`feature-matrix-and-benefits.mdx`, `kanban-pipelines-and-deals.mdx`) | "Connect Space" creates an empty space by name or links the database to an existing space. No template, no trigger on stage change (`ConnectProjectDialog.tsx`; `crm.service.ts` only defines the stages) | UC04 uses a manual step and a checklist |
| Meta Conversions API event fires on Closed Won (`lead-capture-and-touch-ledger.mdx`) | `MetaCapiService` exists but nothing calls it | UC05 does not rely on closed-loop ad feedback |
| Invoices embed a Dodo checkout link; paid status syncs back (`payments-and-bank-ocr.mdx`) | `payment_link_ref` is always null; Dodo handles KeilHQ's own subscriptions | UC13 records payments by hand |
| Invoice client fields auto-fill from a CRM contact (`crm-to-invoice.mdx`) | Invoices store customer name, email and address as text; no CRM relation in the schema and no CRM picker in the Finance UI | UC13 and UC03 enter client details by hand or copy from the record |
| Mailbox threads link to CRM records; one-click email-to-task (`composer-templates-and-crm.mdx`) | Inbox sync has no CRM matching; no email-to-task action found in the Mailbox UI. Sending and AI-drafting an email from a CRM record exists | UC03 and UC06 treat inbound email as manual |
| Booking page requests flow into the CRM (docs imply) | `booking.service.ts` creates calendar events only | UC05 adds a form step or manual add |
| Chat message to task in one click (`tasks/overview.mdx`) | No such action found in the chat UI; the AI assistant can create tasks from a thread on request | UC10 uses the assistant |
| Story points, velocity, capacity widget, workload heatmaps (`sprints-and-capacity.mdx`, `velocity-and-dashboards.mdx`) | `story_points` and `time_estimate` are dropped before saving; the widget uses a fixed 80 hours; no heatmap code | UC02 uses counts, due dates and filters |
| No real-time co-editing (`who-is-it-for.mdx`) | Motion pages use Yjs live editing (`motion-collaboration.service.ts`) | The library says live co-editing works; the doc is stale |
| Notion "bidirectional migration" (`feature-matrix-and-benefits.mdx`) | Notion pages import as tasks; Motion pages export to Notion | UC14 plans a manual doc move |
| SSO on Teams (`PLAN_LIMITS`) | No SAML or SCIM code | Listed as a gap |
| Forms and booking pages are mobile-optimized (`booking-pages-and-intake.mdx`) | The routes sit inside `MobileBlocker` and are not in the public-route allowlist | Test on a phone before promising |

Earlier case studies in this folder say Mailbox threads attach to CRM records (deeptech, agritech, healthtech). That should read "send from the record and log by hand" until inbound linking exists.

Also undocumented in the public docs: the backend registers 86 domain "peer agents" (for example `prospecting-lead-research`, `customer-onboarding-success`, `hiring-strategist`) that the assistant can consult. They are advisory prompts, not tools that act on your data. The use cases do not depend on them.

## 8. Screenshots and walkthroughs

The repo has no product screenshots, and these pages were written without running the app. Each use case has a table of walkthrough slots: the screen to open and what to capture. Save assets as `docs/assets/use-cases/ucNN-stepN.png` (or `.mp4` for a 20-30 second clip), then replace the "Capture" cell with the image. A reviewer should confirm each step on a real workspace at that time; the use cases mark steps that need a live check.

## 9. Sources

Surveys and reports: Atlassian State of Developer Experience 2026; Stack Overflow Developer Survey 2026; Atlassian State of Product 2027; DORA 2025; Salesforce State of Sales 2026 (4,050 respondents, vendor); Reclaim and Microsoft meeting data (2025); Zylo 2026 SaaS Management Index (vendor); lead response studies (Oldroyd et al. 2011, Workato 2026, Artemis GTM 2026; the last two are vendor studies with caveats noted on the UC05 page). Pricing pages for Linear, Notion, Jira, Confluence, Slack, Fireflies, Otter, Loom, Pipedrive, HubSpot, Apollo, Calendly, ChatGPT Business and Claude Team, read December 2026. Full citations are in the case-study appendices and on each use-case page.
