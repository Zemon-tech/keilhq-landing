# Use Case 4: Onboard Clients With CRM Lists

## 1. Use case overview

**What it is.** A CRM List is a stage board over records in a database. For onboarding, you keep a list called "Clients - Onboarding" with stages from Signed to Handed to delivery, put each new client on it, and use list fields, tasks, a booking page and an intake form to move them through. The same method works for renewals, partner onboarding and candidate pipelines.

**Who owns it.** An account manager, customer success manager or operations lead owns the list. Delivery leads, finance and the founder take part. Teammates get access through CRM database roles.

**When you need it.** After a deal closes, the first deliverable takes longer than it should, access and brand assets arrive piecemeal, and nobody can say which clients are stuck.

## 2. The problem it solves

**In buyer language.**
- "We closed the deal and then lost two weeks."
- "Every client onboarding is a different set of emails."
- "I don't know which new clients are waiting on us and which are waiting on them."

**What it costs when unsolved.**
- Slower time to first value, which raises early churn risk and pushes back the first invoice.
- Rework when access, scope and contacts are collected piecemeal.
- Dependence on one person's memory of the process.

There is no reliable public benchmark for onboarding time across industries, so measure your own: days from signature to kickoff and to the first deliverable. The agency case study models payment arriving 3 to 9 days sooner when invoicing starts on time ([agency](../case-studies/growth-agency-consulting-automation.md)).

## 3. How it works in KeilHQ

**Modules.** CRM (databases, Lists, list fields, record Tasks tab, sharing), Forms, Scheduling and booking pages, Spaces and tasks, Motion, Finance, AI assistant. **Integrations.** Google Calendar and Meet.

What does not happen automatically: moving a deal to Closed Won does not add the client to the onboarding list, create a space or create tasks. Those are two clicks and a checklist. "Connect Space" makes an empty space by name, or links an existing one.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create the list | In the Clients database, create a list; add stages from [templates](templates-and-playbooks.md); mark the final stage closed | List creation dialog; stage editor |
| 2 | Setup | Add list fields | Fields that apply only to onboarding: kickoff date, access received, owner | List fields panel |
| 3 | Setup | Give teammates access | Set CRM database roles: viewer, editor, manager. Sellers and CS get editor; leadership viewer | Database settings, Members tab |
| 4 | Setup | Prepare the intake form and kickoff booking page | The form collects brand, contacts and access; the booking page uses a slug such as `client-kickoff` | Form builder; booking page settings |
| 5 | Daily | At Closed Won, add the record to the list | Add the record to "Clients - Onboarding"; the stage is Signed | Record drawer, list membership |
| 6 | Daily | Create the client space and the checklist | Connect Space; create the checklist tasks (by hand, or ask the assistant with the skill `onboard-new-client`) | Space with the checklist tasks |
| 7 | Daily | Send the intake form and booking link | The client fills the form and books a slot; the booking creates a calendar event (no CRM record, so tick the stage by hand) | Public form and booking page |
| 8 | Daily | Run the kickoff | Record it; approve the proposed tasks; write the brief in Motion | Meeting approval drawer |
| 9 | Weekly | Review the list | Kanban of stages with time-in-stage badges; bulk-move cards; open a card to see linked tasks | Kanban list view |
| 10 | Reporting | Close out | When delivery has started, move the card to Handed to delivery and send the first invoice | Finance invoice from the record |

Live check needed: steps 5, 6 and 7 (list membership, the space dialog, the booking-to-calendar flow) before capturing screenshots. The phone view of forms and booking pages is blocked by the desktop-only screen in the code; test on a phone before promising a mobile-friendly intake.

## 4. Best practices

**Set up correctly on day one**
- Use one list per process, not one list for everything: Onboarding, Renewals and Feature triage are separate lists over the same databases.
- Name stages as states a client can be in, not tasks you do: "Access collected", not "Collect access".
- Mark the final stage closed so it is excluded from "stuck" counts.
- Write the checklist once as tasks, with dependencies (kickoff and access block the first sprint), then reuse by copying.

