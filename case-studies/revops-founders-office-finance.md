# Case Study: The Operating Core (RevOps, CXOs, Founder's Office, Finance)

> **Illustrative scenario.** "Ledgerline" and every person in it are fictional. The profile is a composite built from public job descriptions, role guides and surveys about RevOps, chief of staff / founder's office, and startup finance teams. It is not a real KeilHQ customer, and no company or person named in the sources has used or endorsed KeilHQ. Hours and rupees are modeled from stated assumptions (Appendix A). Research figures come from public sources (Appendix C); many are from vendors that sell to these teams.

---

## 0. Working notes (what the skill phases produced)

### Phase 0: Scope
- **Team type:** the "operating core" of a 100-150 person, sales-led, Series B company: CEO and COO, a founder's office led by a chief of staff, a two-person RevOps function and a three-person finance team.
- **Purpose:** product validation and value proposition for leadership and operations buyers.
- **Path:** hypothetical. Output kept in `docs/plans/` (throwaway, outside the Mintlify site).
- **Framing up front:** this group mostly *consumes* data that other teams create. KeilHQ helps them only as far as sales, delivery and finance data actually live in KeilHQ. The study models two cases: KeilHQ as the operating layer only, and KeilHQ adopted company-wide.

### What these roles actually do (from public sources)

**Founder's office / chief of staff**
- Runs the operating rhythm: weekly leadership meeting, monthly business review, quarterly planning and OKRs, leadership offsite.
- Keeps a decision log and an action log; every commitment gets one owner, a date and a status, reviewed weekly. One JD measures the role by "how many things the founder no longer has to chase".
- Owns board and investor work: board deck, pre-reads, metric definitions, investor updates, the fundraising data room and diligence, an investor pipeline.
- Runs cross-functional projects with no natural owner (pricing, a new market, an ESOP framework), then hands them to a permanent owner.
- Screens senior hires, supports org design, keeps a compliance and renewal calendar.
- A published "realistic week" for a 45-person company puts the role at about 50 hours, mostly on getting people to agree and follow through.

**RevOps**
- Owns the CRM as the system of record: data model, stage definitions, field ownership, hygiene (duplicates, no-owner records, past close dates).
- Runs the cadence: Monday forecast prep and call, deal desk, quota and capacity model, QBR prep, monthly business review with finance.
- Territory and quota planning, comp plan administration with finance sign-off.
- Fields ad hoc requests from the CFO, CMO and CRO from the same data, with different cuts and deadlines. One guide notes analysts spending 60% of time on ad hoc requests; another describes reconciling three forecast numbers that are typically 8-15% apart.

**Finance (head of finance, FP&A, accounts)**
- Month-end close, budget vs actuals, cash and runway, forecasting, board financials, invoicing and collections, vendor payments, headcount cost planning.
- Surveys: Forrester (308 decision-makers) found an average of 4.6 systems for planning, close and reporting and about 6.7 business days to close; a 2021 SaaS finance survey found 60% build budget vs actuals manually and 48% call fragmented source data the top close challenge; Pegasus found 90% of investor-backed finance teams spend 20+ hours a quarter on board prep and 66% say forecasts miss by 20% or more; a DataRails survey of 200 CFOs estimated about 10 hours a week of skilled finance time on spreadsheet work.

### Phase 1: Team profile

**Company**
| Field | Value (assumed) |
|---|---|
| Name | Ledgerline (fictional), Bengaluru, India and US customers |
| Product | B2B SaaS plus paid implementation |
| Stage | Series B, 120 employees, about ₹70 crore ARR (about $8.4M), growing about 60% a year |
| Go-to-market | Sales-led: 12 AEs, 6 SDRs, 15 in customer success and implementation |
| Pressure | Hit the plan, extend runway, hire 35 people this year, prepare for Series C |

