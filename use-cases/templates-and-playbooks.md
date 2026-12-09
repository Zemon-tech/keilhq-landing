# Templates and Playbooks

Copy-paste material that the use-case pages refer to. KeilHQ has no template gallery today (creating a space from a CRM record makes an empty space), so these are written to be typed or pasted once and reused. Where a template depends on a feature, the use-case page names it.

CRM field types confirmed in the schema: text, number, select, multi-select, date, boolean, relation, email, phone, url, currency. (The docs mention more; build with these.)

## 1. Naming conventions

| Object | Pattern | Examples |
|---|---|---|
| Space (client work) | `Client - <Name>` | `Client - Acme Retail` |
| Space (internal) | `Team - <Name>` or `Program - <Name>` | `Team - Platform`, `Program - Kharif 2027` |
| Space (product) | `Product - <Area>` | `Product - Billing` |
| Motion folder (inside a space) | `00 Brief`, `10 Specs`, `20 Meetings`, `30 Decisions`, `90 Archive` | numbered so order stays fixed |
| Motion page title | `<Type>: <Subject> (<YYYY-MM>)` | `Spec: Invoice reminders (2027-02)`, `Decision: Move to usage pricing (2027-03)` |
| Meeting title | `<Team or client> - <Topic> - <YYYY-MM-DD>` | `Acme - Kickoff - 2027-02-03` |
| Task title | Verb first, outcome second | `Draft onboarding checklist for Acme` |
| CRM database | Plural noun | `Leads`, `Clients`, `Feature requests` |
| CRM list | `<Database> - <Process>` | `Clients - Onboarding`, `Clients - Renewals 2027` |
| Skill (Motion page in the skills folder) | `<verb>-<object>` in lowercase | `write-release-notes`, `prep-discovery-call` |
| Custom agent | `<Role> Agent` | `Overdue Agent`, `Pipeline Agent` |
| Agent API token | `<tool> on <person or machine>` | `Kiro on Dev-laptop-Priya` |
| PR title (when GitHub sync is on) | `<type>: <summary> (fixes #<issue>)` | `feat: retry failed webhooks (fixes #412)` |

## 2. Roles and permissions

KeilHQ has two layers of role. Set them on day one and review monthly.

| Layer | Roles | Rule of thumb |
|---|---|---|
| Organisation and space | owner, admin, member, manager | Two owners at most. Team leads are space managers. Everyone else is a member. Tasks that members create are filed as pending requests for a space admin or manager to approve (when the org setting is off, direct member creation is refused). Make people who create work daily space managers. |
| CRM database | viewer, editor, manager | Sales and CS: editor. Founders and RevOps: manager. Everyone else who only needs to look: viewer. Only managers add members and change settings; only managers delete fields. |
| Skills folder | owners, admins and managers of the space holding the skills folder can write; everyone in the org can read | Keep two or three skill editors. |
| Public share links (Motion) | view or edit, with optional expiry | Default to view only, set an expiry on anything client-facing, and revoke when the engagement ends. |
| Agent API tokens | one organisation, nine task routes, 90 days default, up to 10 active per person | One token per machine. Revoke on offboarding. |

External people (clients, advisers) do not have a guest role. They get a public link, or they join as a member, which uses a seat.

## 3. CRM field sets

