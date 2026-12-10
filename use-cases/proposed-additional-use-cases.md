# Proposed additional use cases

Status: proposals only. Nothing here is merged into uc01 to uc21 or the README. Pick the ones you want and say where they should go (new page, or a variation in an existing page).

## How this was built

- Read uc01 to uc21, the README and `_update-report.md` first, then dropped any idea that an existing page already covers.
- Searched the web (Exa) for what Linear, Jira Service Management, Asana, HubSpot, Attio, Notion, ClickUp, Slack, Front, Zapier, Ramp, Zoho Books and Xero document as use cases. Source URLs are under each proposal.
- Checked fit with targeted `rg` searches over `backend/src` (including `000_consolidated_schema.sql`), `frontend/src`, `keil-mcp/`, `mcp-server/` and `extension/`. Nothing was run. "Not found" means the search did not find it, not that it cannot exist.
- Fit scale: **Strong** (the modules do the job today), **Partial** (a workable setup exists but a named piece is missing), **Gap** (the core object is missing; the use case would be a roadmap item or a workaround).
- Vendor pages are marketing material. They show what the use case is, not how well any tool does it.

## Summary

| # | Proposed use case | Persona | Fit |
|---|---|---|---|
| P1 | Internal request intake and triage | Ops lead, engineering manager, IT/admin | Partial |
| P2 | Account health scoring and renewal risk | Customer success manager, account manager | Partial |
| P3 | Track billable time and invoice from it | Agency lead, consultant, freelancer | Gap |
| P4 | Client portal with a read-only project view | Account manager, agency lead | Partial |
| P5 | Investor and stakeholder update pack | Founder, chief of staff | Strong |
| P6 | Incident response and postmortem | Engineering manager, on-call engineer, ops | Partial |
| P7 | Goals and OKRs linked to work | Founder, department head, chief of staff | Gap |
| P8 | Vendor bills and approval before payment | Finance lead, founder | Gap |
| P9 | Hiring pipeline and new-hire onboarding | Founder, people ops, hiring manager | Partial |
| P10 | Creative review and client sign-off on files | Agency creative lead, marketing manager | Partial |

Ideas considered and dropped as duplicates: customer feedback to roadmap (UC08), support SLA and queues (UC20, already marked not built), async standups and digests (UC02), retainer invoicing (UC13), human approval of agent actions (UC09, UC21), custom agents and skills (UC11), cold outreach sequencing (UC05).

---

## P1. Internal request intake and triage

**Target persona.** Operations lead, engineering manager, IT or admin person who receives requests from the rest of the company.

**Problem.** Bug reports from sales, access requests, "can you pull this data" and similar asks arrive through chat, email and hallway conversations. Nobody sees the full queue, and requesters do not know the status. Linear's Asks docs describe exactly this: requests from Slack, email and web forms become issues in a triage queue, with a synced reply thread. Linear Triage also lets a team accept, decline, mark as duplicate or snooze each item.

**How KeilHQ would address it.**
- One shared form (Motion Forms) as the front door, with required fields for the details the team always has to chase.
- A Track view filtered to "needs triage" as the queue; chat channel for the discussion.
- An agent skill that reads new requests, flags missing details and suggests an owner and priority (UC11 pattern).
- Requesters get status by looking at the task or by notification.

**Fit: Partial.**
- Confirmed in code: forms with public submit (`form-public.routes.ts`, `form-response.service.ts`), tasks with priority and assignees, task notifications, chat channels.
- Not found: a form-to-task mapping. The public submit pipeline in `form-response.service.ts` projects responses into CRM records through `LeadIngestionService`. A search for task creation in that file found nothing. So today the request lands as a CRM record or a form response, and someone creates the task by hand or with the assistant.
- Not found: a triage status or accept/decline/duplicate actions, and a synced reply thread to the requester.
- Overlap to be aware of: UC03 describes a client intake form that writes records that later become tasks. P1 is the internal version and adds the triage queue.

**Sources.**
- https://linear.app/docs/linear-asks.md
- https://linear.app/docs/triage
- https://linear.app/learn/managing-unplanned-work
- https://clickup.com/blog/set-up-clickup-for-agency-operations/ (intake forms mapped to custom fields)

---

## P2. Account health scoring and renewal risk

**Target persona.** Customer success manager, account manager, founder who owns renewals.

**Problem.** Churn warnings sit in separate places: unanswered emails, slow support, no recent meeting, an unhappy remark in a call. Without a combined signal, the CSM reviews accounts by memory. HubSpot's customer success workspace documents a health score built from support tickets, meetings, NPS and CSM sentiment, with a status label (for example Satisfied, Neutral, Unhappy), alerts on status change, and a renewal date field that triggers a task before renewal.