**Recommended configuration**

| Item | Setting |
|---|---|
| List stages | Signed, Kickoff booked, Access collected, Setup in progress, First deliverable, Handed to delivery |
| List fields | Kickoff date, Access received (boolean), Onboarding owner |
| Database roles | CS and sales: editor; founder, RevOps: manager; others: viewer |
| Time-in-stage | Set an alert threshold you will act on (for example 5 days in Access collected) |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Expecting Closed Won to start onboarding | Add a rule: moving to Closed Won means adding to the list within the hour |
| Too many stages | Six at most |
| Putting checklists in people's heads | Create the tasks in the client space |
| Intake form asks for everything | Ask only what the first sprint needs; collect the rest later |
| Same record in many lists with no owner | One owner field on the database; lists add context |

**Roll out.** Run the next three new clients through the list while old clients stay as they are. Refine stages after the third. Then add Renewals.

**Governance.** The owner of the list is named. Weekly review of anything past the time-in-stage threshold. Quarterly: re-read the stages against what actually happened.

**Habits of high performers.** Kickoff booked within two working days of signature; the intake form sent the same day; the first invoice sent when the first deliverable is delivered, not weeks later; a 30-day check-in as a recurring task.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | One list, six stages, a hand-copied checklist |
| Intermediate | Intake form, booking page, recorded kickoff, time-in-stage review |
| Advanced | An `onboard-new-client` skill that proposes the checklist from the contract; a Renewals list with 120, 90 and 60 day stages; onboarding satisfaction asked through a form rating question |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Days from signature to kickoff | List stage dates; time-in-stage badges | Your baseline minus a third in 90 days (suggested) |
| Days from signature to first deliverable | Task dates in the client space | Falling; no external benchmark |
| Clients stuck beyond threshold | Kanban time-in-stage highlights | Zero without a note |
| Intake completion | Form funnel analytics (views, starts, completions) | 90% completed within 3 days (suggested) |
| Onboarding satisfaction | A rating or NPS question in a closing form | Track the trend |
| Invoice sent on time | Finance invoice date against first deliverable | 100% (suggested) |

## 6. Variations by team size or industry

| | Under 10 | 10 to 50 | 50+ |
|---|---|---|---|
| Who runs it | The founder | One CS or ops owner | Several owners; add regions and permissions; offboarding without SCIM is manual |
| Lists | One | Onboarding and renewals | Add health scoring elsewhere; KeilHQ has no health score |

- **Agencies and consultancies.** The checklist includes contract, brand assets, access, kickoff, brief and first invoice.
- **SaaS and B2B tech.** Add technical setup tasks and a data-security questionnaire step.
- **Regulated clients.** Collect confidential or regulated data outside KeilHQ and store only a reference.

## 7. Getting started

**Prerequisites.** A Clients database, at least two people with editor access, and a written onboarding process even if rough.

**Playbooks.** [Onboarding checklist, fields and stages](templates-and-playbooks.md), [roles](templates-and-playbooks.md), [skill template](templates-and-playbooks.md).

**Help docs.** [CRM lists and pipelines](../../product/features/crm/kanban-pipelines-and-deals.mdx), [CRM members and permissions](../../core-features/crm/members-and-permissions.mdx), [Forms](../../product/features/forms/overview.mdx), [Booking pages and intake](../../product/features/scheduling/booking-pages-and-intake.mdx).

Note: the pipeline page says "Connect Space" provisions a template with onboarding tasks; the code creates an empty space.

## 8. See how teams use this

- [Growth agency](../case-studies/growth-agency-consulting-automation.md): intake, kickoff booking and handoff into delivery.
- [Operating core](../case-studies/revops-founders-office-finance.md): handoff between sales, delivery and finance.
- [In-house growth and GTM team](../case-studies/product-led-growth-gtm-team.md): about 200 partner and creator records in separate CRM databases, the same list-and-stage pattern applied to partner onboarding.