Create each database from the CRM sidebar. Use the first field as the key field (the record's title everywhere).

**Leads** (people)

| Field | Type | Notes |
|---|---|---|
| Name | text (key) | |
| Email | email | Used for duplicate matching |
| Phone | phone | Stored in E.164 form for matching |
| Company | relation to Companies | |
| Source | select | Web form, Meta ad, WhatsApp, Referral, Outbound, Event |
| Owner | text or relation to team member | One accountable person |
| Status | select | New, Contacted, Qualified, Disqualified |
| Next step | text | Plain sentence |
| Next step date | date | Drives follow-up views |
| ICP fit | select | A, B, C |
| Disqualified reason | select | Budget, Timing, No need, Competitor, No reply |

**Companies / Accounts**

| Field | Type |
|---|---|
| Name | text (key) |
| Website | url |
| Industry | select |
| Size band | select |
| Country | select |
| Account owner | text |
| Notes | text |

**Deals** (pair with a Kanban list; default stages below)

| Field | Type |
|---|---|
| Deal name | text (key) |
| Account | relation to Companies |
| Primary contact | relation to Leads |
| Value | currency |
| Expected close | date |
| Probability | number |
| Lost reason | select |

**Clients** (after Closed Won)

| Field | Type |
|---|---|
| Client | text (key) |
| Account | relation to Companies |
| Contract start | date |
| Contract end or renewal | date |
| Monthly value | currency |
| Delivery space | text (name of the space, set by hand) |
| Account manager | text |
| Health | select (Green, Amber, Red) |

**Feature requests** (product feedback; see UC08)

| Field | Type |
|---|---|
| Request | text (key) |
| Problem to solve | text |
| Account | relation to Companies |
| Account value band | select |
| Source | select (Sales, CS, Support, Interview, Community) |
| Source link | url |
| Status | select (New, Merged, Planned, Shipped, Declined) |
| Merged into | relation to Feature requests |
| Linked task | url |

## 4. Pipeline and list stages

| List | Stages (in order) | Closed stages |
|---|---|---|
| Sales pipeline (the default KeilHQ creates) | Lead, Qualified, Demo Scheduled, Proposal Sent, Closed Won, Closed Lost | Closed Won and Closed Lost |
| Clients - Onboarding | Signed, Kickoff booked, Access collected, Setup in progress, First deliverable, Handed to delivery | Handed to delivery |
| Clients - Renewals | 120 days out, 90 days, 60 days, Proposal sent, Renewed, Churned | Renewed, Churned |
| Feature requests - Triage | New, Needs info, Merged, Planned, Shipped, Declined | Shipped, Declined |
| Candidates (informal only; not an ATS) | Applied, Screen, Interview, Offer, Joined, Passed | Joined, Passed |

List-level fields (separate from database fields) are useful for stage-specific data, for example `Kickoff date`, `Access received` and `Owner` on the onboarding list.

## 5. Client onboarding checklist (create as tasks in the client space)

Copy these into the new space and assign owners. Dependencies: tasks 3 and 4 block task 5.

1. Confirm scope and contract dates; record them in the Clients database.
2. Send the intake form and collect brand, access and contact details.
3. Book the kickoff call from the booking page; record it.
4. Approve the proposed tasks from the kickoff recording.
5. Write the project brief in Motion (goal, audience, success measure, constraints, owners).
6. Share the brief with the client by view-only link with an expiry.
7. Set up the first sprint or milestone dates on the calendar.
8. Create the first invoice and send it.
9. Move the onboarding list record to Handed to delivery.
10. Schedule the 30-day check-in.

## 6. Task conventions

| Item | Rule |
|---|---|
| Statuses in use | backlog, todo, in-progress, in-review, testing, done (completed is set by GitHub merges on the tracking branch) |
| Priority | Urgent only for things blocking others or due within 24 hours; keep under 10% of open tasks |
| Owner | One assignee per task; use subtasks for shared work |
| Dependencies | Use blocked-by for cross-team handoffs, not for ordering within one person's list |
| Due dates | Every task in the current two-week window has a due date; undated work stays in backlog |
| Definition of done | Linked PR merged, or approver stated in the description |

## 7. Skill template

A skill is a Motion page inside the organisation's skills folder. The first block is a frontmatter code block. Skills apply only when someone @-mentions them.

```
---
description: Writes release notes in our house style. Use when asked for a changelog or release post.
version: 1.0
author: <name>
---
```

Then write the instructions under the frontmatter:

```
# When to use
Use when the user asks for release notes, a changelog or a customer update about shipped work.

# Inputs to collect
- Release date and version
- Merged PRs or done tasks since the last release (ask the assistant to list them)

# Steps
1. List done tasks in the space since <date>.
2. Group them: New, Improved, Fixed.
3. Write each item in one plain sentence from the customer's point of view.
4. Skip internal refactors.

# Output format
Heading with version and date, three sections, no more than 8 bullets each.

# Do not
- Invent features not in the task list.
- Name customers.
```

Starter skills worth writing in week one:

| Skill | Purpose | Used in |
|---|---|---|
| `prep-discovery-call` | Pull the CRM record, last touches and open questions into a one-page brief | UC06, UC07 |
| `write-weekly-client-update` | Draft a client update from done and in-progress tasks and meeting decisions | UC03 |
| `write-release-notes` | As above | UC08 |
| `synthesize-interviews` | Turn transcripts into themes, quotes with timestamps, and open questions | UC08, UC10 |
| `triage-feature-request` | Check duplicates, restate the problem, suggest a stage | UC08 |
| `review-pr-checklist` | A team's PR review checklist as an agent playbook | UC09 |
| `write-sop` | Convert a recorded walkthrough into a numbered procedure | UC11 |

## 8. Custom agent starters

Agents are personal. Create each by describing it to the assistant, then approve the draft card. Tools that change data ask for approval each time.

| Agent | Describe it as | Tools to allow |
|---|---|---|
| Overdue Agent | "Every time I ask, list my overdue and due-this-week tasks across all spaces, grouped by space, with a suggested order." | Task search (read) |
| Pipeline Agent | "Show deals stuck in a stage longer than 10 days, with the last activity and a suggested next step for each." | CRM read and metrics |
| Meeting Follow-up Agent | "From my last recorded meeting, list decisions, open questions and action items, and flag items with no owner." | Meeting read, task search |
| Doc Finder | "Find the latest spec, decision or meeting about a topic and quote it with a source." | Search, Motion read |

## 9. Review cadence

| Rhythm | Who | What | Time |
|---|---|---|---|
| Daily | Each person | Ask the assistant "what should I focus on today?"; clear approvals | 5 min |
| Weekly | Team lead | Overdue and blocked tasks; CRM deals past their stage-time threshold; skills used; open proposals from meetings | 20 min |
| Weekly | Goalie (rotating) | Triage the Feature requests list | 30 min |
| Monthly | Space managers and admins | Review members and roles; revoke unused tokens and public links; archive finished spaces; prune skills | 30 min |
| Quarterly | Owner | Re-check seat count against the tools cancelled; revisit the maturity table on each use-case page | 1 hour |

## 10. 30-day pilot plan

| Week | Step | Success check |
|---|---|---|
| 0 | Pick one workflow, one team of 3-8 and a single owner. Record a baseline: hours a week on that workflow, tools touched, meeting-to-task lag | Baseline written down |
| 1 | Set up spaces, roles and the one database or board the workflow needs. Keep the old tool read-only | Everyone can log in and finds the right space |
| 2 | Run the workflow only in KeilHQ for the pilot team. Hold a 15-minute check-in | No new items created in the old tool |
| 3 | Fix what hurt: fields, stages, naming. Add one skill | Open questions list is shorter than at week 1 |
| 4 | Re-measure against the baseline. Decide: expand, adjust, or stop | Written go or no-go with numbers |

Stop criteria: more than a third of the team still uses the old tool for this workflow at week 3, or a gate item (SSO, phone access, data policy) blocks adoption.

## 11. Governance checklist

- [ ] Two owners named; one backup admin.
- [ ] Roles reviewed monthly; leavers removed the same day (no SCIM, so this is manual).
- [ ] Rule written for what must not enter KeilHQ (patient data, card data, secrets).
- [ ] Public links have expiries; a monthly sweep revokes stale ones.
- [ ] Agent tokens have owners and expiry; list reviewed monthly.
- [ ] Skills have an owner and a version; unused skills archived each quarter.
- [ ] Naming conventions pinned in a Motion page in each space.
- [ ] Data export run quarterly and stored outside KeilHQ.
