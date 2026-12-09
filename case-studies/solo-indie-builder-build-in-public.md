# Case Study: The Solo Indie Builder Who Builds in Public

> **Illustrative scenario.** "Mika Alder" and "Alder Labs" are fictional. This is a composite of the working pattern of well-known solo makers (shipping many products, marketing organically on X, building in public). It is not a real KeilHQ customer, and no real person here has used or endorsed KeilHQ. Hours and dollars are modeled from stated assumptions (Appendix A). Research figures come from public sources listed in Appendix C.

---

## 0. Working notes (what the skill phases produced)

### Phase 0: Scope
- **Team type:** solo founder/indie developer, multiple small products, organic distribution on X, build in public, experiments.
- **Purpose:** product validation and value proposition for the "solopreneur/indie dev" segment.
- **Path:** hypothetical. Output kept in `docs/plans/` (throwaway, not in the Mintlify site).

### Phase 1: Team profile

**Company**
| Field | Value |
|---|---|
| Name | Alder Labs (sole proprietorship, fictional) |
| Model | 3 live paid micro-products (one-time + subscriptions), 1 experiment in flight, occasional sponsorships and paid consulting |
| Revenue (assumed) | About $9,000/month combined, margin around 85-90% |
| Stage | Bootstrapped, no employees, one part-time contractor for security/server help |
| Audience (assumed) | About 14,000 followers on X, about 2,500 newsletter subscribers |
| Geography | Remote, moves between countries, so time zones shift often |
| Customers | Developers, other indie makers, small agencies |

**Structure and roles.** One person holds every role. The "departments" are hats, each with its own tools and pain:

| Hat | Daily/weekly work | Assumed hours/week (50 h total) |
|---|---|---|
| Developer | Build, ship, fix, deploy | 22 |
| Marketer / content | Reply on X, daily post, weekly thread, newsletter, launch clips | 9 |
| Support | Email replies, bug reports, refunds | 6 |
| Sales / partnerships | Sponsors, affiliates, consulting leads, acquirer DMs | 2 |
| Finance / admin | Invoices, expenses, tax prep, reconciliation | 3 |
| Product / planning | Backlog per product, prioritizing, deciding what to kill | 3 |
| Recovery overhead | Re-finding context after switching products, searching old threads and decisions | 4 |
| Calls | Customer, sponsor, and peer calls | 1 |

**Workload**
- 3 live products plus 1 experiment, each with its own repo, backlog, domain, and support inbox.
- About 30-45 support emails a week across products.
- 1 post a day plus daily replies; a weekly "metrics and lessons" post; a launch thread for each shipped feature.
- 2-4 inbound business conversations a week (sponsors, partners, consulting, acquirers).
- A new experiment about once a month, killed or kept within weeks.

**Work diversity.** In one day Mika can fix a webhook bug, answer a refund, write a launch thread, send an invoice to a sponsor, and sketch a new product. Six distinct work types per day is normal.

**Operations, end to end (current flow)**
1. Idea appears (shower thought, a reply on X, a customer email). Captured in Apple Notes or a Notion page.
2. Landing page and a quick prototype; a public post tests interest.
3. Interest is tracked by hand: likes, replies, DMs, waitlist rows in a spreadsheet.
4. Build, ship. Tasks live in Notion plus GitHub issues.
5. Launch: Mika rewrites commit messages and screenshots into a post. Scheduled in a posting tool.
6. Customers arrive, pay through the payment processor, and email support questions.
7. Feedback from X replies, emails, and DMs gets retyped into Notion when remembered.
8. Sponsors and partners go through Gmail, tracked in a Google Sheet; invoices built in a separate invoicing tool.
9. Monthly: revenue is pulled from each processor and pasted into a sheet; posted publicly as a metrics update.

**Current tool stack (assumed)**

| Tool | Purpose | Approx. monthly cost |
|---|---|---|
| Notion | Tasks, notes, docs, content calendar | $10 |
| GitHub | Code and issues | $0-4 |
| Gmail + Google Calendar | Email, calendar | existing |
| Calendly-style scheduler | Booking calls | $10 |
| Tally or similar | Intake and feedback forms | $0 |
| Google Sheets | "CRM" for sponsors/leads/affiliates, revenue log | $0 |
| Invoicing tool | Sponsor and consulting invoices | $0-15 |
| Typefully-style posting tool | Drafting and scheduling X posts | $12.50 |
| X Premium | Reach and features | $8 |
| Payment processor(s) | Subscriptions, one-time sales | % of revenue |
| Analytics (Plausible-style) | Traffic | $29 |
| Hosting (Vercel-style) | Deploys | $20 |
| Support inbox / shared email | Customer email | $0-10 |
| Newsletter tool | Email list | $0-30 |

