# Case Study: The B2B AI Product Company (Voice and Vision Intelligence)

> **Illustrative scenario.** "Sonara AI" and every person in it are fictional. The profile is a composite built from public interviews, playbooks, job descriptions and surveys about small voice, speech and vision AI companies that sell an API, SDK or product to businesses. It is not a real KeilHQ customer, and no company or person named in the sources has used or endorsed KeilHQ. Hours and rupees are modeled from stated assumptions (Appendix A). Research figures come from public sources (Appendix C); several are from vendors.

---

## 0. Working notes (what the skill phases produced)

### Phase 0: Scope
- **Team type:** a 20-30 person company that builds and sells one core AI capability (speech-to-text, voice agents, document and image understanding) as an API, SDK and dashboard, with a self-serve developer tier and enterprise pilots.
- **Purpose:** product validation and value proposition for technical product companies.
- **Path:** hypothetical. Output kept in `docs/plans/` (throwaway, outside the Mintlify site).
- **Framing up front:** engineering tools (GitHub, CI, observability, model evaluation), usage billing and docs hosting stay where they are. KeilHQ's fit is the work that connects engineering to customers, pilots, vendors and money. If engineers refuse to leave their issue tracker, the fit narrows.

### What these teams actually do (from public sources)

- **Sell through pilots and design partners.** Sierra's design-partner program used a four-step process (discovery, live demo, security and technical deep dives, paid commitment), time-boxed partnerships of two to six months, payment of 10-20% of contract value, a kickoff that named owners on both sides, and a weekly 30-minute standup that showed what shipped, the feedback received and the customer's outstanding asks. An Indian voice-AI vendor publishes a pilot path of scoping, a trust review, a configured demo account, a 2-4 week managed pilot and a closeout report.
- **Face enterprise procurement early.** Founders of voice AI companies describe the first procurement email, SOC 2 questions, 20 people on a call and a 40-page MSA with two months of redlines. Another describes compliance work such as access-control systems before winning a large retailer.
- **Run a developer funnel.** A voice-platform GTM playbook starts with docs, SDKs, a free tier, templates, technical content, community presence and SEO, then adds SDRs who qualify usage spikes and a short pilot that measures completion rate, latency, cost per minute and CSAT.
- **Stay small for a long time.** A 6-person voice startup reports winning Google and AT&T through outbound, referrals and content; another voice-AI founder describes a 5-person founding split of two on go-to-market, two on product and engineering, and one on operations.
- **Manage compute and vendors.** AI-native companies run infrastructure at roughly a third of revenue (Cloud Capital, 100-CFO survey), and 96% had at least one AI cost category exceed forecast in the past year. One founder reports compute at about 30% of revenue and a painful migration between clouds as credits ran out. A vendor blog claims 82% of YC AI companies past Series B run GPUs on two or more providers. Indian startups report GPU rental rates up 20-70% in a year. Finance must separate training (R&D) from inference (cost of revenue).
- **Lose engineering time to context.** Atlassian's 2025 developer survey (3,500 respondents) found 50% lose 10+ hours a week to non-coding friction, led by finding information and switching between tools. Stack Overflow's 2026 survey found 75% spend 5+ hours a week looking for information, and 53% say information is spread across too many tools.
- **Struggle to turn feedback into roadmap.** Atlassian's product survey found 77% of teams log feedback formally but 64% say it is not used consistently, 41% say it is spread across too many channels, and only 4% can trace every roadmap decision to evidence.

### Phase 1: Team profile

**Company**
| Field | Value (assumed) |
|---|---|
| Name | Sonara AI (fictional), Bengaluru, customers in India, the Gulf and the US |
| Product | Speech-to-text and voice-agent APIs for Indian languages, plus document and ID vision models; REST, WebSocket, Python, JS, Android and iOS SDKs; a developer dashboard |
| Model | Usage-based self-serve tier (about 40% of revenue) plus enterprise contracts and paid pilots (about 60%) |
| Customers | Contact centers, lenders and insurers, logistics, consumer apps |
| Stage | Seed-plus, 25 people, about ₹15 crore ARR (about $1.8M), compute at about 30% of revenue |
| Pressure | Convert pilots to annual contracts, pass security reviews, keep latency and accuracy ahead of larger labs, protect gross margin |