**The operating core (10 people)**
| Group | Roles | Headcount |
|---|---|---|
| CXOs | CEO, COO | 2 |
| Founder's office | Chief of staff, 2 founder's office associates | 3 |
| RevOps | RevOps manager, RevOps analyst | 2 |
| Finance | Head of finance, FP&A analyst, accounts executive | 3 |

**Responsibilities**
- **CEO:** closes the largest deals, owns investors and the board, sets the plan.
- **COO:** runs delivery, CS and people operations; owns capacity and hiring plan.
- **Chief of staff and associates:** weekly leadership meeting, decision and action logs, monthly business review, board and investor prep, special projects, senior hiring screens.
- **RevOps:** CRM, pipeline hygiene, forecast prep, quota and capacity model, comp administration, reporting.
- **Finance:** close, budget vs actuals, cash and runway, invoicing and collections, vendor payments, board financials.

**Workload**
- Weekly: leadership meeting, forecast call, pipeline review, CEO 1:1s, about 35 internal and external meetings across the group.
- Monthly: business review, close (about 6-8 days), investor update, department budget review.
- Quarterly: board meeting (about 36 hours of prep across the group), QBR, planning, quota resets.
- Continuous: 15-25 ad hoc data requests a week to RevOps and FP&A; 3-4 special projects open; 35 hires a year; 8-10 key accounts in the CEO's hands.

**Work diversity.** In one day the chief of staff moves from a leadership agenda to a pricing analysis to chasing three overdue actions to an investor's diligence question. The FP&A analyst moves from expense categorization to a hiring-cost scenario to a board chart.

**Operations: plan to report**
1. Annual and quarterly plan: targets, budgets by department, hiring plan.
2. Weekly execution: pipeline and forecast, delivery status, cash.
3. Meetings produce decisions and actions; owners and dates assigned.
4. Follow-through: someone chases every action.
5. Data gathering: CRM, BI, accounting, HRMS, sheets; reconcile definitions.
6. Reports: weekly business review, monthly business review, investor update, board deck.
7. Adjust: budgets, hiring, territories, priorities.

**Current tool stack (assumed; typical for the stage)**

| Layer | Tool | Notes |
|---|---|---|
| CRM | HubSpot or Salesforce, about 22 seats | Sales-owned |
| BI | Metabase/Looker on a warehouse | Kept |
| Accounting | Zoho Books/Tally with a CA firm | Kept |
| Payments | Razorpay/Stripe | Kept |
| Planning | Excel/Google Sheets models | Kept |
| HRMS and ATS | Keka/Darwinbox, an ATS | Kept |
| Docs | Notion or Google Docs | Candidate to consolidate |
| Meetings | Zoom/Meet, a notes tool for some | Candidate to consolidate |
| Tasks | Asana/Jira/ClickUp by team | Candidate to consolidate |
| Scheduling | Calendly | Candidate to consolidate |
| Chat | Slack | Kept |
| E-sign and automation | DocuSign, Zapier | Kept |
| Board and investor | Decks in Slides, a data room tool | Kept |

About 15 tools touched by the group each week, matching the Forrester and AFP findings that finance and planning work crosses many tools joined by spreadsheets.

### Phase 2: Feature verification