About 13 tools, roughly $110-170/month in fixed cost, with three data hand-offs done by hand every week: feedback to backlog, lead to invoice, shipped feature to post.

**Inefficiencies** (the specifics are in the mapping table below).

**Constraints.** Strong preference for few, boring tools. Distrust of heavy process. Little tolerance for migration pain. Wants no calls on most days. Needs the workspace to be fast to set up.

### Phase 2: Feature verification (KeilHQ today)

| Feature claim | Source checked | Limits and gaps |
|---|---|---|
| Spaces and projects, tasks with List, Kanban, Calendar, Track, and Scheduling views, sprint buckets, dependencies | `docs/product/features/tasks.mdx`, `tasks/*` | Approval workflows exist and are optional |
| Motion documents: editor, folders, inline comments, **read-only public links with expiry**, export, Notion import | `docs/product/features/motion.mdx` | Public links are strictly read-only |
| Forms to CRM: 13 question types, direct CRM auto-projection, de-duplication, **UTM capture** (`utm_source`, `utm_medium`, `utm_campaign`) | `docs/product/features/forms/crm-sync-and-analytics.mdx` | Form tools are a form builder, not a customer helpdesk |
| CRM databases with custom fields, Kanban pipeline, lead capture with touch ledger, spreadsheet import | `docs/product/features/crm.mdx`, `crm/*` | Ad integrations (Meta) and WhatsApp are documented; no X/DM integration found |
| Mailbox: Gmail and Zoho, unified inbox, smart categories and noise filtering, slash-command canned templates, email to task and CRM logging | `docs/product/features/mailbox.mdx`, `mailbox/*` | Gmail and Zoho only. No bulk newsletter or sequence sending found |
| Meetings: recording (several capture modes), transcript, summary, 1-click action proposals | `docs/product/features/meetings.mdx`, `meetings/*` | Recording minutes capped by plan |
| Scheduling: public booking pages, Google Calendar sync, Google Meet link, double-booking protection | `docs/product/features/scheduling.mdx`, `scheduling/*` | Needs Google Calendar connected |
| Finance: multi-currency invoices, tax lines, recurring billing, **hosted Dodo Payments checkout on invoices**, bank statement OCR, ledger, runway forecast | `docs/product/features/finance.mdx`, `finance/*` | Built for invoiced work. Not a subscription/MRR dashboard for the maker's own SaaS (Stripe-style) |
| AI Assistant with 7 agents (orchestrator, tasks, CRM, Motion, email, meetings, finance) acting on live workspace data | `docs/product/features/ai-assistant/*` | Works on data inside KeilHQ; it does not read X |
| GitHub: two-way issue/task sync, PR tracking, commit linking, AI tools to list issues and convert to tasks | `docs/integrations-and-storage/github.mdx` | Needs repo linked to a space |
| MCP server for AI IDEs: `find_tasks`, `get_task`, `start_work`, `log_activity`, `update_description`, `set_status`; setup docs for **Kiro and Antigravity** | `docs/integrations-and-storage/mcp-tools.mdx`, `mcp-ide-setup.mdx` | Other IDEs not documented. **Activity tab hidden in personal orgs**, so agent notes show only in a company org |
| Global search with slash scopes (`/crm`, `/mail`, `/finance`, project scopes) | `docs/product/features/global-search.mdx` | In-workspace content only |
| Analytics: task velocity, activity feeds, AI daily summaries | `docs/product/features/analytics.mdx` | Operational analytics, not web or product analytics |
| Not found in docs | Searched for X/Twitter, scheduling of social posts | **No social posting or X analytics.** No web analytics. No end-customer helpdesk. No subscription revenue tracking |

### Phase 3: Pain-to-feature mapping