**How KeilHQ would address it.**
- CRM database of accounts with a renewal date field, a manual health status field, and an owner.
- Touch ledger and logged activities show last contact; meeting summaries attach to the record.
- A weekly agent run lists accounts with no touch in 30 days or a renewal in the next 60 days and drafts the outreach.
- UC04 already uses a health field and renewal dates by hand; P2 adds the computed score and the alert.

**Fit: Partial.**
- Confirmed in schema: `crm_records`, `crm_fields`, `crm_activities`, `crm_touch_ledger`, `meeting_recordings`, `notification_outbox`.
- Not found: a score builder, computed fields or formula fields (the earlier update report also flags formula fields as not built), or a status-change alert. Not found: a scheduler for agents (UC11 notes the same), so the weekly run would be started by a person.
- Honest scope: this works as a manual health field plus filtered Lists today. The "automatic score" part is a gap.

**Sources.**
- https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace
- https://knowledge.hubspot.com/customer-success/retain-customers-and-manage-relationships
- https://knowledge.hubspot.com/customer-success/use-the-customer-success-workspace

---

## P3. Track billable time and invoice from it

**Target persona.** Agency lead, consultant, freelancer, small services firm.

**Problem.** Time lives in a separate timer or a spreadsheet. At month end someone rebuilds hours per client, and unlogged billable time is lost revenue. ClickUp documents timers on tasks, a billable flag, weekly timesheet submission, manager approval, locking approved time, and invoice-ready exports. Asana sells a Timesheets and Budgets add-on for estimated versus actual hours, rate cards and budget burn. Notion's template market has time-to-invoice templates for freelancers (Clients, Projects, Tasks, Time Entries, Invoices).

**How KeilHQ would address it.**
- Tasks and projects already organise work per client; invoices already support line items and payments (UC13).
- The missing link is a time entry on a task, rolled up per client per period into invoice line items.

**Fit: Gap.**
- Not found: any time entry, timer or timesheet table in the schema or code. The existing pages say the same (UC01, UC03 and UC13 tell agencies to keep time elsewhere). Estimates are also not stored (UC02).
- Confirmed: `invoices`, `invoice_line_items`, `invoice_payments`, `invoice_contacts`, and a retainer pattern in UC13.
- Workaround today: one task per deliverable and a manual line item per invoice.

**Sources.**
- https://clickup.com/features/project-time-tracking
- https://clickup.com/p/time-tracking-software/billable-hours
- https://asana.com/product/client-management
- https://www.notion.com/templates/time-tracking-invoicing

---

## P4. Client portal with a read-only project view

**Target persona.** Account manager, agency lead, consultant.

**Problem.** Clients want to see status, deliverables and invoices without asking, and without a paid seat or access to internal work. Asana documents a branded client portal (briefs, files, feedback, approvals, with internal work kept private); ClickUp uses guest access with limited visibility; Attio's third-party PublicViews app publishes a filtered list as a link with password, email allowlist and expiry; HubSpot offers a login-based support portal that shows a customer's own tickets.

**How KeilHQ would address it.**
- Share a Motion page or folder by public link for the project brief, status notes and files.
- UC03 already describes this: clients see what you share by link, or you add them as members, which uses a seat.
- A fuller version would be a client-scoped view of tasks, invoices and meeting recaps behind a login.

**Fit: Partial.**
- Confirmed in schema: `motion_page_shares`, `motion_folder_shares`, `motion_file_shares`, `meeting_recording_shares`, `form_shares` with `public_link` share tokens.
- Not found: a guest or client role (the `member_role` enum is owner, admin, member, manager), a client login, or a task or invoice view for outsiders. UC03 states this as a known gap.
- Not found in my search: password protection, expiry or email allowlists on share links. Confirm before promising them.

**Sources.**
- https://asana.com/product/client-management
- https://asana.com/agencies/creative
- https://attio.com/apps/public-views
- https://knowledge.hubspot.com/inbox/set-up-a-support-portal

---

## P5. Investor and stakeholder update pack

**Target persona.** Founder, chief of staff, finance lead.

**Problem.** Monthly updates to investors, a board or a parent company mean pulling revenue from the books, pipeline from the CRM, shipped work from the tracker and hiring or risk notes from docs, then writing it up. Attio's PublicViews page names investors as a typical outside viewer of a published view; Notion's OKR guidance keeps objectives visible in recurring meetings through synced views.