| Claim | Source checked | Limits and gaps |
|---|---|---|
| Spaces and tasks with List, Kanban, Calendar, Track views; dependencies including on a specific person (`depends_on_user_id`) with a blocker note; approvals; tags | `docs/product/features/tasks/*` | Fits an action log; **no OKR or goal module found** |
| Analytics: precomputed daily rollups, executive overview dashboard, velocity, assignee workload heatmaps, overdue trajectory, blockers, **1-click AI executive daily summary**, CSV visualizer, module permissions to hide metrics | `docs/product/features/analytics/*` | **Scheduled or emailed reports not found.** Not a BI tool |
| CRM pipeline analytics: stage conversion funnel, stage dwell and cycle time, lost-reason aggregation, pipeline velocity | `analytics/velocity-and-dashboards.mdx` | Only for CRM data inside KeilHQ |
| CRM: custom databases and relations (e.g. investors, key accounts, candidates), Kanban pipelines, column sums and means, documented weighted forecast by stage probability, deal to project Space and invoice conversion, AI pipeline questions | `docs/product/features/crm/*` | **No forecast categories, quota, territory or comp features found.** Weighted forecast is documented; not tested here |
| Finance books with transactions carrying category, entity, project and **department** dimensions; analytics for category, vendor, project and department spend; P&L and cash-flow summaries; runway alerts at a threshold; bank statement import (PDF, images, CSV, Excel); recurring transactions engine with a daily job and reminders; invoices with GST and 6 currencies; Book Viewer role | `docs/product/features/finance*`, `docs/core-features/finance/*` | **No budget amounts or budget-vs-actual found.** Not statutory accounting or a general ledger replacement. Books are not multi-currency at book level |
| Meetings: in-browser recording, transcript, summary, 1-click action proposals into a Space | `docs/product/features/meetings*` | Plan minute limits |
| Motion: docs, folders, AI brainstorm drafts, comments, read-only expiring public links, export, Notion import | `docs/product/features/motion*` | Board decks stay in slide tools |
| Skills (shared instruction pages) and custom agents (personal, approval for writes) | `docs/core-features/motion/skills.mdx`, `docs/ai-intelligence/custom-agents.mdx` | Agents not shareable; scheduled runs not found |
| AI assistant with CRM, tasks, Motion, email, meetings and finance agents | `docs/product/features/ai-assistant/*` | KeilHQ data only |
| Scheduling booking pages; Mailbox; global search | respective feature pages | |
| Data export | `docs/product/features/platform/data-export.mdx` | |
| Not found | Searched docs | **No workflow or automation builder** (beyond recurring transactions and notifications). No OKRs or targets module. No budgeting or budget vs actual. No quota, territory or comp. No HRMS or ATS. No warehouse or BI connectors. No scheduled report delivery |

### Phase 3: Pain-to-feature mapping

| # | Pain (specific) | Where | Cost (assumed) | KeilHQ feature | New flow | Residual gap |
|---|---|---|---|---|---|---|
| 1 | Decisions and actions from leadership meetings live in a doc; the chief of staff chases each one in Slack | Docs, Slack, email | 3 FO x 5 h = 15 h/wk | Leadership Space: action items as tasks with owner, date, dependency on a person; decision log in Motion; overdue trajectory | Actions are created in the meeting; the overdue view is the Friday chase list | Cross-team actions only work if those owners use KeilHQ |
| 2 | Notes from leadership, board, investor and key-account calls are typed by hand or lost | Zoom/Meet, docs | 7 people x 1.5 h = 10.5 h/wk | Meetings: transcript, summary, action proposals into the Space or CRM record | Approve proposals as tasks after each call | Minute limits |
| 3 | Weekly business review assembled from CRM, BI, accounting and task tools | Exports, Sheets, Slides | 19 h/wk (RevOps 12, FP&A 4, FO 3) | Analytics executive dashboard and daily summary; CRM funnel and cycle time; finance department spend and runway; CSV visualizer for BI exports; a WBR template skill | Pull live pipeline, delivery and cash views; drop the BI export in; write the narrative in Motion | **Only saves time for data inside KeilHQ.** Warehouse and product metrics stay in BI |
| 4 | Ad hoc "can you pull…" requests to RevOps | Slack, CRM, BI | 2 x 5 h = 10 h/wk | AI assistant answers pipeline questions; CRM saved views; CSV export | Leaders self-serve simple pipeline questions | Only when the CRM is in KeilHQ |
| 5 | Board and investor prep: pre-reads, narrative, investor follow-ups | Slides, docs, email | 36 h/quarter = 2.8 h/wk | Motion pre-reads and investor update with expiring links; investor CRM database; AI draft from the Space | Investor pipeline and follow-ups in CRM; pre-read built from the month's decisions | Deck and data room stay in their tools |
| 6 | Expense entry, categorization and spend by department | Bank statements, accounting tool, Sheets | 8 h/wk | Bank statement import, category and department dimensions, department and vendor spend, recurring transactions | Upload the statement; actuals by department are visible the same day | **Budget amounts and variance stay in Sheets.** Statutory books stay with the accounting tool and CA |
| 7 | Invoices and collections for implementation fees | Accounting tool, Gmail | 5 h/wk | Invoices from CRM contact, GST, recurring billing, checkout link, overdue status | Deal to invoice in one chain; overdue list filtered | Overdue reminders are manual |
| 8 | Hunting for the latest version of a decision, plan or number | Notion, Drive, Slack | 10 x 1.5 h = 15 h/wk | Global search, Motion, assistant | One search across docs, tasks, CRM and finance | Slack and HRMS outside |
| 9 | Scheduling with investors, candidates and key accounts | Calendly, email | 4 x 1 h = 4 h/wk | Booking pages with Meet links | One link per meeting type | Needs Google Calendar |
| 10 | Hiring plan and senior candidate tracking | ATS, Sheets | Not modeled | CRM "Senior hiring" database, booking pages, onboarding tasks | Founder-level hires tracked with notes and calls | **Not an ATS or HRMS** |
| 11 | Targets, quotas, territories, comp | Sheets, CRM | Not modeled | None directly | | **Stays in sheets or RevOps tools** |
| 12 | Custom workflows and automations on campaign and sales data | Zapier, CRM workflows | Not modeled | Skills and personal custom agents for analysis; no automation builder | | **Automation stays in Zapier, CRM workflows or n8n** |