**Team (25)**
| Function | Roles | Headcount |
|---|---|---|
| Founders | CEO (sales, partnerships, fundraising), CTO (architecture, research, vendors) | 2 |
| ML and research | ML engineers, 2 research interns | 6 |
| Platform and backend | APIs, streaming, infra | 5 |
| SDK and apps | SDKs, dashboard, mobile | 2 |
| Product and design | PM, designer | 2 |
| Go-to-market | AE, SDR, 2 solutions/forward-deployed engineers, DevRel and content | 5 |
| Customer success | CS manager | 1 |
| Operations | Ops and finance lead (with an outside CA firm) | 1 |
| QA and release | QA engineer | 1 |
| Partnerships | Handled by the CEO | 0 |

**Responsibilities (summary)**
- **CTO and engineers:** commits, PR reviews and merges, sprints, model training and evaluation, SDK releases, incident response, GPU vendor choice.
- **PM:** roadmap, sprint planning, feedback triage, release notes.
- **Solutions engineers:** pilot setup, integrations, weekly partner standups, security questionnaires, closeout reports.
- **AE and SDR:** lead research, cold outreach, demos, pilot proposals, contracts.
- **DevRel:** docs, tutorials, product updates, build-in-public posts, benchmarks, community.
- **CEO:** big deals, partnerships (cloud marketplaces, system integrators, telcos), investors.
- **Ops and finance:** vendor invoices, cloud and GPU bills, credits, payroll inputs, customer invoices, GST, renewals.

**Workload**
- Two-week sprints; about 120 PRs merged per sprint across 5-6 repos.
- 4-6 enterprise pilots running; about 12 customer and partner calls a week.
- 40-60 feedback items a week from pilots, support email, community and sales calls.
- An SDK or API release every two weeks, with a changelog and at least one post.
- 2-3 security questionnaires a month; MSAs and DPAs in negotiation.
- About 20 active vendors: 2-3 GPU and cloud providers, model APIs, telephony, a labeling vendor, SaaS tools.

**Work diversity.** An ML engineer can train a model in the morning, join a pilot call at noon, fix an SDK bug, and answer a security question about data retention. The CTO moves between architecture, a GPU contract and a customer escalation.

**Operations**
1. Research and experiments: data, training, evaluation, benchmarks.
2. Build and ship: issues, PRs, reviews, merges, releases, SDKs, docs.
3. Market: release notes, benchmarks, build-in-public posts, developer community.
4. Pipeline: inbound signups and usage spikes, outbound research and outreach, demos.
5. Pilot: scope, trust review, setup, weekly standup, closeout report.
6. Contract: MSA, DPA, procurement portal, invoice.
7. Support and feedback: email, shared channels, calls; feedback becomes roadmap items.
8. Vendors: compute, APIs, labeling, tools; invoices, credits, renewals.

**Current tool stack (assumed; typical for the segment)**

| Layer | Tool | Notes |
|---|---|---|
| Code and CI | GitHub, GitHub Actions | Kept |
| Issues and sprints | Linear or Jira | Candidate, but engineers may resist |
| Docs and specs | Notion | Candidate |
| Developer docs | Mintlify-style docs site | Kept |
| Experiments | Weights & Biases-style, notebooks | Kept |
| Observability | Grafana, Sentry, Datadog-style | Kept |
| Product analytics | PostHog-style | Kept |
| Billing | Stripe or Razorpay with usage metering | Kept |
| Support | Shared email, Slack Connect, Intercom-style | Kept |
| CRM | HubSpot free or Attio-style | Candidate |
| Lead data | Apollo, LinkedIn | Kept for volume |
| Meetings | Meet/Zoom, a notes tool for some | Candidate |
| Scheduling | Calendly | Candidate |
| Compliance | Vanta-style SOC 2 tool | Kept |
| E-sign | DocuSign | Kept |
| Accounting | Zoho Books/Tally with a CA | Kept |
| Social | X, LinkedIn, Typefully | Kept |
| Chat and drive | Slack, Google Workspace | Kept |

