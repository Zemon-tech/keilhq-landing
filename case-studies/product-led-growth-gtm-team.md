# Case Study: The In-House Growth and GTM Team at an AI Product Company

> **Illustrative scenario.** "Voxly" and every person in it are fictional. The profile is a composite built from public information about how growth and GTM teams at AI and productivity companies work. It is not a real KeilHQ customer, and none of the companies named in the research notes has used or endorsed KeilHQ. Hours and dollars are modeled from stated assumptions (Appendix A). Research figures come from public sources (Appendix C); several come from vendors that sell to GTM teams.

---

## 0. Working notes (what the skill phases produced)

### Phase 0: Scope
- **Team type:** an 8-15 person growth, GTM and sales team inside a product-led AI/SaaS company (self-serve first, sales-assist on top), with a lean GTM engineering function.
- **Purpose:** product validation and value proposition for this segment.
- **Path:** hypothetical. Output kept in `docs/plans/` (throwaway, outside the Mintlify site).
- **Honest framing up front:** this segment's core data (product usage, web traffic, SEO, ad spend, affiliate payouts) lives in tools KeilHQ does not replace. The fit is the team's operating layer, not its data stack. This is a more partial fit than the agency case.

### What the public record says about the companies and people named

| Company / person | Public facts (as published) | What it suggests for the team profile |
|---|---|---|
| Clay | Internal GTM engineering team builds all internal ops in two-week sprints; typical stack of Clay, Snowflake, Salesforce, Gong with Slack as the interface; signals pushed to Slack; humans edit AI drafts and edits become feedback; one rep's four-agent prospecting system turned into a team workflow | GTM engineer role, agents with human review, signals, sprints, a feedback loop. Also the problem of alert fatigue and a rough self-serve to sales handoff |
| Superhuman (Gaurav Vohra) | Growth pods (Expansion, Activation); Sean Ellis test; aha-moment hypothesis testing; human-led onboarding lifted full email migration above 65%; sales-assist in two echelons (hand-raisers first, weaker signals second); waitlist peaked near 500,000 | Experiment discipline, activation work, signal tiers, hand-raiser routing |
| Wispr Flow | Partner program run through Dub.co: 1M+ new users, $300K+ partner payouts, about 4x average ROAS (per Dub.co's own case study); revshare, CPL, CPC and bounties; paid-traffic and self-referral monitoring; large creator UGC | Partner and affiliate operations are a full workflow of their own |
| ElevenLabs | Creator growth team: organic video, affiliates (up to 22% commission), influencers, community; affiliate program set up by one engineer in a week; separate enterprise and mobile growth teams; SEO lead hired from Canva | Partnerships, creators, SEO and launches run in parallel |
| Explee | One third-party teardown counted 168 accounts promoting it, including 80 creator codes in one lane | Creator-code programs create hundreds of records to track. The teardown is a competitor-style analysis, so treat the counts as indicative |
| Stimuler | LinkedIn lists 41 employees (and also a 1-10 size band, so the data conflicts) | Small, lean team, no more detail used |
| Rohan Chaubey | Independent startup growth advisor; says he has worked with 220+ startups running channel experiments | An individual operator. Closer to the freelancer/consultant profile than to an in-house team |
| Attio, Notion, OpenAI, Grammarly, Heyclicky, Hector Serrano | Not researched in this pass | No claim made |

OpenAI-, Notion- and Grammarly-scale teams are out of scope: they have data warehouses, internal tools and security needs that were not verified against KeilHQ.

### Phase 1: Team profile

**Company**
| Field | Value (assumed) |
|---|---|
| Name | Voxly (fictional), an AI voice and writing assistant, Bengaluru and remote |
| Stage | Series A, 55 employees, about $6M ARR, growing about 3x a year |
| Model | 80% self-serve subscriptions, 20% team plans sold with sales assist |
| Customers | Individuals, creators, small teams; US, India, UK |
| Pressure | Hold activation, grow team-plan revenue, cut paid CAC, build organic and partner channels |

**Team (11 people)**
| Function | Roles | Headcount |
|---|---|---|
| Leadership | Head of Growth | 1 |
| Growth and experiments | Growth PM, 2 growth marketers | 3 |
| Partnerships | Partnerships and affiliates manager, creator/community manager | 2 |
| SEO, AEO and content | SEO/AEO lead | 1 |
| GTM engineering and RevOps | GTM engineer | 1 |
| Sales-assist | 2 account executives, 1 SDR | 3 |
| Shared | Data analyst (from the data team, not counted) | 0 |

**Responsibilities**
- **Head of Growth:** sets the channel mix, owns the funnel number, reviews experiments weekly, reports to the CEO.
- **Growth PM and marketers:** activation and conversion experiments, lifecycle email, landing pages, paid tests.
- **Partnerships and creators:** recruit and brief affiliates, creators and paid partners; set rewards; watch for self-referral and paid-brand-keyword abuse; negotiate sponsorships.
- **SEO/AEO lead:** keyword and answer-engine research, content briefs, comparison pages, tracking mentions in AI answers.
- **GTM engineer:** builds automations, enrichment workflows, signal alerts, agents and shared prompts; owns CRM hygiene.
- **Sales-assist:** work hand-raisers and expansion signals from product usage; discovery calls; follow-ups.

**Workload**
- 4-6 live experiments at once; 3 experiments shipped a week; many ideas, no shared backlog.
- About 200 partner/creator records in motion (applications, outreach, briefs, payouts).
- 30-40 inbound hand-raisers and signal-flagged accounts a week; about 25 sales and partner calls a week.
- A weekly growth review and a monthly board metrics pack.
- Always-on research: ICP refinement, competitor and trend watching, what is going viral.

**Work diversity.** One growth marketer might in a day write an experiment brief, review a landing-page test, answer a creator's question, check a signal alert and pull numbers for the weekly review. The GTM engineer swings between enrichment fixes, a new agent, and ad hoc requests.

**Operations: signal to revenue**
1. Data arrives: product events, site traffic, inbound forms, waitlist, partner applications, social mentions.
2. The team spots a signal (a team of five users from one company, a spike from one creator, a search trend).
3. Research and enrichment on the account, creator or keyword.
4. Decide a play: outreach, partner offer, experiment, content.
5. Run it; log the activity per lead and partner.
6. Meetings, calls, follow-ups, scheduling.
7. Measure and review; write what was learned.
8. Roll winners into a standard play; retire losers.

**Current tool stack (assumed; typical for the segment)**

| Layer | Tool | Notes |
|---|---|---|
| Product analytics and events | PostHog/Amplitude | Kept |
| Warehouse and BI | Metabase/Looker | Kept |
| CRM | HubSpot or Attio-style, 8 seats | Candidate to consolidate |
| Enrichment and agents | Clay, Apollo | Kept |
| Outreach sending | Smartlead/Instantly-style | Kept |
| Partner and affiliate platform | Dub.co-style | Kept |
| SEO | Ahrefs/Semrush | Kept |
| Docs, experiment log, specs | Notion (team seats) | Candidate to consolidate |
| Meetings | Gong-style or Fireflies-style notes, 8 seats | Candidate to consolidate |
| Scheduling | Calendly, 4 seats | Candidate to consolidate |
| AI | ChatGPT/Claude team plans, internal prompts | Kept |
| Automation | Zapier/n8n | Kept |
| Social and content | Typefully, Canva, Webflow/Framer | Kept |
| Chat and drive | Slack, Google Workspace | Kept |

About 16 tools, within the range where the 2026 GTMStack survey found 17% of teams (16-20 tools); it also found that "too many tools, not enough integration" is the top challenge, at 41%.

**Inefficiencies.** Detailed in the mapping table.

**Constraints.** Product data and attribution stay in the analytics stack. The team likes best-of-breed tools and will not give up Clay or an affiliate platform. Engineers' time for growth experiments is scarce. Data and privacy rules apply to usage data.

### Phase 2: Feature verification

| Claim | Source checked | Limits and gaps |
|---|---|---|
| CRM with custom databases and fields, pipelines with stage durations, record drawer, activity log | `docs/product/features/crm.mdx`, `crm/*` | Roles from viewer to admin |
| Separate CRM databases for different objects (e.g. leads, partners, creators, feedback) | `docs/product/features/forms/crm-sync-and-analytics.mdx` (multiple org databases) | One org can keep several databases |
| CSV/Excel drag-and-drop import with column mapping and AI property consolidation; CSV export | `docs/product/features/crm.mdx` | Import is manual, not a live data feed |
| Lead capture from web forms, Meta Lead Ads, WhatsApp, Tally; de-duplication; **touch ledger** with first-touch source, latest campaign, UTMs | `crm/lead-capture-and-touch-ledger.mdx` | No product-event ingestion found; usage signals would arrive only through CSV or by hand |
| **1-click Research** on a record (Exa neural search plus web) and ICP prospecting import | `crm/lead-capture-and-touch-ledger.mdx`, `crm.mdx` | Per record; no bulk waterfall enrichment found |
| Forms to CRM with UTM capture (waitlist, hand-raiser, partner application) | `docs/product/features/forms/*` | 13 question types |
| Mailbox (Gmail, Zoho), unified inbox, templates, log to CRM, email to task | `docs/product/features/mailbox*` | No cold sequencing |
| Meetings: in-browser recorder without a bot, transcript, summary, 1-click action proposals | `docs/product/features/meetings*` | Plan minute limits; no CRM call-scoring feature found |
| Scheduling: booking pages, Google Calendar and Meet | `docs/product/features/scheduling*` | |
| Tasks: Kanban, List, Calendar, Track views; sprints and capacity; dependencies | `docs/product/features/tasks*` | Good fit for experiment boards; no built-in A/B testing |
| Motion: documents, folders, AI brainstorm for briefs and specs, comments, expiring read-only links, Notion import and export | `docs/product/features/motion*`, `integrations-and-storage/notion.mdx` | |
| **Skills**: reusable instruction pages stored in Motion, applied when @-mentioned, readable org-wide | `docs/core-features/motion/skills.mdx` | Never applied automatically |
| **Custom agents**: defined by chat, tools chosen, called by @-mention; writes need approval | `docs/ai-intelligence/custom-agents.mdx` | **Personal only; sharing with teammates is not available.** Scheduled or triggered runs were not found |
| AI Assistant with 7 agents (orchestrator, tasks, CRM, Motion, email, meetings, finance) on workspace data | `docs/product/features/ai-assistant/*` | Works on KeilHQ data |
| AI connectors via MCP | `integrations-and-storage/ai-connectors.mdx` | Only a curated catalog; Gamma is the first; no custom URLs |
| MCP server and API tokens for AI IDE agents | `integrations-and-storage/mcp-tools.mdx`, `agent-api-tokens.mdx` | Task routes only; CRM routes are blocked for tokens |
| Analytics: velocity, activity feeds, AI summary, **CSV visualizer** for blending external exports | `docs/product/features/analytics/*` | Not a product-analytics or BI tool |
| Finance: invoices, multi-currency, ledger | `docs/product/features/finance/*` | Useful for sponsorship and paid-partnership invoices, not partner payouts at scale |
| Global search with slash scopes | `docs/product/features/global-search.mdx` | |
| Not found | Searched docs | **No product usage or event ingestion. No web or SEO analytics. No affiliate or payout platform. No A/B testing. No trend or social listening. No scheduled agents. No cold-email sequencing** |

### Phase 3: Pain-to-feature mapping

| # | Pain (specific) | Where | Cost (assumed) | KeilHQ feature | New flow | Residual gap |
|---|---|---|---|---|---|---|
| 1 | Sales-assist reps research hand-raisers across the CRM, LinkedIn and the web, then retype notes | CRM, browser, notes | 4 people x 6 h = 24 h/wk | Research button, touch ledger, dedupe, Mailbox logging, forms with UTM | Hand-raiser form lands as a record with source; one click researches it | **Product-usage signals stay in the analytics stack**; bulk enrichment stays in Clay |
| 2 | Experiments have no shared backlog or hypothesis log; learnings are lost | Notion pages, Slack, Sheets | 6 people x 2.5 h = 15 h/wk | A Space with an experiment board (Kanban/Calendar views), a Motion doc per experiment (hypothesis, KPI, result), search across them | Every idea enters one board; every result is written down and findable | **No A/B test engine**; numbers come from the analytics tool |
| 3 | Partner, affiliate and creator pipeline lives in sheets and DMs: applications, briefs, status | Sheets, Gmail, Dub-style platform | 2 people x 8 h = 16 h/wk | A CRM database for partners and creators with stages, forms for applications, Mailbox logging, briefs in Motion | One pipeline from application to active to top performer; every touch logged | **Payouts, rewards and fraud monitoring stay in the partner platform** |
| 4 | Calls with customers, partners and prospects produce notes that never become tasks | Meet/Zoom, notes tool, CRM | 8 people x 1.5 h = 12 h/wk | Meetings with summary and action proposals into the right Space or record | Approve action items as tasks; notes sit on the account | Plan minute limits; no call-coaching analytics |
| 5 | ICPs, playbooks and prompts are scattered; each person's AI prompts differ in quality | Notion, personal chats, Docs | In context hunting | Motion pages as **skills** (shared), ICP docs, the assistant @-mentions a skill | One reviewed skill per play (e.g. ICP scoring, partner brief) that everyone invokes | Custom agents stay personal; skills are the shared layer |
| 6 | Context hunting across Notion, Drive, Slack, CRM and calendar | All | 11 people x 1.2 h = 13.2 h/wk | Global search with scopes, AI assistant across modules | Ask once, search all KeilHQ data | Slack and the analytics stack are outside |
| 7 | Weekly growth review and board pack are assembled by hand from exports | Sheets, BI, Slides | 3 people x 3 h = 9 h/wk | CSV visualizer for external exports, CRM and task data, AI daily summary, Motion review page | Drop the week's exports in; the review doc is built from live pipeline and experiment data | **Product metrics stay in BI/analytics** |
| 8 | Booking hand-raisers and partner calls creates scheduling back-and-forth | Calendly, Gmail | 3 people x 1 h = 3 h/wk | Booking pages with Meet links, linked to the CRM record | One link in the hand-raiser reply | Needs Google Calendar |
| 9 | Sponsorship and paid-partnership deals: contract, invoice, payment tracking | Gmail, Sheets | 2 h/wk | CRM stage to Finance invoice or expense, ledger | Deal record leads straight to an invoice or expense entry | Not a payout system |
| 10 | Trend and "what's going viral" watching for content ideas | Social apps, newsletters | Not modeled | None | An experiment task and a Motion idea board can hold what the team finds | **No trend monitoring or scheduled agent found** |

Function check: leadership (2, 7), growth (2, 5, 6, 7), partnerships (3, 9), SEO/AEO (2, 5, 6; no direct feature), GTM engineering (5 partial; the MCP and custom-agent tools help individuals only), sales-assist (1, 4, 8). **The SEO/AEO lead gains least**, because their main data comes from SEO and analytics tools.

---

## 1. Case study

# How an 11-person growth and GTM team could recover about 21-37 hours a week without touching its data stack

### Snapshot

| | |
|---|---|
| Company | Voxly (fictional), AI voice and writing assistant, 55 people, about $6M ARR |
| Team | 11-person growth and GTM team: growth, partnerships, SEO/AEO, GTM engineering, sales-assist |
| Stack before | About 16 tools |
| KeilHQ modules | CRM, Forms, Meetings, Mailbox, Scheduling, Projects/Tasks, Motion (docs and skills), Analytics CSV, AI Assistant, Finance (light) |
| Stays outside | Product analytics, warehouse and BI, Clay and Apollo, outreach sender, partner platform, SEO tools, ad platforms, A/B testing |
| Rollout | 8 weeks, three waves |
| Modeled result | 21-37 hours a week recovered (expected about 29); about $5.5-10k/month of time value; payback in about 2-8 weeks |

### Situation

Voxly grows through the product. Most revenue is self-serve, and the team spends its time finding where to push: which users look ready for a team plan, which creators and affiliates bring the best users, which keywords and answer-engine queries could bring more, and which experiment to run next.

This matches what public accounts describe at companies like Superhuman, Clay, Wispr Flow and ElevenLabs: growth pods and experiments, a GTM engineer who builds automations, signal-driven outreach, and a partner and creator program that becomes a function of its own.

### Challenge

**A Thursday.** A growth marketer proposes an experiment in Slack. Nobody remembers that a similar test ran in March. A hand-raiser comes in, and an AE copies the company into three tabs to learn who they are. The partnerships manager answers four creator DMs, then updates a sheet that is already out of date. At 4 pm the Head of Growth asks for last week's learnings for the board pack, and the GTM engineer builds it from five exports.

The costs, tied to hand-offs:
- **Tool sprawl and data:** the 2026 GTMStack survey (847 teams, vendor-run) found 41% cite too many tools with weak integration, 38% cite data quality, and 63% rate their CRM data "fair" or worse. The median SDR spends 35-50% of their time on non-selling work.
- **Experiments without memory:** a 2022 GrowthHackers survey of 236 businesses found "prioritizing what to test" was the top challenge, over 40% had no shared idea backlog, more than half had no tool centralizing experiment information, and 65% confirmed their hypothesis in fewer than half of their tests. Losing the log wastes the one asset a failed test leaves.
- **Partner operations:** programs like Wispr Flow's (thousands of partners, varied rewards, bounties, fraud checks) and ElevenLabs' (affiliates, creator partners, ambassadors) show how many records and decisions sit behind a creator channel. That is a pipeline, and it is usually run from sheets and DMs.
- **Signals scattered:** Clay's own team describes signals, call notes, usage and CRM data being stitched together by a dedicated engineering team, and describes alert fatigue as volume grew. A team without that engineering depth does the stitching by hand.

**Stakes.** A lean team that runs partner, SEO, experiments and sales-assist cannot add headcount for the coordination work. Every hour recovered goes to the next experiment or the next hand-raiser.

### Solution

The team keeps its data stack and uses KeilHQ as the layer where decisions, people and follow-up live.

1. **One growth Space.** An experiment board (idea, hypothesis, running, readout, decided) with a Motion doc per experiment. Search finds every past test.
2. **A CRM with several databases.** Hand-raisers and team-plan leads in one; partners, affiliates and creators in another; competitor and feedback notes in a third. Each record has a touch ledger with source and UTM. Forms feed waitlist, hand-raiser and partner-application intake. Product-usage lists exported from the analytics tool are imported as CSV for flagged accounts.
3. **Research on demand.** Reps press Research on a record; the GTM engineer keeps Clay for volume.
4. **Skills as the shared prompt library.** The GTM engineer writes reviewed skills as Motion pages (ICP scoring, hand-raiser research brief, partner brief, experiment readout template). Anyone @-mentions a skill. Personal custom agents handle individual routines; the shared layer is the skill.
5. **Calls to tasks.** Customer, partner and prospect calls are recorded in the browser; summaries and action proposals attach to the record or the Space.
6. **Weekly review built from live data.** The pipeline, experiments and tasks are in KeilHQ; the week's analytics export goes into the CSV visualizer; the review doc is a Motion page.
7. **Booking and deals.** Booking pages for hand-raisers and partners. Sponsorship deals move from CRM stage to an invoice or expense in Finance.

### Rollout

| Wave | Weeks | What | Why first |
|---|---|---|---|
| 1 | 1-3 | Experiment Space, Motion library (move the Notion experiment log), skills for 3-4 core plays | No risk to live revenue; immediate value |
| 2 | 4-6 | CRM databases, forms with UTM, Research, Mailbox logging, booking pages, Meetings | Sales-assist and partnerships feel it daily |
| 3 | 7-8 | Weekly review process, Finance for sponsorships, retire Calendly and the notes tool | Last, once the team trusts the records |

**Resistance.** The GTM engineer worries about losing flexibility and about CRM routes being closed to tokens. The agreement: Clay and the analytics stack stay; KeilHQ owns people, decisions and follow-up. The Head of Growth sets one rule: no experiment starts without a doc in the Space.

### Results (modeled)

| Metric | Baseline | Expected saving | Range (h/wk) | Assumption |
|---|---|---|---|---|
| Lead research and logging | 24 h/wk | 15-30% | 3.6-7.2 | B1 |
| Experiment backlog and learnings | 15 h/wk | 25-40% | 3.75-6.0 | B2 |
| Meeting notes and follow-up | 12 h/wk | 35-55% | 4.2-6.6 | B3 |
| Context hunting | 13.2 h/wk | 15-30% | 2.0-3.96 | B4 |
| Partner and creator pipeline | 16 h/wk | 25-40% | 4.0-6.4 | B5 |
| Weekly review assembly | 9 h/wk | 20-35% | 1.8-3.15 | B6 |
| Scheduling | 3 h/wk | 50-80% | 1.5-2.4 | B7 |
| Deal and invoice admin | 2 h/wk | 25-40% | 0.5-0.8 | B8 |
| **Total** | | | **21.35-36.5 h/wk (expected about 29)** | |

| Outcome | Range | Basis |
|---|---|---|
| Time value at $60/h | **$5,550-9,490/month** (expected $7,520) | B9 |
| Tool consolidation | **$0-540/month** (expected $270) | B10 |
| **Total modeled benefit** | **$5,550-10,030/month** (expected $7,790) | |
| Setup cost | 80-180 team hours; payback about 2-8 weeks | B11 |
| Break-even seat price | about $500-910 per seat per month | B12 |
| Unmodeled upside | About one extra experiment a week | B13 |

About 2-3 hours per person per week is recovered, unevenly: sales-assist and partnerships gain most, the SEO/AEO lead least.

**Qualitative changes.** Past experiments can be found. Every partner has a history. Every hand-raiser has a source and a research summary. The weekly review stops being a scramble.

### What stays outside KeilHQ

- Product analytics, event data, warehouse and BI. KeilHQ does not ingest usage events.
- Large-scale enrichment, list building and cold-email sending (Clay, Apollo, sender).
- Partner and affiliate platforms: tracking links, rewards, payouts, fraud checks.
- SEO and answer-engine tools; web analytics; ad platforms; A/B testing.
- Trend and social listening, and scheduled agents (not found in the docs).
- Slack-first workflows that depend on alerts in chat.

### Residual risks and honest limits

- **The data stack decides the best plays.** If most value comes from usage signals, the team still needs the analytics, warehouse and Clay stack, and KeilHQ only organizes what happens after a signal arrives.
- **Agents are personal.** Sharing a custom agent with teammates is not available, so shared agent-like behavior has to be written as skills, and agents cannot yet run on a schedule as far as the docs show.
- **MCP tokens do not reach CRM routes.** An IDE agent can work on tasks but not on CRM data.
- **Weaker fit for the data-heavy teams.** OpenAI-, Notion- and Grammarly-scale teams and teams with their own internal tools are not covered here.
- **Seat price is unknown.** No verified price was found; B12 gives the break-even.

---

## 2. Value proposition

**For** product-led growth and GTM teams of 8-15 people who run experiments, partner and creator programs, SEO, and sales-assist on top of a self-serve product,
**who** lose hours each week to scattered experiment logs, partner sheets, call notes and context hunting, while their data stack stays specialized,
**KeilHQ is** the operating layer for the team's own work: experiments, leads, partners, calls, plays and follow-ups in one workspace, with shared skills and an assistant that can search and act across it.
**Unlike** a mix of Notion, a CRM, a notes tool, a scheduler and spreadsheets joined by hand,
**it** keeps one record per lead, partner and experiment, with source and history, so the team can learn from what it has already tried.

**Messages by role**
- **Head of Growth:** see experiments, pipeline and partners in one place; every test leaves a record.
- **GTM engineer:** write a play once as a skill; keep Clay for volume; stop answering "where is the doc".
- **Partnerships:** one pipeline from application to top performer, with every touch logged.
- **Sales-assist:** a hand-raiser arrives with its source, research and a booking link.
- **Growth marketers:** hypothesis, result and decision in one searchable log.

**Where it is a weaker fit:** teams whose value is mostly in event data and a warehouse; teams that need scheduled, shared agents today; SEO-only teams; companies at OpenAI, Notion or Grammarly scale.

---

## Appendix A: Assumptions

- B1 Lead research and logging: SDR, 2 AEs and the partnerships manager = 4 people x 6 h = 24 h. 15-30% (lower than the agency case because Clay already carries the research load). 3.6-7.2 h.
- B2 Experiment backlog and learnings: Head, growth PM, 2 growth marketers, GTM engineer, SEO lead = 6 x 2.5 h = 15 h. 25-40%. 3.75-6.0 h.
- B3 Meeting follow-up: 8 call-takers x 1.5 h = 12 h. 35-55%. 4.2-6.6 h.
- B4 Context hunting: 11 x 1.2 h = 13.2 h. 15-30%. 1.98-3.96 h (shown as 2.0-3.96).
- B5 Partner and creator pipeline: 2 people x 8 h = 16 h. 25-40%. 4.0-6.4 h.
- B6 Weekly review assembly: 3 people x 3 h = 9 h. 20-35%. 1.8-3.15 h.
- B7 Scheduling: 3 people x 1 h = 3 h. 50-80%. 1.5-2.4 h.
- B8 Deal and invoice admin: 2 h. 25-40%. 0.5-0.8 h.
- Sum low: 3.6 + 3.75 + 4.2 + 2.0 + 4.0 + 1.8 + 1.5 + 0.5 = 21.35. High: 7.2 + 6.0 + 6.6 + 3.96 + 6.4 + 3.15 + 2.4 + 0.8 = 36.51. Expected is the midpoint, 28.9.
- B9 Cost per hour $60: assumed $125k loaded annual cost / 2,080 h. Low 21.35 x 4.33 x 60 = $5,547. High 36.51 x 4.33 x 60 = $9,486. Expected 28.93 x 4.33 x 60 = $7,516.
- B10 Tools that could be replaced: Notion team seats $110, CRM 8 seats $232, scheduler 4 x $12 = $48, meeting notes 8 x $19 = $152; total $542/month. Expected is 50% ($271), low is zero (the team decides what to cancel). Clay, Apollo, sender, analytics, BI, partner platform, SEO, AI and automation tools are not counted.
- B11 Setup: 80-180 team hours (about 7-16 per person). Payback = setup / weekly hours: 180 / 21.35 = 8.4 weeks; 80 / 36.51 = 2.2 weeks; 130 / 28.93 = 4.5 weeks.
- B12 Break-even per seat = monthly benefit / 11 seats: $5,547 / 11 = $504; $10,028 / 11 = $912; $7,787 / 11 = $708. **KeilHQ plan pricing was not found in the docs and is not in this model.**
- B13 Upside, not in the totals: 28.9 h x 25% reinvested = 7.2 h/wk; at an assumed 8 hours per experiment that is about 0.9 extra experiments a week, or about 3.9 a month. The value of an experiment depends on the win rate and effect size, which this model does not know.
- The 21-37 hours range in the headline rounds 21.35-36.5.

## Appendix B: Why these numbers are not stronger

No real team was measured. Baseline hours are judgments informed by public surveys, many from vendors. Saving percentages are estimates of what each feature can remove. Time a real growth team for two weeks before using these numbers externally.

## Appendix C: Research basis

- Clay: [how Clay built its GTM engineering function](https://www.clay.com/blog/how-we-built-gtm-engineering-function) (internal GTM engineers, two-week sprints, Slack as the interface, signals, human-in-the-loop); [Clay's four-agent prospecting system](https://www.clay.com/blog/cold-outbound-enterprise-accounts) (manual research of 85+ minutes per account cut to minutes; reps design plays and ops builds them; edits feed prompt tests); [17 automated GTM workflows](https://www.growthunhinged.com/p/inside-clay-s-gtm-machine) (signal workflows with human approval); [First Round on Clay's GTM](https://review.firstround.com/the-gtm-inflection-points-that-powered-clay-to-a-1b-valuation/) (community and creator programs); [Gauntlet AI on Clay](https://gauntletai.com/ai-first-org/inside-clay) (alert fatigue).
- Superhuman and Gaurav Vohra: [Pocus on Superhuman's PLG](https://www.pocus.com/blog/superhumans-path-to-plg-virality-delight-and-humans-at-the-helm) (Sean Ellis test, aha moment); [The Growth CMO interview](https://www.thegrowthcmo.co/p/singleplayer-multiplayer-superhuman-gaurav-vohra) (growth pods, hand-raisers first); [Gaurav Vohra on onboarding](https://substack.gauravvohra.com/p/obsessing-over-onboarding-for-10) (human-led onboarding results); [Hybrid GTM episode](https://www.hybridgtm.com/p/the-ongoing-plg-journey-of-superhuman) (waitlist near 500,000).
- Wispr Flow: [Dub.co case study](https://dub.co/customers/wisprflow) (vendor-published results; partner rewards and fraud monitoring); [Systemaic teardown](https://www.systemaic.com/teardowns/wispr-flow) (channel mix, creator links).
- ElevenLabs: [creator growth lead profile](https://jamesmcaulay.co.uk/startups/elevenlabs/) (creator, affiliate and SEO functions); [creator program write-up](https://www.creator-works.com/blog/elevenlabs-creator-program) (affiliate terms, creator tiers); [20VC transcript](https://www.996.fm/episodes/20vc--ep-ba629aba/) (affiliate scale, separate growth teams).
- Explee: [Shaplyn teardown](https://shaplyn.com/teardowns/explee) (third-party counts of creator accounts and codes).
- Rohan Chaubey: [LinkedIn profile](https://linkedin.com/in/rohanchaubey1) (self-described experiment-led growth advisor). Stimuler: [LinkedIn company page](https://linkedin.com/company/stimuler) (size data conflicts).
- Team pain: [GTMStack 2026 survey of 847 teams](https://gtmstack.app/blog/state-of-gtm-ops-2026) (vendor-run); [GrowthHackers State of Growth 2022](https://runwise.co/wp-content/uploads/2022/09/The-State-of-Growth-2022-GrowthHackers.pdf) (experimentation challenges); [LeanData 2026](https://www.leandata.com/state-of-martech-revops-report-2026/); [HubSpot State of RevOps 2025](https://21423273.fs1.hubspotusercontent-na1.net/hubfs/21423273/Guides%20and%20eBook%20PDFs/State%20of%20RevOps%202025.pdf); [Zapier RevOps automation report](https://res.cloudinary.com/zapier-media/image/upload/v1743617362/Guides/Gated%20Guides%20-%20PDF%20Downloads/Zapier_State-of-Revops-Automation-Report_brfem7.pdf). Vendor reports are used only to set plausible baselines.

Content in this file was paraphrased from the sources above.

## Appendix D: KeilHQ sources checked

`docs/product/features/{crm,forms,mailbox,meetings,scheduling,tasks,motion,analytics,finance,global-search}.mdx` and subfolders; `docs/product/features/crm/lead-capture-and-touch-ledger.mdx`; `docs/core-features/motion/skills.mdx`; `docs/ai-intelligence/custom-agents.mdx`; `docs/product/features/ai-assistant/*`; `docs/integrations-and-storage/{notion,ai-connectors,mcp-tools,agent-api-tokens}.mdx`.