**How KeilHQ would address it.**
- Ask the assistant to draft the update from finance reports (P&L, runway, UC17), the CRM pipeline (UC06), completed tasks and milestones (UC01, UC16) and recent meeting decisions (UC10), using the shared context (UC12).
- Save it as a Motion page, edit it, and share it by public link or by email.
- A saved skill keeps the same structure every month (UC11).

**Fit: Strong.**
- Confirmed: finance reports and runway (`finance.service.ts`, `finance_budgets`, UC17), CRM data, task and activity data, Motion pages with public-link sharing (`motion_page_shares`), assistant and skills. A peer agent catalog entry for founder operations also exists (`10-founder-os.ts`), though peer agents are advisory prompts, not tools.
- Limits: someone reviews the numbers before sending. A recurring unattended run is not available (no scheduler found). Link access controls are the same open question as P4.

**Sources.**
- https://attio.com/apps/public-views
- https://www.notion.com/blog/mastering-the-art-of-okrs
- https://www.notion.com/blog/puzzle

---

## P6. Incident response and postmortem

**Target persona.** Engineering manager, on-call engineer, ops lead at a small SaaS team.

**Problem.** During an outage the team needs one place for severity, owner, timeline, communication and follow-up, then a written review with tracked actions. Atlassian documents the lifecycle: severity levels, paging the on-call manager, a timeline, a blameless postmortem, and each action raised as a tracked issue in the owning team's backlog, with approvers. The postmortem is usually required for the top two severities.

**How KeilHQ would address it.**
- A dedicated chat channel per incident; a task with priority and assignees as the incident record; GitHub PRs and issues linked to it (UC01, UC08).
- Meeting recording and transcript from the incident call (UC10) become the timeline source.
- A Motion postmortem template fills from the transcript with an agent; actions become tasks with owners and due dates.
- The IDE agent activity feed (UC09) shows what the coding agents changed during the fix.

**Fit: Partial.**
- Confirmed: tasks, chat channels, meeting recording and action proposals (`meeting_action_proposals`), GitHub event polling (push, pull request, issues and issue comment events in `github-polling.service.ts`), Motion pages, keil-mcp for agent activity.
- Not found: severity field, on-call schedule or paging, status page, uptime or alert intake (no PagerDuty or Statuspage integration found), and any incident object. UC09 states DORA and incident data stay outside KeilHQ.
- Fit is for small teams that already page through another tool and want the review and follow-up in KeilHQ.

**Sources.**
- https://www.atlassian.com/incident-management/postmortem
- https://www.atlassian.com/incident-management/itsm/major-incident-management
- https://www.atlassian.com/incident-management/handbook/postmortems

---

## P7. Goals and OKRs linked to work

**Target persona.** Founder, department head, chief of staff.

**Problem.** Quarterly goals live in a slide or a doc, and nobody can see whether the projects underneath move them. Asana Goals link objectives and key results to projects and tasks and update progress from completed work; its docs note that numeric targets such as revenue must be updated by hand. ClickUp Goals add task and numeric targets. Notion's team connects an OKR database to Projects with relations and shows the OKR view in 1:1s.

**How KeilHQ would address it.**
- A Motion page per quarter holds objectives and key results.
- Projects and tasks carry the objective name in a label or in the description; milestones (UC16) mark checkpoints.
- A weekly assistant run reads task completion per label and writes a status line on the OKR page.

**Fit: Gap.**
- Not found: a goal, objective or key-result table or UI. A schema table list shows none, and no existing page covers OKRs.
- Confirmed pieces for the workaround: tasks, labels, Motion pages, assistant reading tasks and docs. Progress would be a read-and-summarize step, not a live percentage.
- UC16 notes that milestones as an object are also not built, so P7 depends on the same missing structure.

**Sources.**
- https://asana.com/features/goals-reporting/goals
- https://clickup.com/features/goals
- https://www.notion.com/blog/mastering-the-art-of-okrs

---

## P8. Vendor bills and approval before payment

**Target persona.** Finance lead, founder who approves spend, operations manager.

**Problem.** Vendor invoices arrive by email, are typed into the books, and get paid without a clear approver. Ramp Bill Pay documents invoice capture, matching to purchase orders and routing each bill to the right approver. Zoho Books and Zoho BillPay describe vendor onboarding with approvals, purchase orders, 2-way and 3-way matching and a vendor portal. Xero turns uploaded or forwarded bills into drafts, applies supplier rules, flags possible duplicates, and restricts who can create, approve and pay bills.