Function check: CXOs (1, 2, 3, 5, 8), founder's office (1, 2, 5, 8, 9, 10), RevOps (3, 4; not 11, 12), finance (3, 6, 7; not budgeting). **RevOps gains least** unless the company also moves its CRM into KeilHQ.

---

## 1. Case study

# How a Series B company's 10-person operating core could recover about 20-34 hours a week and close the loop on its decisions

### Snapshot

| | |
|---|---|
| Company | Ledgerline (fictional), 120 people, about ₹70 crore ARR |
| Operating core | CEO, COO, chief of staff and 2 associates, 2 in RevOps, 3 in finance |
| Stack before | About 15 tools touched weekly |
| KeilHQ modules | Projects/Tasks, Meetings, Motion and skills, Analytics, Finance, CRM, Scheduling, AI Assistant |
| Stays outside | Warehouse and BI, accounting and statutory books, budget and plan models, HRMS and ATS, quota and comp, automation tools, slide decks and data room |
| Rollout | 8 weeks, three waves |
| Modeled result | 20-34 hours a week recovered (expected about 27) if CRM and delivery work are in KeilHQ; 15-26 hours if CRM stays where it is; about ₹1.4-2.6 lakh/month in value; payback about 2-7 weeks |

### Situation

Ledgerline has outgrown the founders running everything from memory. A chief of staff joined last year to run the operating rhythm. RevOps owns the CRM and forecast. A small finance team closes the books, runs cash and builds the board financials. Together with the CEO and COO, these ten people turn the company's activity into decisions and reports.

Public job descriptions for chief of staff roles at Indian startups describe exactly this: running the weekly and monthly cadence, keeping decision and action logs, preparing the board, and driving projects that no team owns.

### Challenge

**A Monday.** The leadership meeting ends with eleven actions. The chief of staff types them into a doc and posts in Slack. RevOps reconciles the forecast for the 4 pm call from the CRM and the CRO's notes. Finance is still on day five of the close. The CEO asks why marketing spend jumped, and the FP&A analyst rebuilds a department view from the bank export. On Friday, four actions are still open, and nobody is sure two of them were ever assigned.