About 18 tools, in line with the Stack Overflow finding that 35% of developers juggle 6-10 tools a day.

### Phase 2: Feature verification

| Claim | Source checked | Limits and gaps |
|---|---|---|
| GitHub: repos linked to Spaces, two-way issue and task sync with labels and assignees, PR and contributor visibility in task sidebars, commit linking, webhooks plus hourly polling, AI tools to list issues and convert them to tasks | `docs/integrations-and-storage/github.mdx` | A done task named `Commit: ...` is created per commit on a tracking branch, so review the tracking-branch setting to avoid noise |
| Sprints with 5 containers, story points, live capacity widget, rollover, velocity trends; List, Kanban, Calendar, Table, Timeline/Project Track views; Day AI narrative briefings; dependencies and approvals | `docs/product/features/tasks/*` | **No Linear or Jira import or sync found** |
| MCP server for AI IDE agents (Kiro, Antigravity): find, start, log, update, set status on tasks | `docs/integrations-and-storage/mcp-tools.mdx`, `mcp-ide-setup.mdx` | Task routes only |
| CRM: custom databases and fields (pilots, partners, vendors, feedback), Kanban pipelines, Research button, ICP prospecting, touch ledger, de-duplication, CSV import | `docs/product/features/crm/*` | Per-record research |
| Forms to CRM with UTM capture | `docs/product/features/forms/*` | Developer signups stay in the product |
| Mailbox (Gmail, Zoho), templates, email to task, log to CRM | `docs/product/features/mailbox*` | Not a support helpdesk |
| Meetings: in-browser recorder (no bot), transcription by Sarvam in English and 23 Indian languages with ElevenLabs Scribe as fallback, summary, 1-click action proposals | `docs/product/features/meetings.mdx` | Plan minute limits |
| Motion: docs, AI brainstorm for PRDs and specs, comments, read-only expiring public links, export, Notion import | `docs/product/features/motion*` | Not a developer docs site; no changelog feature found |
| Skills and personal custom agents | `docs/core-features/motion/skills.mdx`, `docs/ai-intelligence/custom-agents.mdx` | Agents are personal and on demand |
| Finance: transactions with category, vendor (`entity`), project and department; vendor, category, project and department spend; recurring transactions with reminders; bank statement import; invoices in INR, USD and 4 other currencies with GST; checkout link; runway alerts | `docs/product/features/finance*`, `docs/core-features/finance/*` | **No usage metering, POs, approval workflows or contract repository found.** Cloud credits and COGS vs R&D splits are not modeled as such; tags can approximate them |
| Scheduling, global search, AI assistant | feature pages | KeilHQ data only |
| Not found | Searched docs | **No customer support helpdesk for the company's own users** (KeilHQ's `/support` is for KeilHQ itself). No usage billing. No CI/CD, observability or model evaluation. No docs hosting or changelog. No social posting. No SOC 2 automation. No procurement approvals |

### Phase 3: Pain-to-feature mapping