| # | Pain (specific) | Where it happens | Cost (assumed) | KeilHQ feature | How the flow changes | Residual gap |
|---|---|---|---|---|---|---|
| 1 | Context is lost across 4 products; each has its own Notion page, repo, and inbox | Notion, GitHub, Gmail, memory | 4 h/wk recovery overhead | A Space per product, personal tasks, global search with scopes, AI assistant that reads tasks/docs/mail | One place to ask "where did I leave off on product B?" and jump into the right Space | Search covers KeilHQ data only |
| 2 | Feedback from replies, emails, and form fills is retyped into Notion, or forgotten | X, Gmail, Tally, Notion | 2.5 h/wk | Forms and Mailbox into a CRM "Feedback" database or into tasks with email-to-task | Form and email feedback lands as records with UTM source; one click turns it into a task | **X replies and DMs still need to be pasted in by hand** |
| 3 | Shipped work does not become content because rewriting commits into posts is a chore | GitHub, Notion, posting tool | 3 h of the 9 h on X is drafting from scratch | GitHub issue/PR sync, tasks in Done, Calendar view as content calendar, Motion doc per launch, AI assistant drafts from the task and PR context | Move a task to Done, open its linked launch note in Motion, ask the assistant for a first draft | **Publishing and X analytics stay in the posting tool.** Drafts need human voice edits |
| 4 | Sponsors, affiliates, and consulting leads live in Gmail and a Sheet; invoices are built elsewhere | Gmail, Sheets, invoicing tool | 2 h/wk (leads) plus part of 3 h admin | CRM pipeline, Mailbox logging to the contact, Finance invoices with hosted checkout, ledger | Lead to deal to invoice in one chain; payment status updates the ledger | Not a replacement for accounting or tax filing |
| 5 | Customer support emails repeat the same answers | Gmail | 6 h/wk | Mailbox canned templates via slash commands, noise filtering, email to task for real bugs | Common answers inserted in seconds; bug emails become tasks in the product's Space | **No customer-facing helpdesk or help center** |
| 6 | Booking calls takes email ping-pong | Scheduler, Gmail | 1 h/wk | Scheduling booking pages with Google Meet | One link in the bio and in sponsor emails | Needs Google Calendar |
| 7 | Coding agent and backlog are disconnected | IDE, Notion | Part of the recovery overhead | MCP server: agent finds the task, starts it, logs progress, sets status | Task state updates as the agent works | Documented for Kiro and Antigravity only; other IDEs unverified |
| 8 | A public changelog or roadmap needs another tool | Notion public page, social posts | Small | Motion document with read-only expiring public link | Share roadmap page from the same place as the notes | Link expiry is a setting to manage |
| 9 | Revenue across products lives in separate payment dashboards and a monthly paste into a sheet | Payment processors, Sheets | 1 h/mo | None directly | Only sponsor and consulting income and expenses move into Finance | **Subscription MRR stays in the processor dashboards** |

Departments check: developer (1, 7), marketer (3, 8), support (5), sales (4), finance (4, 9 partial), planning (1, 2), calls (6). Meetings is not used because this segment often avoids calls; it is kept for the occasional customer or sponsor call.

---

## 1. Case study

# How a solo builder could win back roughly 5-9 hours a week, and gain a funnel for the audience they already built

### Snapshot

| | |
|---|---|
| Company | Alder Labs (fictional), solo founder, 3 live products plus 1 experiment |
| Revenue | About $9k/month combined (assumed) |
| Audience | About 14k on X, 2.5k email |
| Stack before | About 13 tools, 3 manual hand-offs per week |
| KeilHQ modules | Projects/Tasks, Motion, Forms, CRM, Mailbox, Finance, Scheduling, GitHub, MCP, AI Assistant |
| Rollout | About 3 weeks, one workflow at a time |
| Modeled result | About 4.6-8.6 hours a week saved (expected 6.6), about $800-1,490/month of time value, before plan cost |

### Situation

Mika ships fast. A new idea becomes a landing page in a day, and a post tests it in public. Three products make money, one is an experiment. Mika is the developer, marketer, support desk, sales, and bookkeeper. X is the main acquisition channel: about 14,000 followers, one post a day, many replies.

This is the shape of work that people like Pieter Levels, Marc Lou, and Tibo describe publicly: many products, little or no team, building in public as the primary marketing. It works, and the cost shows up in the work around the code.

### Challenge