The costs, tied to hand-offs:
- **Follow-through:** about 15 hours a week across the founder's office chasing owners and status.
- **Meeting notes:** about 10.5 hours a week turning leadership, investor and key-account calls into notes and tasks.
- **Weekly review assembly:** about 19 hours a week, because every number lives in a different tool.
- **Ad hoc requests:** about 10 hours a week of RevOps time on one-off cuts of the same data.
- **Board prep:** about 36 hours a quarter, in line with Pegasus's finding that 62% of investor-backed finance teams spend 20-40 hours a quarter.
- **Spend visibility:** about 8 hours a week on categorizing expenses and building department views.

**Stakes.** The risk is not lost hours alone. Slow decisions and dropped commitments delay hiring, pricing and the Series C story. Surveys show forecasts commonly miss by 20% or more and that budget vs actuals is still built by hand in most companies.

### Solution

1. **A Leadership Space as the operating system.** Each weekly leadership meeting is recorded; action proposals become tasks with an owner, a due date and, where needed, a dependency on a named person. The decision log is a Motion page. The overdue view is the Friday chase list.
2. **Business reviews from live data.** The executive dashboard, the AI daily summary, CRM conversion and cycle time, and finance department spend and runway give the live picture. The BI export for product metrics drops into the CSV visualizer. A shared skill holds the WBR and MBR template so every review has the same shape.
3. **Investors and key accounts in the CRM.** An investor database tracks the pipeline, calls and follow-ups for the next round. Key accounts the CEO personally owns have their call summaries on the record.
4. **Finance actuals the same day.** Bank statements are imported and categorized with department and project tags, so spend by department is visible before the close. Recurring vendor payments run through the recurring engine. Implementation invoices go out with GST and a checkout link. Runway alerts fire below a set threshold.
5. **Board and investor material.** Pre-reads and the monthly investor update are Motion documents shared with expiring read-only links. Decks stay in the slide tool.
6. **Senior hiring and scheduling.** A CRM database tracks senior candidates the founders meet. Booking pages handle investor, candidate and key-account calls.

### Rollout

| Wave | Weeks | What | Why first |
|---|---|---|---|
| 1 | 1-2 | Leadership Space, Meetings for leadership and 1:1s, decision log, WBR skill | No migration risk; the chief of staff owns it |
| 2 | 3-5 | Finance book with department tags, bank import, recurring payments, runway threshold; investor and senior-hiring CRM databases | Finance gains visibility without touching statutory books |
| 3 | 6-8 | Decide on the sales CRM: keep HubSpot/Salesforce and use KeilHQ CRM only for investors and key accounts, or move sales and delivery in | The biggest decision; it sets how much RevOps gains |

**Resistance.** RevOps will not move the sales CRM mid-quarter, and sales leadership is attached to its forecast tool. Finance will not replace the accounting tool the CA firm uses. Both are accepted. The CEO sets one rule: an action that is not a task in the Leadership Space was not agreed.

### Results (modeled)

| Metric | Baseline | Saving | Range (h/wk) | Assumption |
|---|---|---|---|---|
| Action follow-through | 15 h/wk | 25-40% | 3.75-6.0 | C1 |
| Meeting notes and follow-up | 10.5 h/wk | 35-55% | 3.68-5.78 | C2 |
| Weekly review assembly | 19 h/wk | 15-30% | 2.85-5.7 | C3 |
| Ad hoc data requests | 10 h/wk | 15-25% | 1.5-2.5 | C4 |
| Board and investor prep | 2.8 h/wk | 20-35% | 0.55-0.97 | C5 |
| Expense categorization and spend views | 8 h/wk | 25-45% | 2.0-3.6 | C6 |
| Invoicing and collections | 5 h/wk | 25-40% | 1.25-2.0 | C7 |
| Context hunting | 15 h/wk | 15-30% | 2.25-4.5 | C8 |
| Scheduling | 4 h/wk | 50-80% | 2.0-3.2 | C9 |
| **Total, company-wide adoption** | | | **19.8-34.3 h/wk (expected about 27)** | |
| **Total, operating layer only (CRM stays)** | | | **15.5-26.1 h/wk** | C10 |

