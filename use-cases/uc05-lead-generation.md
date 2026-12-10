# Use Case 5: Generate Leads

## 1. Use case overview

**What it is.** Leads come into one CRM database from your own channels (web forms, Meta lead ads, WhatsApp, Tally forms, booking pages, CSV imports) and from AI-assisted web prospecting against an ideal customer profile. Every touch is recorded with its source and UTM data.

**Who owns it.** A founder, growth lead or SDR owns intake and sourcing. Marketing owns the forms and ad connections. A salesperson or founder takes over at qualification ([UC06](uc06-lead-management-and-pipeline.md)).

**When you need it.** Leads arrive in three places (ad platform, inbox, a form tool), someone copies them into a sheet, and you cannot say which channel produced the clients you won.

## 2. The problem it solves

**In buyer language.**
- "Leads from our ads sit in Meta for days."
- "I do not know which campaign brought the good ones."
- "Prospecting eats my week."

**What it costs when unsolved.**
- Slow response. The best-known study (Oldroyd, McElheran and Elkington, 2011; 2,241 companies) found 37% responded to a web lead within an hour, 24% took over a day and 23% never replied. Newer vendor audits show little change: Workato (2026, 114 B2B companies) found none called within five minutes and 69% never called; Artemis GTM (2026) reports a median response of 42 hours. These are vendor studies with caveats, and the five-minute claims often cited trace to a 2007 vendor study, so treat them as direction, not a promise.
- Admin time. Salesforce's State of Sales 2026 (4,050 sales professionals, vendor survey) says reps spend 40% of their week selling and 60% on other work; prospecting takes nearly a full day a week and 48% say they lack time for outreach.
- Lost attribution, so budget goes to channels you cannot compare.

## 3. How it works in KeilHQ

**Modules.** CRM (databases, record drawer, touch ledger, dedupe review), Forms, Scheduling, Integrations hub, AI assistant (CRM agent with web prospecting). **Integrations.** Meta Lead Ads (Graph API), WhatsApp Business Cloud API, Tally, cloud telephony (Exotel, Twilio, MyOperator), web form embed, Google Calendar.

What is not there: automated email sequences or a dialer, and no closed-loop event back to Meta (the service exists but nothing calls it). Booking-page requests create calendar events only, not CRM records. Form links and booking pages are blocked on phones by the desktop-only screen in the code; test on a phone before running mobile ad traffic to them.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create the Leads database | Fields from [templates](templates-and-playbooks.md) with Source, Owner, Status, Next step date | CRM Create Database dialog |
| 2 | Setup | Build the lead form | Classic or conversational; required email and phone; map fields to the database; UTM and click IDs are captured automatically | Form builder; field mapping |
| 3 | Setup | Connect channels | CRM Integrations Hub: Meta Lead Ads, WhatsApp, Tally, telephony | Integrations Hub tab |
| 4 | Setup | Write your ICP | One paragraph (industry, size, tech, geography, trigger) in a Motion page; use it as the assistant's brief | Motion page |
| 5 | Daily | Leads arrive | The gateway acknowledges, queues and processes each lead; email and phone are normalized; exact matches merge; likely matches go to the Dedupe Review Drawer | Touch ledger card; dedupe drawer |
| 6 | Daily | Prospect with AI | Ask the CRM agent: "Find 20 companies matching our ICP" (live web search through Exa); it adds records after approval | Assistant response with leads |
| 7 | Daily | Import lists | CSV or spreadsheet import with column mapping | CSV import dialog |
| 8 | Weekly | Read channel performance | Group the table by Source and by UTM campaign; count leads and Qualified status | Saved view grouped by Source |
| 9 | Reporting | Share the view with the team | Saved views and database roles control who sees what | Share dialog |

Live check needed: steps 3 and 5 (Meta app setup and webhook verification take real credentials) and step 6 (prompt wording and approval card).

## 4. Best practices

**Set up correctly on day one**
- One Leads database with a required Source field. If you also hold partners, creators or suppliers, use separate databases so fields do not clutter.
- Put UTM parameters on every ad and campaign link; the touch ledger stores `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid` and `fbclid`.
- Name sources with a fixed list (Web form, Meta ad, WhatsApp, Referral, Outbound, Event) in a select field, not free text.
- Assign an Owner automatically by habit: the person who responds first owns the lead until handed off.

**Recommended configuration**