| # | Pain (specific) | Where | Cost (assumed) | KeilHQ feature | New flow | Residual gap |
|---|---|---|---|---|---|---|
| 1 | Engineers hunt for the spec, the decision, the customer context behind an issue | Notion, Slack, Linear, email | 14 people x 2.5 h = 35 h/wk | Specs and decisions in Motion inside the Space; GitHub issues synced to tasks with PRs on the task; global search; assistant | The task holds the issue, the PR, the spec and the customer it came from | Slack history, code and dashboards stay outside |
| 2 | Status and sprint reporting; keeping GitHub and the tracker in sync by hand | Linear/Jira, GitHub, Slack | 4 people x 3 h = 12 h/wk | Two-way GitHub sync, sprint capacity and velocity, Track view with daily AI narrative, MCP updates from the IDE | Status reads from the board; the IDE agent logs progress | Only if the team moves sprint work into KeilHQ |
| 3 | Feedback from pilots, calls, email and community scattered; roadmap decisions not traced to evidence | Slack Connect, email, notes, Sheets | 6 people x 2 h = 12 h/wk | CRM "Feedback" database linked to accounts; forms; email to task; meeting action proposals; tags; Kanban roadmap with links to feedback | Every request has a source account; the roadmap item links to the evidence | No in-app feedback widget found |
| 4 | Pilot management: weekly standups, recap emails, outstanding asks, success criteria, closeout report | Meet, Docs, Slides, email | 4 people x 4 h = 16 h/wk | Space per pilot with guest reviewers; CRM pilot pipeline with custom fields (start, end, success criteria, value); recorded standups with Indian-language transcription; action proposals; closeout report in Motion | Each standup produces tasks for both sides; the closeout draft starts from the Space | Customer-side engineers must accept guest access |
| 5 | Security questionnaires and trust pack rebuilt for each buyer | Docs, Vanta, email | 6 h/wk | Trust pack and past answers in Motion; a skill that drafts answers from approved text; expiring read-only links | Answers start from the approved library | **SOC 2 evidence and monitoring stay in the compliance tool** |
| 6 | Lead research and outreach logging by the founders, AE and SDR | Apollo, LinkedIn, CRM | 3 x 5 h = 15 h/wk | Research button, ICP prospecting import, touch ledger, Mailbox templates, booking pages | Research and touches live on the record | Volume sourcing and cold sending stay in other tools |
| 7 | Shipped work does not become release notes and posts on time | GitHub, Notion, Typefully | 5 h/wk | Done tasks with linked PRs; AI draft of release notes in Motion; public read-only link | A draft exists when the sprint closes | Posting and the docs site stay outside |
| 8 | Vendor bills from clouds, GPU providers, model APIs and labeling; renewals; credits | Email, bank, accounting tool, Sheets | 7 h/wk | Bank statement import; vendor, category, project and department tags (e.g. `inference`, `training`, `R&D`); vendor spend view; recurring transactions with reminders for renewals; runway alerts | Spend by vendor and by workload is visible the same week | Usage-level cost data stays in cloud consoles; credits are tracked manually |
| 9 | Enterprise and pilot invoices | Accounting tool, email | in row 8 | Invoices with GST, USD, checkout link, recurring billing for annual contracts | Pilot fee invoice raised from the CRM record | Usage billing stays in Stripe/Razorpay |
| 10 | Scheduling demos, pilots and partner calls | Calendly, email | 5 x 1 h = 5 h/wk | Booking pages with Meet links | One link per meeting type | Needs Google Calendar |
| 11 | Partnerships with SIs, clouds, telcos | Email, Sheets | in row 6 | CRM partner database and pipeline | One pipeline per partner type | |
| 12 | R&D experiment decisions (which model, which vendor) | W&B, Slack, Notion | Not modeled | Experiment board and decision log in Motion | Decisions and links to runs stay findable | Metrics stay in the experiment tool |

Function check: founders (4, 5, 6, 8, 11), ML and research (1, 12), platform and SDK (1, 2, 7), product (2, 3, 7), GTM (4, 5, 6, 10), CS (3), ops and finance (8, 9). **Platform engineers gain least** if they keep Linear and GitHub as their only surfaces.

---

## 1. Case study

# How a 25-person voice and vision AI company could recover about 24-40 hours a week and run its pilots from one place

### Snapshot

| | |
|---|---|
| Company | Sonara AI (fictional), 25 people, about ₹15 crore ARR |
| Product | Speech and vision APIs and SDKs; self-serve plus enterprise pilots |
| Stack before | About 18 tools |
| KeilHQ modules | Projects/Tasks with GitHub, MCP, CRM, Forms, Mailbox, Meetings, Motion and skills, Finance, Scheduling, AI Assistant |
| Stays outside | GitHub as the code host, CI, observability, model evaluation, usage billing, docs site, support helpdesk, SOC 2 tool, accounting, social posting |
| Rollout | 10 weeks, three waves |
| Modeled result | 24-40 hours a week recovered (expected about 32); 19-32 if engineers stay on Linear; about ₹1.1-2.3 lakh/month in value; payback about 3-11 weeks |

### Situation