| Outcome | Range | Basis |
|---|---|---|
| Time value at ₹1,600/h | **₹1.37-2.37 lakh/month** (expected ₹1.87 lakh) | C11 |
| Tool consolidation | **₹0-0.24 lakh/month** (expected ₹0.12 lakh) | C12 |
| **Total modeled benefit** | **₹1.37-2.61 lakh/month** (expected ₹1.99 lakh) | |
| Setup cost | 60-140 operating-core hours; payback about 2-7 weeks | C13 |
| Not in the totals | Faster decisions, fewer dropped commitments, earlier spend signals, a calmer board cycle | C14 |

About 2-3.5 hours per person per week is recovered. The chief of staff and associates gain most. RevOps gains least unless the CRM moves.

**Qualitative changes.** Every leadership decision has an owner and a date. Department spend is visible before the books close. Investor follow-ups do not depend on the CEO's inbox. Business reviews start from the same template and live views.

### What stays outside KeilHQ

- Budgets, plan models and budget vs actuals (spreadsheets or an FP&A tool). KeilHQ provides actuals by department, not budget amounts.
- Statutory accounting, tax filing, payroll and the general ledger.
- The warehouse, BI and product metrics.
- Quotas, territories, comp plans, forecast categories, and the sales forecast tool if one is used.
- Workflow automation (Zapier, n8n, CRM workflows). KeilHQ has no automation builder in the docs.
- OKRs and targets as a dedicated module.
- HRMS and ATS.
- Board decks and the data room.
- Scheduled report delivery (the executive summary is on demand).

### Residual risks and honest limits

- **Value depends on other teams.** The operating core sees only the data that sales, delivery and finance put into KeilHQ. Without the CRM, savings fall to about 15-26 hours a week.
- **Not a planning tool.** Teams that need budgeting, scenario models or forecasting will keep a dedicated tool or a spreadsheet.
- **Not a RevOps platform.** Quota, territory, comp and forecast categories are not covered.
- **No automation builder.** Teams whose main ask is "build custom workflows on our data" will keep their automation tools.
- **Agents are personal and on demand.** Shared, scheduled agents are not in the docs.
- **Seat price is unknown.** No verified price was found. For the 10-person core, the benefit equals about ₹13,700-26,100 per seat per month; with company-wide adoption the cost spreads across 120 seats, but so does the setup work.

---

## 2. Value proposition

**For** CEOs, COOs, chiefs of staff, RevOps and finance leads at 50-200 person companies,
**who** spend their weeks chasing commitments, rebuilding the same reports from many tools and answering one-off data requests,
**KeilHQ is** the operating layer where leadership decisions, actions, meetings, key relationships, spend and the review documents live together, with an assistant that can search and summarize across them.
**Unlike** a decision doc, a Slack thread, a CRM, an accounting export and a slide deck that each hold part of the truth,
**it** turns every meeting into owned, dated tasks and puts pipeline, delivery and spend in one place, so the weekly review starts from live data instead of a chase.

**Messages by role**
- **CEO:** know what was decided, who owns it and what slipped, without asking.
- **Chief of staff:** the action log builds itself from the meeting; the Friday chase is one filtered view.
- **Head of finance:** spend by department before the close; recurring payments, invoices and runway in one book.
- **RevOps:** if the CRM lives here, funnel, cycle time and pipeline questions are self-serve.
- **COO:** workload and overdue trends across teams on one screen.

**Where it is a weaker fit:** companies that run planning in a dedicated FP&A tool and want it replaced; large sales orgs that need quota, territory, comp and forecast categories; teams whose main need is a no-code automation builder; companies that will not move delivery or CRM work into KeilHQ.

---

## Appendix A: Assumptions

