# Use Case 6: Manage Leads and the Sales Pipeline

## 1. Use case overview

**What it is.** Leads become deals on a Kanban pipeline with stages you define. Each record keeps its sources, notes, calls, emails sent from KeilHQ, meetings and follow-up tasks, so anyone picking up the account sees the history.

**Who owns it.** The head of sales, or the founder in a founder-led company. Sales reps work the records. RevOps or the founder's office maintains fields, views and stages. Finance sees closed deals.

**When you need it.** Leads sit in a spreadsheet or in someone's inbox; follow-ups slip; nobody can say what the pipeline is worth or which deals have stalled; and a rep leaving takes the history with them.

## 2. The problem it solves

**In buyer language.**
- "Which deals are stuck, and for how long?"
- "I don't know what the last conversation with this prospect was."
- "A follow-up fell through the cracks."
- "Our CRM is too heavy for five people, so nobody updates it."

**What it costs when unsolved.**
- Rep time on admin: Salesforce's State of Sales 2026 (vendor survey, 4,050 respondents) reports 40% of the week spent selling and 60% on other work, including data entry.
- Slow follow-up. Public lead-response audits find median response times measured in hours to days (see [UC05](uc05-lead-generation.md) for the studies and their caveats).
- Salesforce also reports 51% of sales leaders with AI say disconnected systems slow their AI work, and 74% of sales professionals are cleaning data (removing duplicates, fixing formats). KeilHQ's duplicate merge and review queue address part of that.
- The operating-core case study models 20 to 34 hours a week across a revenue operations group, finance and the founder's office, with CRM and delivery in one tool ([case study](../case-studies/revops-founders-office-finance.md)).

## 3. How it works in KeilHQ

**Modules.** CRM (databases, Lists, saved views, record drawer, touch ledger, dedupe review), Tasks, Meetings, Mailbox, AI assistant. **Integrations.** Gmail or Zoho for sending; WhatsApp and telephony logging; Google Calendar and Meet; Recall.ai bot for recording sales calls (optional; separate account).

What is not there: forecasting reports, lead scoring, email sequences, a dialer, and sync to other CRMs. Inbound email threads are not auto-linked to records; log them as notes. The assistant can draft a message from the record and a person sends it.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create Leads, Companies and Deals databases | Fields from [templates](templates-and-playbooks.md); relations between them | Database switcher; relation field |
| 2 | Setup | Create the pipeline list | Default stages: Lead, Qualified, Demo Scheduled, Proposal Sent, Closed Won, Closed Lost; edit to fit; set colors and the confetti option if you want it | List stage settings |
| 3 | Setup | Save views | "My follow-ups due", "Stalled over 10 days", "New this week", "Pipeline by stage with value sums" | Saved views bar; calculation row |
| 4 | Daily | Work the board | Drag cards; select several with Shift to bulk-move; time-in-stage badges flag lingering deals | Kanban list with badges |
| 5 | Daily | Log the touch | Add a note, a call, or send an email from the record; set Next step and date; create a linked follow-up task | Record drawer, Activity tab |
| 6 | Daily | Prepare for the call | Ask the assistant or run the `prep-discovery-call` skill: record history, last touches, open questions, suggested pitch | AI response in the record |
| 7 | Daily | Record the call | Meeting approval can update the contact or place the record in a pipeline stage from the proposals the recording creates | Approval drawer with CRM proposal |
| 8 | Weekly | Pipeline review | Group by stage; sum value per stage; open stalled deals; ask the assistant for metrics and aggregations | Calculation row; AI response |
| 9 | Reporting | Close and hand off | On Closed Won add to onboarding ([UC04](uc04-client-onboarding-with-crm-lists.md)); on Closed Lost set the reason | Closed stage; select field |