**A Tuesday.** Mika fixes a webhook bug on Product A. A refund request arrives on Product B. A sponsor asks for an invoice. An X reply from a customer suggests a feature, and Mika means to save it. By 3 pm there are many tabs open and nothing written down. The feature request is never recorded.

The pains, tied to a tool or hand-off:
- **Context recovery:** about 4 hours a week going back through Notion, GitHub, and Gmail to remember where a product stood. Other solo founders running many products describe the same drain: one account lists separate codebases, hosting, support inboxes, and pricing per product.
- **Feedback leakage:** product feedback arrives on X, email, and forms. Only some of it reaches the backlog.
- **Ship-to-post gap:** features are shipped but not announced, because writing the post takes another hour. Public examples from solo makers show feature releases are among the better-performing post types, so the unposted work is lost reach.
- **Funnel gap:** attention without capture. One small study of 20 micro-SaaS founders (single blog, not rigorous) found build-in-public founders with an email/waitlist funnel finished far ahead of those without one. Mika has a newsletter, but X-to-signup attribution is a guess.
- **Lead-to-invoice chain:** sponsors and consulting leads go from Gmail to a Sheet to an invoicing tool by hand.

**Stakes.** At roughly 50 hours a week, Mika spends 9 hours on X, 6 on support, 3 on admin, and 4 on recovery. Anything that cuts that overhead goes straight back into shipping, and shipping is what generates the next post.

### Solution

Mika does not move code or hosting. KeilHQ takes the work around the code.

1. **One Space per product, plus a personal workspace.** Each product keeps its backlog, notes, and launch plan in its own Space. Mika uses a company org (not the personal org) so agent activity notes show in the task Activity tab.
2. **Intake that carries attribution.** A feedback form and a waitlist form link to a CRM database. Each submission records `utm_source`, so posts with `?utm_source=x` can be traced to signups. Support emails and bug reports from Mailbox become tasks with one click.
3. **Ship-to-post loop.** GitHub issues sync into tasks. When a task moves to Done, a launch note in Motion gets a first draft from the AI assistant using the task and PR context. The Calendar view serves as the content calendar. Mika edits for voice and posts through the existing posting tool.
4. **Sponsor and consulting pipeline.** Leads sit in a CRM Kanban pipeline. Mailbox logs the emails against the contact. Accepted deals become invoices with a hosted checkout link, and paid invoices post to the ledger.
5. **Support speed.** Common replies become slash-command templates in the Mailbox composer.
6. **Calls without ping-pong.** A booking page replaces the separate scheduler.
7. **Coding agent in the loop.** The MCP server lets Mika's AI IDE find the task, mark work started, log progress, and set status.

### Rollout

| Week | What | Why |
|---|---|---|
| 1 | Create Spaces; import backlogs and notes (Motion supports Notion import); connect GitHub | Highest overhead, lowest risk |
| 2 | Forms to CRM with UTM; Mailbox accounts; templates for the five most common replies | Fixes feedback leakage and support time |
| 3 | CRM pipeline and Finance for sponsors and consulting; booking page; MCP setup | Finishes the lead-to-invoice chain |

**Resistance.** Mika likes minimal stacks and has been burned by tool migrations. The fix is a parallel run: Notion stays read-only for two weeks, and only the first workflow (per-product Spaces) is mandatory. Anything that does not stick after week 3 is dropped.

### Results (modeled)

| Metric | Before | After (expected) | Range | Assumption |
|---|---|---|---|---|
| Context recovery | 4.0 h/wk | 2.5 h/wk | save 1.0-2.0 h | A1 |
| Feedback/lead triage and retyping | 2.5 h/wk | 1.3 h/wk | save 1.0-1.75 h | A2 |
| Drafting launch content | 3.0 h/wk | 2.1 h/wk | save 0.6-1.2 h | A3 |
| Support replies | 6.0 h/wk | 5.0 h/wk | save 0.9-1.8 h | A4 |
| Invoicing and admin (addressable part) | 2.0 h/wk | 1.2 h/wk | save 0.6-1.0 h | A5 |
| Call scheduling | 1.0 h/wk | 0.35 h/wk | save 0.5-0.8 h | A6 |
| **Total saved** | | | **4.6-8.6 h/wk (expected about 6.6)** | |
| Time value at $40/h | | | **about $800-1,490/month (expected about $1,140)** | A7 |
| Tool consolidation | | | $0-35/month, only if a scheduler or invoicing tool is cancelled | A8 |
| Setup cost | | | 8-20 hours one time; payback in under 1 to about 4 weeks | A9 |