- C1 Action follow-through: chief of staff and 2 associates x 5 h = 15 h. 25-40%. 3.75-6.0 h.
- C2 Meeting notes: 7 people (CEO, COO, chief of staff, 2 associates, head of finance, RevOps manager) x 1.5 h = 10.5 h. 35-55%. 3.675-5.775 h.
- C3 Review assembly: RevOps 2 x 6 h + FP&A 4 h + founder's office 3 h = 19 h. 15-30% (low because much data stays in BI). 2.85-5.7 h.
- C4 Ad hoc requests: 2 RevOps x 5 h = 10 h. 15-25%. 1.5-2.5 h.
- C5 Board prep: 36 h a quarter / 13 weeks = 2.77 h. 20-35%. 0.55-0.97 h.
- C6 Expenses: accounts executive and FP&A = 8 h. 25-45%. 2.0-3.6 h.
- C7 Invoicing: 5 h. 25-40%. 1.25-2.0 h.
- C8 Context hunting: 10 x 1.5 h = 15 h. 15-30%. 2.25-4.5 h.
- C9 Scheduling: 4 people x 1 h. 50-80%. 2.0-3.2 h.
- Sum low: 3.75 + 3.68 + 2.85 + 1.5 + 0.55 + 2.0 + 1.25 + 2.25 + 2.0 = 19.83. High: 6.0 + 5.78 + 5.7 + 2.5 + 0.97 + 3.6 + 2.0 + 4.5 + 3.2 = 34.25. Expected is the midpoint, 27.04.
- C10 Operating layer only: remove C3 and C4 entirely as the conservative case. Low 19.83 - 2.85 - 1.5 = 15.48. High 34.25 - 5.7 - 2.5 = 26.05.
- C11 Cost per hour ₹1,600: assumed blended loaded cost of about ₹33 lakh a year across the 10 people / 2,080 h. This is conservative for the CEO and COO. Low 19.83 x 4.33 x 1,600 = ₹1,37,400. High 34.25 x 4.33 x 1,600 = ₹2,37,300. Expected 27.04 x 4.33 x 1,600 = ₹1,87,300.
- C12 Tools: docs seats for the core $100, scheduler 4 x $12 = $48, meeting notes 7 x $19 = $133; total $281 a month, about ₹23,600 at ₹84/$. Expected 50% (₹11,800); low zero. The CRM, BI, accounting, HRMS, automation and slide tools are not counted.
- C13 Setup: 60-140 hours for the core, excluding any CRM migration (that would be a much larger project). Payback: 140 / 19.83 = 7.1 weeks; 60 / 34.25 = 1.8 weeks; 100 / 27.04 = 3.7 weeks.
- C14 Not modeled: the value of decisions made sooner, forecast accuracy, avoided late hires, and earlier cost cuts. These can be larger than the time savings but cannot be estimated without real data.
- Per-seat figures: total benefit / 10 seats = ₹13,740 to ₹26,090. **KeilHQ plan pricing was not found in the docs and is not in this model.**

## Appendix B: Why these numbers are not stronger

No real team was measured. Baseline hours combine public role guides and surveys with judgment. Saving percentages are estimates of what each feature can remove. The biggest uncertainty is how much company data would actually live in KeilHQ. Run a two-week time log with a real operating core before using these figures.

## Appendix C: Research basis