Sonara sells speech recognition and document understanding to companies that need it in Indian languages. Developers sign up and pay per minute or per page. Larger customers want a pilot first, then an annual contract, and they arrive with procurement and security teams.

Public accounts from voice AI founders describe this path: small customers first, then mid-sized ones who ask about SOC 2, then enterprises with 20 people on a call and a 40-page MSA. The engineering team is the product, and it is also on the pilot calls.

### Challenge

**A Wednesday.** An ML engineer is pulled into a pilot call to explain a word-error-rate drop on Tamil call-center audio. The customer mentions three asks; one is noted in Slack, two are lost. The PM rebuilds the sprint status from Linear and GitHub for the weekly review. The SDR researches a lender in four tabs. The ops lead receives three GPU invoices in three formats and cannot say which part was training and which was production inference. DevRel asks what shipped this sprint so a changelog post can go out, and nobody has written it down.

The costs, tied to hand-offs:
- **Context for engineers:** about 35 hours a week across 14 people looking for specs, decisions and customer context.
- **Status and sync:** about 12 hours a week of sprint reporting and moving updates between GitHub and the tracker.
- **Feedback leakage:** about 12 hours a week of triage, and roadmap decisions that cannot be traced to a customer.
- **Pilot overhead:** about 16 hours a week on standups, recaps, outstanding asks and closeout reports across 4-6 pilots.
- **Security questionnaires:** about 6 hours a week answering versions of the same questions.
- **Vendor spend:** about 7 hours a week reconciling cloud, GPU, API and tool bills, with no quick view of spend by vendor and workload.

**Stakes.** Compute is about 30% of revenue, so cost blind spots hit gross margin directly. A pilot that drifts without a closeout report is a contract that slips a quarter. An engineer pulled out of flow for context costs more than the minutes it takes.

### Solution

1. **One Space per product area, linked to GitHub.** Issues sync both ways; PRs and commits show on the task; specs and decisions sit in Motion in the same Space. Sprints, capacity and velocity run on the board. Engineers using Kiro or Antigravity update tasks from the IDE through MCP.
2. **Feedback with a source.** A CRM "Feedback" database links every request to an account and a pilot. Forms, email-to-task and meeting action proposals feed it. Roadmap items link to the feedback that justifies them.
3. **A Space per pilot.** Guest access for the customer's technical and business owners; a CRM pilot pipeline with start, end, success criteria and value; each weekly standup recorded, transcribed (including Indian languages) and turned into tasks for both sides; a closeout report drafted in Motion.
4. **A trust library.** Approved security answers, architecture notes and the DPA in Motion; a skill that drafts questionnaire answers from that library; expiring read-only links for buyers.
5. **Leads and partners.** Research on target accounts, touch history on the record, templates in Mailbox and booking pages for demos. A partner database tracks SIs, cloud marketplaces and telcos.
6. **Release notes from the sprint.** When the sprint closes, the AI drafts release notes from done tasks and PRs. DevRel edits and publishes through the existing docs site and social tools.
7. **Vendor spend by workload.** Bank and card statements are imported; each transaction is tagged by vendor and workload (`inference`, `training`, `R&D tools`); renewals are recurring transactions with reminders; pilot and annual invoices go out with GST or in USD.

### Rollout

| Wave | Weeks | What | Why first |
|---|---|---|---|
| 1 | 1-3 | CRM pilot pipeline, pilot Spaces, Meetings, trust library, booking pages, Research | Pilots drive revenue; no engineering disruption |
| 2 | 4-6 | Finance: vendor tagging, renewals, invoices; feedback database; release-notes flow | Visibility on margin and feedback |
| 3 | 7-10 | Engineering: link GitHub repos, set the tracking branch, move sprints for one team first, MCP setup | Highest resistance; try with one team before deciding |

**Resistance.** Engineers like Linear and do not want another tracker. The CTO runs one team on KeilHQ sprints for two sprints and keeps the others on Linear until the trial ends. If engineers stay on Linear, they still get value from pilot Spaces, feedback links and search, but less (see the results table). The CEO sets one rule for GTM: a pilot without a Space and success criteria does not start.

### Results (modeled)