In practice, 6.6 hours is about two extra deep-work sessions a week, using the 3-4 hour work session that solo makers describe as a unit. That is the real return: more shipping and posting from the same week.

**What changes qualitatively**
- Feedback stops disappearing; each request has a record and a source.
- Each launch has a note and a draft, so shipping and posting stay in step.
- A growing audience gets a measurable path: post, form, CRM record, deal or customer, with source tags.

### What stays outside KeilHQ

- Posting, scheduling, and X analytics (posting tool and X).
- Web analytics, session replay, and A/B testing.
- Subscription revenue and churn dashboards (payment processor).
- Email newsletters and automated nurture sequences.
- A customer-facing help center or helpdesk.
- Hosting, deploys, and the code itself.
- X DMs and replies enter KeilHQ only if Mika pastes them in.

### Residual risks and honest limits

- **Adoption is the real risk.** The model assumes Mika actually uses the workflows. At the low end of the range, with 20 hours of setup and partial use, payback takes about four weeks.
- **A scrappy-stack builder may not want this.** Pieter Levels ran his early sites on a single server with no framework, and Marc Lou has used the same stack for 20+ products. Makers who thrive on one-file simplicity may find a workspace tool heavy. The fit is strongest for those whose products, leads, and content have outgrown notes and sheets.
- **Meetings is a weak fit.** Several makers avoid calls on purpose.
- **Revenue is not modeled.** Any link from better funnel tracking to revenue depends on traffic and conversion rates this model does not know.
- **Plan price is not included** (Appendix A, A10).

---

## 2. Value proposition

**For** solo builders who ship several products and market in public on X,
**who** lose hours every week to context switching, scattered feedback, and manual hand-offs between code, content, leads, and invoices,
**KeilHQ is** a single workspace for everything around the code: backlog per product, intake with source tracking, lead-to-invoice pipeline, email, scheduling, and an AI assistant that reads and acts on all of it.
**Unlike** a stack of 10+ separate tools stitched with copy-paste,
**it** keeps one record from "a reply on X" to "a task shipped" to "a post drafted" to "an invoice paid", so the audience you build turns into a measurable pipeline.

**Three messages for this segment**
1. *Your product already has a backlog. Your business doesn't.* Leads, feedback, content, invoices, all in the same place as your tasks.
2. *Ship it, then post it.* A finished task is the start of a launch note, not a chore for later.
3. *Know which post paid for itself.* Source tags carry through forms to CRM records and invoices.

**Proof points to build next (not claims today):** an X-reply capture shortcut, a changelog export from completed tasks, a subscription revenue import, and newsletter sending. Each is a gap in the table above.

---

## Appendix A: Assumptions

- A1 Context recovery: 4 h/wk baseline, 25-50% reduction. Spaces and global search reduce hunting; they do not remove switching cost.
- A2 Feedback/lead triage: 2.5 h/wk, 40-70% reduction where inputs come from forms and email. X inputs stay manual.
- A3 Launch drafting: 3 h/wk of the 9 h on X, 20-40% reduction. Voice editing remains.
- A4 Support: 6 h/wk, 15-30% reduction from templates and email-to-task.
- A5 Admin: 2 of 3 h/wk addressable (sponsor and consulting invoices, expenses), 30-50% reduction.
- A6 Scheduling: 1 h/wk, 50-80% reduction.
- A7 Hourly value $40: $9,000/month over about 216 working hours a month (50 h x 4.33) is about $42/h, rounded down. Weekly saved hours x $40 x 4.33 = monthly value. Check: 4.6 x 40 x 4.33 = $797; 8.6 x 40 x 4.33 = $1,490; 6.6 x 40 x 4.33 = $1,143.
- A8 Tool consolidation: scheduler ($10) plus invoicing ($0-15) plus possibly Notion ($10). Counted only if cancelled.
- A9 Setup: 8-20 hours. Payback = setup hours / weekly saved hours: 20/4.6 = 4.3 weeks; 12/6.6 = 1.8 weeks; 8/8.6 = 0.9 weeks.
- A10 **KeilHQ plan price is not in this model** because no verified price was found in the docs. Net monthly gain = modeled time value + tool savings - plan price. The low case value ($797) leaves room for any plan priced below that.
- Sum check: low 1.0 + 1.0 + 0.6 + 0.9 + 0.6 + 0.5 = 4.6; high 2.0 + 1.75 + 1.2 + 1.8 + 1.0 + 0.8 = 8.55, rounded to 8.6.
- Time budget assumes a 50-hour week; hat hours total 50 (22+9+6+2+3+3+4+1).