- Chief of staff and founder's office: [Nautis: what a startup chief of staff does](https://getnautis.com/guides/what-does-a-startup-chief-of-staff-do) (four kinds of work, an illustrative 50-hour week); [Spyne chief of staff JD](https://careers.spyne.ai/jobs/chief-of-staff-ceo-s-office-27aea7/jd) (planning, OKRs, board, fundraising, ESOP, internal tools); [Foxsense chief of staff JD](https://builtin.com/job/chief-staff/12729066) (decision log, action log, compliance calendar, weekly operating summary); [Leapswitch chief of staff JD](https://www.simplyhired.co.in/job/jXHdrfKRUgIRcWpGUDB6MPwB1Z5-K6IWA6aGrmV5luDy6mFhqzuftA) (investor pipeline and CRM, follow-ups in 24 hours); [Founderside founder's office JD template](https://founderside.in/blog/founders-office-job-description-template); [Priyesh Thakkar: Founder's Office 101](https://priyeshthakkar.com/blog/founders-office-101) (decision queue, execution gap, narrative drift); [Uniqode chief of staff account](https://medium.com/uniqode-secret-sauce/what-it-means-to-be-a-chief-of-staff-cos-at-uniqode-edc46be8d991).
- RevOps: [RevOps Roles: sales ops weekly cadence](https://revopsroles.com/guides/sales-ops-manager); [The Revenue Thesis: RevOps guide](https://therevenuethesis.com/guides/revenue-operations) (systems, stages, forecasting, quota, comp, cadence); [Rework: a day in the life of a RevOps manager](https://resources.rework.com/guides/revops-playbooks/day-in-the-life-revops) (three forecast numbers 8-15% apart; three stakeholders, one dataset); [Weflow: RevOps responsibilities](https://www.weflow.ai/blog/revops-manager-responsibilities-and-skills) (stuck as a reporting function); [Prospeo: sales ops team](https://prospeo.io/s/sales-ops-team) (60% of analyst time on ad hoc requests); [Genflows: when to hire RevOps](https://www.genflows.com/blog/revops-manager-job-description-salary-2026); [Fairview: hiring a first RevOps manager](https://getfairview.com/blog/hire-revops-manager).
- Finance: [Forrester for Anaplan, 2026](https://www.anaplan.com/content/dam/anaplan/assets/documents/report/research-report/anaplan-forrester-opportunity-snapshot-2026-research-report.pdf) (4.6 systems, 6.7 days to close); [SaaS FinOps tech stack survey](https://www.forbesandersentechnology.com/wp-content/uploads/2022/12/FATech-SaaS-FinOps-Tech-Stack-Efficiency-Survey-Report.pdf) (60% manual budget vs actuals; 48% fragmented sources; 73% use CRM as a metrics source); [Pegasus Insights State of FP&A 2025](https://pegasusinsights.com/wp-content/uploads/2025/12/Pegasus-Insights-State-of-FPnA-and-Treasury-2025-Benchmark-Report.pdf) (board prep hours, forecast misses; 95 respondents); [Airbase finance survey](https://info.airbase.com/hubfs/44368323/LP_Download_Assets/The-Airbase-Annual-Survey-of-Finance-Professionals.pdf) (61% take over a week to close; 2020 data); [DataRails CFO survey](https://www.prnewswire.com/news-releases/datarails-survey-cfos-suffer-the-most-intensive-manual-work-in-the-c-suite-301525683.html) (10 hours a week of spreadsheet work; 2022); [AFP FP&A benchmarking 2025](https://7185359.fs1.hubspotusercontent-na1.net/hubfs/7185359/Research%20Surveys/SURVEYS/2025%20AFP%20FP%26A%20Benchmarking%20Survey%20Report.pdf?hsCtaAttrib=184619561819); [Vena 2026 FP&A report](https://www.venasolutions.com/hubfs/The%202026%20FPA%20Impact%20Report/2026%20FP&A%20Impact%20Report.pdf) (58% cite data quality and availability).
- Most finance and RevOps surveys are published by vendors selling to these teams and are used only to set plausible baselines.

Content in this file was paraphrased from the sources above.

## Appendix D: KeilHQ sources checked

`docs/product/features/{tasks,analytics,crm,finance,meetings,motion,scheduling,global-search}.mdx` and subfolders, especially `tasks/dependencies-and-approvals.mdx`, `analytics/overview.mdx`, `analytics/velocity-and-dashboards.mdx`, `crm/kanban-pipelines-and-deals.mdx`, `crm/overview.mdx`; `docs/core-features/finance/{transactions,books-and-ledgers}.mdx`; `docs/core-features/motion/skills.mdx`; `docs/ai-intelligence/custom-agents.mdx`; `docs/product/features/platform/data-export.mdx`; `docs/product/features/ai-assistant/*`.