| Metric | Baseline | Saving | Range (h/wk) | Assumption |
|---|---|---|---|---|
| Engineering context hunting | 35 h/wk | 10-20% | 3.5-7.0 | D1 |
| Status and sprint sync | 12 h/wk | 25-40% | 3.0-4.8 | D2 |
| Feedback triage | 12 h/wk | 30-50% | 3.6-6.0 | D3 |
| Pilot management | 16 h/wk | 25-40% | 4.0-6.4 | D4 |
| Security questionnaires | 6 h/wk | 20-35% | 1.2-2.1 | D5 |
| Lead research and logging | 15 h/wk | 20-35% | 3.0-5.25 | D6 |
| Release notes and content prep | 5 h/wk | 20-40% | 1.0-2.0 | D7 |
| Vendor spend and invoices | 7 h/wk | 25-40% | 1.75-2.8 | D8 |
| Scheduling | 5 h/wk | 50-80% | 2.5-4.0 | D9 |
| **Total, engineering on KeilHQ** | | | **23.6-40.4 h/wk (expected about 32)** | |
| **Total, engineering stays on Linear** | | | **18.8-32.1 h/wk** | D10 |

| Outcome | Range | Basis |
|---|---|---|
| Time value at ₹1,100/h | **₹1.12-1.92 lakh/month** (expected ₹1.52 lakh) | D11 |
| Tool consolidation (Linear excluded) | **₹0-0.36 lakh/month** (expected ₹0.18 lakh) | D12 |
| **Total modeled benefit** | **₹1.12-2.28 lakh/month** (expected ₹1.70 lakh) | |
| Share of revenue | about 0.9-1.8% | ₹1.25 crore/month |
| Setup cost | 120-250 team hours; payback about 3-11 weeks | D13 |
| Per-seat value | about ₹4,500-9,100 per seat per month | D14 |
| Not in the totals | Compute savings from vendor visibility; faster pilot-to-contract conversion | D15 |

About 1-1.6 hours per person per week. GTM, solutions engineers and the PM gain most; platform engineers gain least.

**Qualitative changes.** Every roadmap item points to a customer. Every pilot has owners, dates and a closeout. Security answers start from an approved source. Spend is visible by vendor and workload before month end. A changelog draft exists when the sprint closes.

### What stays outside KeilHQ

- GitHub as the code host, CI/CD, observability, incident tooling and model evaluation.
- Usage metering and billing for the API (Stripe, Razorpay or similar).
- The developer docs site and changelog hosting.
- A support helpdesk for the company's own users.
- SOC 2 evidence collection and monitoring.
- Procurement approvals, purchase orders and a contract repository with renewal tracking (renewal reminders can be approximated with recurring transactions).
- Cloud credit accounting and the formal COGS vs R&D split (tags approximate it; the CA firm owns the books).
- Social posting and community platforms.
- Linear or Jira, if engineers choose to stay (no import or sync found).

### Residual risks and honest limits

- **Engineering adoption decides most of the value.** Without the sprint move, the gain is about 19-32 hours a week, mostly for GTM and product.
- **GitHub commit tasks can add noise.** A tracking branch creates a done task per commit; set it carefully.
- **Not a helpdesk.** Teams with heavy developer support volume keep a support tool.
- **No usage-cost data.** KeilHQ sees invoices and statements, not per-request compute cost.
- **Agents are personal and on demand.** No scheduled monitoring agent was found.
- **Seat price unknown.** No verified price was found; D14 gives per-seat value.

---

## 2. Value proposition

**For** B2B AI product companies of 10-50 people that build one technical capability (voice, speech, vision) and sell it through a developer tier and enterprise pilots,
**who** lose engineering time to context, let pilot feedback slip through chat and email, rebuild security answers for every buyer, and cannot see compute and vendor spend clearly,
**KeilHQ is** the workspace that connects the code to the customer: GitHub-linked sprints, pilots with owners and closeouts, feedback tied to accounts, a trust library, leads and partners, and vendor spend by workload, with an AI assistant across all of it.
**Unlike** a tracker, a wiki, a CRM, a notes tool and a spreadsheet of bills that never reference each other,
**it** lets an engineer open a task and see the issue, the PR, the spec and the customer who asked for it.

