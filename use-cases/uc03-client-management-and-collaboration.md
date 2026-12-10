# Use Case 3: Manage Clients and Collaborate With Them

## 1. Use case overview

**What it is.** Every client has one record (who they are, contract, owner, health) and one space (their work, documents, meetings and invoices). You share specific pages and tasks with the client by link, without giving them your workspace.

**Who owns it.** The account manager or agency lead owns the client record and space. Delivery staff work in the space. Finance links invoices. The founder watches account health.

**When you need it.** You serve five or more clients at once and each one's history is split across email, a spreadsheet, a task tool and a drive. This is typical for agencies, consultancies, B2B service firms and freelancers with several retainers.

## 2. The problem it solves

**In buyer language.**
- "What did we promise this client last month?"
- "The client emailed the request to one person and the task was never created."
- "Each client update takes an hour to assemble."
- "A new account manager takes weeks to learn a client."

**What it costs when unsolved.**
- Lost or duplicated requests, and renewals handled late because nobody tracks the date.
- Slow handoffs. In the agency case study, client requests were retyped three times between inbox, tracker and sheet; the modeled recovery is 27 to 48 hours a week for a team of about ten.
- Context lost when staff change. The same study models faster onboarding of new account managers.
- Public figures on customer-facing handoff time are scarce; set your baseline by sampling five clients (time to answer "what is the status and what did we agree?").

## 3. How it works in KeilHQ

**Modules.** CRM (Clients database, Lists), Spaces and tasks, Motion with share links and view analytics, Meetings, Mailbox, Scheduling, Finance, AI assistant. **Integrations.** Gmail or Zoho for mail, Google Calendar and Meet, Google Drive references.

What does not exist: a client login portal or guest role. Clients see what you share by link, or you add them as members (which uses a seat). Inbound email is not auto-linked to client records, and one-click email-to-task is not in the Mailbox; outbound email can be sent and AI-drafted from a CRM record.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create a Clients database | Fields from [templates](templates-and-playbooks.md): contract dates, monthly value, account manager, health, delivery space | CRM database switcher; field list |
| 2 | Setup | Create a space per client | "Connect Space" on the record can make an empty space or link an existing one (no template) | Record drawer, Connect Space dialog |
| 3 | Setup | Add the standard folder tree and the intake form | Brief, specs, meetings, decisions; an intake form that writes into the Clients database | Motion folder tree; form builder |
| 4 | Daily | Capture the client calls | Record in the browser; approve the proposed tasks; save the notes to Motion | Meeting detail and approval drawer |
| 5 | Daily | Draft client email from the record | The record's "draft email" uses the record's context; you edit and send | CRM record, email composer |
| 6 | Weekly | Send the client update | Ask the assistant (or the `write-weekly-client-update` skill) to draft from done tasks and decisions; share as a view-only page | Motion page with Share dialog |
| 7 | Weekly | Check whether the client read it | Page analytics: total views, unique visitors, timeline | Analytics drawer on the page |
| 8 | Monthly | Invoice | Link the Finance book to the space; create the invoice in Finance and enter the client's name, email and address (invoices do not read from the CRM record) ([UC13](uc13-deal-to-invoice-to-cash.md)) | Finance invoice form |
| 9 | Reporting | Review account health | A saved Clients view by Health and renewal date; the Renewals list ([UC04](uc04-client-onboarding-with-crm-lists.md)) | CRM table with filters |

Live check needed: steps 2, 5 and 7 should be run once on a real workspace before screenshots are taken.

## 4. Best practices

**Set up correctly on day one**
- One record and one space per client, with the same name. Put the space name in the record's `Delivery space` field.
- Decide what the client may see: a project brief and a weekly update page, plus selected tasks. Do not share a folder that holds internal notes.
- Pick an account owner for every record. A record with no owner is the main source of dropped requests.

**Recommended configuration**