| Item | Setting |
|---|---|
| Forms | Short: name, email, phone, one qualifying question. Add an NPS or rating question only on feedback forms |
| Dedupe | Let exact matches merge; review fuzzy matches daily |
| Roles | SDRs and founders: editor; marketing: editor on Leads only; others: viewer |
| AI prospecting | Give the assistant the ICP page; approve each batch before it writes records |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Loading everything into one table | Separate databases for leads, partners and suppliers |
| No owner | A rule that every new record gets an owner within an hour |
| Trusting AI prospect lists blindly | Spot-check ten per batch; keep the source link in the record |
| Pointing ad traffic at pages that fail on phones | Test the form link on a phone first |
| Treating the touch ledger as proof of causation | It records touches; judge channel value by won revenue per source |
| Buying contact data without a consent basis | See [UC07](uc07-lead-enrichment-and-research.md) on consent and the data protection rules |

**Roll out.** Start with one channel (usually the web form). Add Meta or WhatsApp in week 2. Add AI prospecting last, after the follow-up process works.

**Governance.** One owner of the database; a monthly cleanup of statuses and sources; a rule for how long a lead stays "New" before it is reassigned.

**Habits of high performers.** Respond inside the working hour; log the next step on every record; a weekly review of leads by source and stage; a monthly look at dead lead reasons.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Form to database; manual follow-up |
| Intermediate | Meta and WhatsApp intake, dedupe review, UTM reporting, a booking page |
| Advanced | ICP-driven prospecting runs approved weekly, a skill for first-touch drafts, per-source revenue review |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Leads by source | Table grouped by Source; touch ledger | Know the top three sources |
| Time to first response | Next-step date and first logged activity on the record | Within one working hour for inbound (suggested). Public studies show most firms are far slower (42 hours median in one vendor study) |
| Form conversion | Form funnel analytics: views, starts, submits | Track the trend; no universal benchmark |
| Duplicate rate | Dedupe review queue size | Falling |
| Lead to qualified rate by source | Saved views | Compare sources against each other |
| Time spent prospecting | Weekly survey | Salesforce reports about one day a week for reps; aim to cut it |

## 6. Variations by team size or industry

| | Solo or founder-led | 3 to 10 sellers | Larger |
|---|---|---|---|
| Channels | Form and booking page | Add Meta, WhatsApp, telephony logging | Needs sequences, routing and forecasting that KeilHQ lacks |

- **Agencies and services.** Referral and WhatsApp are common; treat referrals as a source with a referrer relation.
- **B2B SaaS and tech.** Add a signup or waitlist import; keep product usage data in your analytics tool.
- **India-based teams.** WhatsApp and telephony logging fit local practice; the DPDP Rules apply to personal data collected through forms (see UC07).
- **Regulated sectors.** Do not collect regulated personal data through a public form without confirming where it is stored.

- **Inbound lead integrations (draft goal).** Meta Lead Ads, WhatsApp, Tally, telephony, forms and web embeds are covered above. Routing a lead to an owner automatically was not found in the lead-ingestion code; assign by hand or by a saved view.
- **Outbound with campaigns and workflows, and cold outreach (draft goal).** The product has prospecting and enrichment but no sequencing, campaign sender or workflow builder (see README section 3). Source leads here and send through your own tool, or send one by one from the record.
- **Campaign analytics (draft goal).** Source and `utm` attribution are stored on the record and shown in the touch ledger. There is no campaign dashboard with opens, replies or conversion by campaign.
- **GTM pipeline (draft goal).** A GTM pipeline here means Lists with stages, a Source field and enrichment ([UC07](uc07-lead-enrichment-and-research.md)). Signal enrichment and custom formulas as field types are not built.
## 7. Getting started

**Prerequisites.** A Leads database; a forms owner; Meta Business and WhatsApp Business accounts if used; a written ICP; at least one person to respond.

**Playbooks.** [Leads fields and sources](templates-and-playbooks.md), [naming rules](templates-and-playbooks.md), [30-day pilot](templates-and-playbooks.md).

**Help docs.** [Lead capture and touch ledger](../../product/features/crm/lead-capture-and-touch-ledger.mdx) (the closed-loop Meta section describes behavior the code does not run), [CRM integrations](../../integrations-and-storage/crm-integrations.mdx), [Forms](../../product/features/forms/overview.mdx), [Forms to CRM](../../product/features/forms/crm-sync-and-analytics.mdx).

## 8. See how teams use this

- [In-house growth and GTM team](../case-studies/product-led-growth-gtm-team.md): inbound hand-raisers and partner records in separate databases.
- [Growth agency](../case-studies/growth-agency-consulting-automation.md): forms, WhatsApp and CRM intake for client leads.
- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): forms and a CRM database for a one-person funnel.