**Messages by role**
- **CTO:** the issue, the PR and the customer reason in one task; spend by vendor and workload each week.
- **CEO:** every pilot has success criteria, owners and a closeout; every partner has a pipeline.
- **PM:** roadmap items linked to evidence; release notes drafted when the sprint closes.
- **Solutions engineers:** standups become tasks for both sides; security answers start from the library.
- **DevRel:** a changelog draft from what actually shipped.
- **Ops and finance:** vendor bills tagged, renewals reminded, pilot invoices raised from the CRM record.

**Where it is a weaker fit:** engineering-only teams happy with Linear and GitHub; companies with heavy end-user support volume; teams that need usage billing or per-request cost analytics; companies at the stage of dedicated procurement and compliance teams.

---

## Appendix A: Assumptions

- D1 Context hunting: 12 engineers, PM and designer = 14 x 2.5 h = 35 h. 10-20% (KeilHQ covers specs, issues and feedback, not code or chat). 3.5-7.0 h.
- D2 Status and sync: PM, CTO, 2 leads = 4 x 3 h = 12 h. 25-40%. 3.0-4.8 h.
- D3 Feedback triage: PM, CS, 2 solutions engineers, 2 founders = 6 x 2 h = 12 h. 30-50%. 3.6-6.0 h.
- D4 Pilot management: 2 solutions engineers, AE, CEO = 4 x 4 h = 16 h. 25-40%. 4.0-6.4 h.
- D5 Security questionnaires: 2-3 a month at 8-10 h each, about 6 h/wk. 20-35%. 1.2-2.1 h.
- D6 Lead research: AE, SDR, CEO = 3 x 5 h = 15 h. 20-35%. 3.0-5.25 h.
- D7 Release notes and content prep: DevRel and PM, 5 h. 20-40%. 1.0-2.0 h.
- D8 Vendor spend and invoices: ops lead 6 h + CTO 1 h = 7 h. 25-40%. 1.75-2.8 h.
- D9 Scheduling: 5 people x 1 h. 50-80%. 2.5-4.0 h.
- Sum low: 3.5 + 3.0 + 3.6 + 4.0 + 1.2 + 3.0 + 1.0 + 1.75 + 2.5 = 23.55. High: 7.0 + 4.8 + 6.0 + 6.4 + 2.1 + 5.25 + 2.0 + 2.8 + 4.0 = 40.35. Expected 31.95.
- D10 Engineers stay on Linear: halve D1 and remove D2. Low 23.55 - 1.75 - 3.0 = 18.8. High 40.35 - 3.5 - 4.8 = 32.05.
- D11 Cost per hour ₹1,100: assumed blended loaded cost of about ₹23 lakh a year / 2,080 h. Low 23.55 x 4.33 x 1,100 = ₹1,12,200. High 40.35 x 4.33 x 1,100 = ₹1,92,200. Expected 31.95 x 4.33 x 1,100 = ₹1,52,200.
- D12 Tools: Notion 25 x $10 = $250, scheduler 5 x $12 = $60, meeting notes 6 x $19 = $114; $424/month, about ₹35,600 at ₹84/$. Expected 50% (₹17,800); low zero. Linear is excluded because the team may keep it; if it moves, add about $140/month.
- D13 Setup: 120-250 hours (CRM, pilots, Notion move, GitHub linking, finance tags). Payback: 250 / 23.55 = 10.6 weeks; 120 / 40.35 = 3.0 weeks; 185 / 31.95 = 5.8 weeks.
- D14 Per-seat value: total benefit / 25 seats. Low ₹1,12,200 / 25 = ₹4,490. High (₹1,92,200 + ₹35,600) / 25 = ₹9,110. Expected (₹1,52,200 + ₹17,800) / 25 = ₹6,800. **KeilHQ plan pricing was not found in the docs and is not in this model.**
- D15 Illustrative only: compute at 30% of ₹1.25 crore monthly revenue is about ₹37.5 lakh/month. If better visibility helped the team cut 1% of that (for example an idle reservation or an unused API key), it would be worth about ₹37,500/month. KeilHQ provides visibility, not optimization, so this is excluded from the totals. Pilot conversion gains are also excluded.
- Share of revenue: ₹1.12 lakh / ₹125 lakh = 0.9%; ₹2.28 lakh / ₹125 lakh = 1.8%.