## Appendix B: Why these numbers are not stronger

All savings are modeled. No real user was measured. The baseline hours come from patterns in public accounts, not from a measured time log. Run a one-week time log with a real builder before using this in public marketing.

## Appendix C: Research basis (public sources)

- Pieter Levels (levelsio): [Lex Fridman interview transcript](https://lexfridman.com/pieter-levels-transcript/) (builds mini-startups fast, solo, validates with payment); [levels.io on working without funding, team, or ads](https://levels.io/deviance) (single server, no framework, automated support, about 30 support inquiries a month when he hired help, organic marketing through his own story); [Product Hunt Radio notes](https://levels.io/product-hunt-radio) (automation over hiring).
- Marc Lou: [solopreneur story](https://marclou.com/p/my-solopreneur-story-0-to-65k-month-in-2-years) (17 products in 2 years, free side-tools to promote paid ones, build in public); [tech stack post](https://marclou.com/p/the-tech-stack-i-use-to-make-usd-52600-month) (21 products on one unchanged stack, small monthly tool costs).
- Tibo (Tibo Maker): [tools post](https://www.tmaker.io/blog/the-only-tools-i-use-to-run-a-1m-per-month-business) (distribution tooling, X analytics, Notion for tasks, many products); [interview](https://www.leverage.to/learn/dev/ai_show_tell/tibo) (one product a week for four months, nine of ten failed); [Starter Story-style X growth notes](https://www.starterstory.com/robv4) (track posts, repeat what works; this is a different founder).
- Danny Postma: [Bootstrapped Founder transcript](https://tbf.fm/episodes/240-danny-postma-an-indie-hackers-business-evolution/transcript) (build in public works best when the product is novel; a viral shareable launch).
- Multi-product solo founder pain: [Indie Hackers roundup](https://www.indiehackers.com/post/heres-how-these-founders-are-building-multiple-products-at-once-f4ee0aeb98) (messy revenue reports, shared accounts, support email, 3-4 hour work sessions, publishing schedule); [14 products solo](https://www.proventools.net/blog/running-14-products-solo-founder) (context switching, maintenance debt); [10 products solo](https://kapilpaliwal.hashnode.dev/the-unglamorous-truth-about-running-10-saas-products-solo) (support never stops, templates); [8 products](https://happybootstrapping.com/p/8-saas-products-as-a-solo-founder) (support load, weak marketing).
- Build-in-public time and results: [90-day X data](https://maketocreate.com/build-in-public-on-x-in-2026-the-70-30-reply-strategy-90-day-data/) (5-10 h a week on X; slow MRR attribution); [BIP ROI cohort](https://brightcurios.com/build-in-public-roi-drives-mrr-2026-data/) (small, single-blog study; funnel matters; treat as a hint); [4-month BIP log](https://www.pooniya.com/blog/building-in-public-actually-works-i-got-2400-followers-and-8k-mrr-in-4-months) (about 90 min a day); [X as a sales channel](https://zernio.beehiiv.com/p/x-is-a-sales-channel-just-not-the-kind-you-think) (small volume, warm buyers, attribution caveats).
- Support load example (a composite diary, not a named person): [support tickets at $25K MRR](https://www.operatorbook.dev/stories/the-month-support-tickets-ate-my-week-25k-mrr).

Content in this file was paraphrased from the sources above.

## Appendix D: KeilHQ sources checked

`docs/product/features/{tasks,motion,forms,crm,mailbox,meetings,scheduling,finance,analytics,global-search,support}.mdx` and their subfolders; `docs/product/features/ai-assistant/*`; `docs/integrations-and-storage/{github,mcp-tools,mcp-ide-setup}.mdx`; `docs/product/who-is-it-for.mdx`.