| Item | Setting |
|---|---|
| Client share links | View only; set an expiry; revoke at engagement end |
| Internal notes | A separate internal folder never shared |
| Roles | Account managers: editor on the Clients database and manager of their client spaces; delivery staff: members |
| Client requests | One intake form per client or one shared form with a client dropdown; requests land as records, then become tasks |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Letting clients email requests to individuals | One intake path (form or a shared mailbox) and a rule that a request becomes a task within one working day |
| Sharing with "can edit" | Use comments or a meeting for changes; keep edit access for staff |
| Assuming email threads attach to the record | Log the key email as a note on the record, or forward the details into a task |
| Using one space for several clients | One space per client |
| No exit step | On offboarding, revoke links and export the client's data |

**Roll out.** Start with the two clients that cause the most coordination, run them in KeilHQ for four weeks, then move the rest in order of renewal date.

**Governance.** The account manager owns the record and the space; a lead reviews all records weekly for missing owners and stale health. Monthly: sweep public links.

**Habits of high performers.** A weekly client update on a fixed day; every call recorded and approved within a day; renewals tracked 120, 90 and 60 days out; one page per client that a new account manager can read in 20 minutes.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Clients database, a space per client, shared briefs |
| Intermediate | Intake form, recorded calls, weekly update page with view analytics, linked invoices |
| Advanced | Skills for updates and QBR decks, a Renewals list, an assistant that drafts from record context, quarterly health review |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Requests converted to tasks within one working day | Compare form submission time with task creation | 90% or higher (suggested) |
| Client updates sent on schedule | Count weekly update pages per client against weeks | 100% for retainers (suggested) |
| Update read rate | Page analytics: unique visitors per update | Rising; follow up where a page is unread after 24 hours |
| Time to answer "what is the status and what did we agree?" | Sample five clients before and after | Under 5 minutes (suggested) |
| Renewals handled at 90 days | Renewals list stage dates | All renewals reach "90 days" stage on time |
| Days from invoice sent to paid | Finance invoice dates | Falling; the agency case study models 3 to 9 days sooner |

There is no published external benchmark for client-handoff time. Use your own baseline.

## 6. Variations by team size or industry

| | Freelancer to 5 people | 5 to 30 | 30+ |
|---|---|---|---|
| Structure | Personal workspace; one database | Shared Clients database and a space per client | Several databases and regions; SSO and offboarding become issues |
| Sharing | Links | Links and a few client members | Prefer a portal product |

- **Agencies.** No timesheets; keep billable hours in your current time tool or a spreadsheet.
- **Consultancies and professional services.** Add a decisions folder per engagement; export evidence at close.
- **Regulated clients.** Keep client confidential data out of tasks and shared pages; confirm data handling terms with KeilHQ first.

- **Book meetings and send invites (draft goal).** Booking pages create a Google Calendar event with a Meet link and attendees, and an invite email goes out. Bookings do not create CRM records (README section 7). Create a meeting directly from the Calendar and add guests the same way.
## 7. Getting started

**Prerequisites.** A list of active clients with owners and renewal dates; Gmail or Zoho if you want to send from records; Google Calendar for kickoff booking.

**Playbooks.** [Clients database fields](templates-and-playbooks.md), [onboarding checklist](templates-and-playbooks.md), [weekly update skill](templates-and-playbooks.md).

**Help docs.** [Client collaboration](../../product/workflows/client-collaboration.mdx), [CRM overview](../../product/features/crm/overview.mdx), [Motion sharing](../../product/features/motion/organization-and-sharing.mdx), [CRM to invoice](../../product/workflows/crm-to-invoice.mdx).

## 8. See how teams use this

- [Growth, marketing and automation agency](../case-studies/growth-agency-consulting-automation.md): CRM, mailbox, forms, meetings and invoices around a client space.
- [Operating core](../case-studies/revops-founders-office-finance.md): deal-to-delivery handoff with RevOps and finance.
- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): one person managing several customers and products.