## Appendix B: Why these numbers are not stronger

No real company was measured. Baselines combine public surveys and accounts with judgment, and the saving percentages are estimates. The largest unknown is whether engineers move their sprint work into KeilHQ. Time a real team for two weeks before using these numbers.

## Appendix C: Research basis

- Pilots and enterprise sales: [First Round on Sierra's design partner program](https://review.firstround.com/sierra-design-partnership/); [Uncle Moon interview with a voice AI founder](https://unclemoon.ai/en/blog/004-todd-li/transcript/) (small team split, SOC 2 and compliance, year-long enterprise rollouts); [YC Root Access voice platform interview](https://www.youtube.com/watch?v=2otGNwNOEUM) (first procurement email, 40-page MSA, two months of redlines); [VaaniLabs enterprise pilot path](https://www.vaanilabs.in/enterprise) (trust pack, ROI pack, tech pack, 2-4 week pilot); [No Robots: a 6-person voice startup](https://norobots.co/voice-ai-agents-startup/); [Pulse RevOps voice-platform GTM playbook](https://pulserevops.com/go-to-market-playbooks/gp0102) (developer beachhead, pilot metrics); [LiveKit and telli](https://livekit.com/blog/telli-automates-high-volume-enterprise-phone-operations-with-livekit-ai-coustics) (a three-week proof of concept).
- Compute and vendors: [Cloud Capital, Cost of Compute: AI edition](https://www.cloudcapital.co/the-cost-of-compute-ai) (infrastructure share of revenue, 96% overran a forecast; 100-CFO survey); [Cloud Capital, economics of AI infrastructure](https://www.cloudcapital.co/economics-of-ai-infrastructure); [neural frames founder on GPU clusters](https://nicos-neural-notes.beehiiv.com/p/how-to-run-a-gpu-cluster-and-what-to-consider) (credits, migrations, about 30% of revenue on servers); [Mint on Indian AI startups' compute bills](https://www.livemint.com/ai/artificial-intelligence/indian-ai-startups-face-margin-squeeze-as-falling-token-costs-fail-to-curb-compute-bills-11796034263786.html); [Northstar on GPU accounting](https://nstarfinance.com/resources/ai-startup-cost-structure-gpu-accounting) (credits, training vs inference); [ClusterBid on YC AI GPU strategy](https://clusterbid.com/blog/ai-startup-gpu-strategy-yc-combinator-backed-companies) (vendor blog; multi-provider claim); [Wafer compute operations JD](https://builtin.com/job/operations-compute/12112554) (reconciling usage, invoices and contracts).
- Engineering and product friction: [Atlassian State of Developer Experience 2025](https://www.atlassian.com/blog/bitbucket/developer-experience-report-2025); [Stack Overflow 2026 knowledge data](https://survey.stackoverflow.co/2026/knowledge/data); [Stack Overflow 2025 survey for leaders](https://stackoverflow.co/internal/resources/2025-stack-overflow-developer-survey-for-leaders/productivity-paradox/); [Atlassian State of Product Management](https://dam-cdn.atl.orangelogic.com/CDNLink/AT12OX96.pdf) (feedback logged but not used; surveyed companies of 500-10,000 employees, so smaller teams may differ).

Content in this file was paraphrased from the sources above.

## Appendix D: KeilHQ sources checked

`docs/integrations-and-storage/{github,mcp-tools,mcp-ide-setup}.mdx`; `docs/product/features/tasks/*`; `docs/product/features/{crm,forms,mailbox,meetings,motion,finance,scheduling,global-search}.mdx` and subfolders; `docs/core-features/finance/{transactions,books-and-ledgers}.mdx`; `docs/core-features/motion/skills.mdx`; `docs/ai-intelligence/custom-agents.mdx`; `docs/product/features/support.mdx` (confirmed it is KeilHQ's own support desk).