Live check needed: step 7 (CRM proposals from meetings, which exist in the code's executor) and step 8 (assistant metrics prompt).

## 4. Best practices

**Set up correctly on day one**
- Define each stage by an exit condition a buyer can confirm ("Demo held", "Proposal sent"), not a feeling.
- Make four fields required by habit: Owner, Next step, Next step date, Source. A weekly view of "no next step date" should be empty.
- Use a `Lost reason` select field and require it on Closed Lost.
- Keep one pipeline per sales motion (new business, renewals, partners); do not pour them into one board.

**Recommended configuration**

| Item | Setting |
|---|---|
| Stage time threshold | Agree a number of days per stage and act on the badge (for example 10 days in Proposal sent) |
| Database roles | Reps: editor; head of sales and RevOps: manager; finance and leadership: viewer |
| Views | Per rep, per stage, stalled, lost-by-reason |
| Pitch and drafts | Use the assistant's drafts as first drafts; a human sends |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Moving a card without logging a touch | Add the note and next step in the same moment |
| Too many stages | Five to seven |
| Mixing customers, prospects and partners in one table | Separate databases |
| Trusting AI-written pitch text unchecked | Read it; AI cannot know what was said off-record |
| Waiting for forecasting features | Sum the value per stage and weight by your own win rate in a sheet |
| Letting duplicates pile up | Review the dedupe queue weekly |

**Roll out.** One rep or the founder runs the pipeline for four weeks before the team joins. Import open deals only; leave history in the old CRM read-only.

**Governance.** The head of sales owns stages and fields; changes go through them. Monthly: review lost reasons and the stalled list; archive dead records.

**Habits of high performers.** Same-day follow-up; a call brief before every call; a pipeline review that starts from the stalled view; every Closed Won hands off in the same hour.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | One pipeline, saved views, notes and next steps |
| Intermediate | Touch ledger reporting by source, recorded calls with CRM updates, follow-up tasks, assistant call briefs |
| Advanced | Skills for call prep and proposals; a custom Pipeline Agent for stalled deals; a Renewals list; a weekly metrics review with a spreadsheet forecast |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Pipeline value by stage | Calculation row (sum) on the Kanban column | Track weekly; weight by your own history |
| Win rate | Count Closed Won over Won plus Lost in a saved view | Your baseline; there is no universal benchmark |
| Time in stage | Time-in-stage badge; export for averages | Falling for the slowest stage |
| Stalled deals | Saved view: days in stage over threshold | Every one has a dated next step |
| Follow-ups overdue | Saved view: next step date before today | Zero at end of day (suggested) |
| Rep time on admin | Survey | Salesforce reports 60% non-selling time; aim to reduce yours |
| Lead response time | First activity timestamp minus created time | Under one working hour for inbound (suggested) |

## 6. Variations by team size or industry

| | 1 to 3 sellers | 4 to 10 | 10+ |
|---|---|---|---|
| Approach | One pipeline, founder reviews daily | Per-rep views, weekly review | Lacks sequences, forecasting and CRM sync; likely not enough alone |

- **Agencies and services.** Short cycles; add a Proposal sent view with value sums.
- **B2B SaaS.** Link deals to demo meetings and trial notes; product usage stays in your analytics tool.
- **Wealth, advisory, long cycles.** The docs' example separates private clients and institutional deals into different databases; follow that.
- **Regulated data.** Avoid sensitive fields; mask where possible.

- **Prospect data in several databases (draft goal).** CRM supports many databases with custom fields; use one per object type (Leads, Clients, Partners). Lists track deals through stages.
- **Log conversations and key facts (draft goal).** The touch ledger and the record Activity tab hold logged calls, WhatsApp and email sent from the record. Inbound email is logged by hand.
- **Send email from CRM (draft goal).** The record has an email modal with AI drafting; the send runs through Gmail or Zoho.
- **Support tickets linked to tasks (draft goal).** See [UC20](uc20-support-ticket-to-resolution.md).
- **CRM cleanup and data hygiene (draft goal).** Dedupe review and the AI property consolidation and deduplication dialogs exist for fields. Scheduled hygiene jobs were not found.
- **Brief before a meeting or call (draft goal).** Ask the assistant for a record brief; see [UC07](uc07-lead-enrichment-and-research.md).
## 7. Getting started

**Prerequisites.** Open deals in a CSV; a named pipeline owner; the stage definitions agreed on one page; Gmail or Zoho connected if you want to send from records.

**Playbooks.** [Leads, Companies, Deals fields; sales stages](templates-and-playbooks.md); [review cadence](templates-and-playbooks.md); skill `prep-discovery-call` ([template](templates-and-playbooks.md)); custom Pipeline Agent ([starters](templates-and-playbooks.md)).

**Help docs.** [CRM overview](../../product/features/crm/overview.mdx), [Kanban pipelines and deals](../../product/features/crm/kanban-pipelines-and-deals.mdx), [Databases and custom fields](../../product/features/crm/databases-and-custom-fields.mdx), [Views, lists and pipelines (API)](../../core-features/crm/views-lists-and-pipelines.mdx). The "post-sale conversion" section of the pipeline page overstates what Connect Space does.

## 8. See how teams use this

- [Operating core](../case-studies/revops-founders-office-finance.md): RevOps and finance in the same system as delivery.
- [In-house growth and GTM team](../case-studies/product-led-growth-gtm-team.md): sales-assist on hand-raisers, partners in separate databases.
- [Growth agency](../case-studies/growth-agency-consulting-automation.md): CRM, mailbox and meetings for an agency's own new business.