**How KeilHQ would address it.**
- Vendors, accounts, receipts, recurring transactions and bank statement import exist (UC17). The mailbox receives vendor emails with attachments (UC18).
- An agent could read an emailed invoice, create a draft expense against the vendor, and ask a named person to approve it by task.

**Fit: Gap.**
- Confirmed in schema: `transactions` (with recurring fields), `bank_accounts`, `bank_transactions`, `books`, `book_members` with viewer/editor/manager roles, `email_attachments`.
- Not found: a bill object, purchase orders, an approval step on a transaction, duplicate detection, or payment execution. The earlier update report also says automatic reconciliation and receipt auto-create are not confirmed. Task approval exists (`approved_by` on tasks) but is for tasks, not finance.
- README already lists full accounting as "not today". P8 stops short of payments: approval and recording only.

**Sources.**
- https://ramp.com/accounts-payable
- https://www.zoho.com/us/books/accounting-software-features/billpay/
- https://www.zoho.com/billpay/
- https://www.xero.com/us/accounting-software/pay-bills/

---

## P9. Hiring pipeline and new-hire onboarding

**Target persona.** Founder, people-ops generalist, hiring manager at a team of 5 to 50.

**Problem.** Candidates are tracked in a sheet and interview feedback sits in email. New hires get a different welcome every time. Notion documents an applicant board and an onboarding board built on one database, with interview rubric templates, checklists per team and a 30-day check-in reminder. ClickUp and Asana offer recruiting pipeline and onboarding templates with task statuses, custom fields for resume links and feedback, and automatic task assignment for IT setup and paperwork.

**How KeilHQ would address it.**
- A CRM List as the candidate pipeline (README already says a custom list can track candidates informally), with stages, the resume link, source and a note per interview.
- Meeting recordings and summaries for interviews (UC10); a Motion rubric template.
- An onboarding checklist as a task template per role, with owners for IT, HR and the manager; a 30-day check-in task.

**Fit: Partial.**
- Confirmed: CRM lists with stages (`crm_lists`, `crm_list_stages`), Motion templates, tasks with assignees and due dates, `personal_checklists`, booking pages for interview scheduling (`booking_types`).
- Not found: a task template or checklist-on-create feature for onboarding (not confirmed), resume parsing, structured interview scorecards, offer letters, any HRIS or payroll. README rates HR and recruiting "Not today", and that stays true. P9 is the lightweight, informal version only.
- A caution on privacy: candidate data is personal data. The README notes no signed processing agreement or sub-processor list is published.

**Sources.**
- https://www.notion.com/help/guides/grow-with-quality-using-these-systems-to-track-applicants-and-onboard-new-hires
- https://clickup.com/blog/recruitment-pipeline-templates/
- https://asana.com/templates/team/hr

---

## P10. Creative review and client sign-off on files

**Target persona.** Agency creative lead, marketing manager, content team.

**Problem.** Feedback arrives as annotated PDFs, email replies and chat messages. Nobody knows which version is final or who approved it. Asana Proofing collects comments directly on images and PDFs and records approvals that trigger the next step. ClickUp keeps one task per asset with threaded comments, assigns comments as action items, makes an approval field required before an asset moves to production, and lets clients comment as guests.

**How KeilHQ would address it.**
- One task per asset, with the file stored in Motion Files and linked in the task.
- Comments on the task and on the Motion page; task approval request before status moves to "ready" (UC01 describes approvals).
- Client sees the page or file by share link (P4).

**Fit: Partial.**
- Confirmed: Motion files and file shares (`motion_file_shares`), `motion_comments`, task approval fields (`approved_by`, `approved_at`, a `task_approval_requested` notification type), file preview page.
- Not found: markup directly on images, video or PDFs, versioned assets with side-by-side compare, or a guest role so clients can comment without a seat.
- Page versions exist (`motion_page_versions`) but those are for documents, not uploaded files.

**Sources.**
- https://asana.com/agencies/creative
- https://clickup.com/blog/set-up-clickup-for-agency-operations/
- https://clickup.com/general-resources/5-setups-marketing-stack

---

## Notes for the decision

- Two proposals share the same missing pieces. P4 and P10 both need a guest or client role. P3 and P8 both extend the finance module. P2 and P7 both lean on computed fields and scheduled runs.
- Cheapest to write up as real pages today: P5 (Strong), then P1, P6 and P9 as variations with stated limits.
- P3, P7 and P8 should be written as roadmap items if you want them listed, since the core object does not exist.
- Unverified in this pass: whether share links have passwords or expiry (P4, P5), whether task templates or checklists-on-create exist (P9), and whether the `automation_outbox` table has a consumer. A search found the code that writes to it but no reader.
