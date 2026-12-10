# Use Case 20: Support Ticket to Resolution
## 1. Use case overview
**What it is.** A customer problem arrives, becomes a ticket, links to the CRM record of the customer and to an engineering task or bug, gets fixed, and the customer is told. This is a goal from the user's drafts ("support ticket to resolved, full pipeline", "manage support tickets and connect with task", "bug and issue tracking"). KeilHQ has no help desk today, so this page describes the closest working setup and the gap.
**Who owns it.** A support lead or account manager owns tickets. An engineering manager owns bugs.
**When you need it.** Customer problems arrive by email, chat and forms, and nobody can see which are still open or which bug each one belongs to.
## 2. The problem it solves
**In buyer language.**
- "A customer wrote in twice and nobody replied."
- "Support and engineering use different tools."
- "I cannot see which customers a bug affects."
**What it costs when unsolved.**
- Lost context between support and engineering; duplicate bug reports.
- Late replies on enterprise accounts.
## 3. How it works in KeilHQ
**Modules.** CRM (a Tickets database and a list), Forms (support form), Tasks (bug tasks), GitHub sync (issues and PRs), Mailbox, Meetings, AI assistant. **Integrations.** GitHub (issues and PR status sync to tasks).
Constraints to state up front:
- **No help desk.** No queues, SLAs, shared inbox, canned macros or customer portal (README sections 2 and 3). The draft goal "support ticket to resolved, full pipeline" is not built as a product feature.
- **The `support` code in the repo is KeilHQ's own support service** for its customers; it is not a tool your team uses for your customers' tickets.
- **Closest setup.** A CRM database named Tickets with fields from [templates](templates-and-playbooks.md), a pipeline list (New, Triaged, In progress, Waiting on customer, Resolved), a form on your site that writes to that database, and a task per bug linked from the record. Tasks tie to GitHub issues and PRs ([UC08](uc08-product-development-tracking.md)).
- **Bug and issue tracking.** Tasks with priority, assignee, dependencies and GitHub sync serve as the bug board. No severity model, SLAs or duplicate detection beyond the CRM dedupe review.
- **Customer reply.** Send from the CRM record with the Email modal; inbound replies are not linked back to the record (README section 7).
| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create the Tickets database | Fields: customer, severity, status, linked task | CRM database |
| 2 | Setup | Add a support form | Writes to Tickets | Form builder |
| 3 | Setup | Connect GitHub | Bugs map to issues | GitHub connect |
| 4 | Daily | Triage new tickets | Move the record through the list | Kanban list |
| 5 | Daily | Create a bug task | Link the record and task | Record Tasks tab |
| 6 | Daily | Close the loop | Email the customer from the record; mark Resolved | Email modal |
| 7 | Weekly | Review open tickets | Saved view, oldest first | Saved view |
Live check needed: steps 2 and 5.
## 4. Best practices
- One ticket per problem; link duplicates instead of merging by hand.
- Use severity names that engineering also uses.
- Review "Waiting on customer" weekly.
| Mistake | Fix |
|---|---|
| Expecting SLA timers | Use due dates on tasks |
| Support in the inbox only | Log every ticket in the database |
**Roll out.** Pilot with one product line for four weeks. If you need queues and SLAs, use Freshdesk, Zendesk or Intercom next to KeilHQ.
**Governance.** The support lead owns statuses; engineering owns bug tasks.
**Maturity path**
| Level | Looks like |
|---|---|
| Basic | Form to database, one list |
| Intermediate | Linked bug tasks and GitHub issues |
| Advanced | Weekly review and release-note task for fixed bugs |
## 5. Metrics to track
| Metric | How to measure | What "good" looks like |
|---|---|---|
| Time to first reply | Created vs first email logged | Track; set your own target |
| Open tickets older than 7 days | Saved view | Falling |
| Tickets per release | Count by linked task | Falling |
## 6. Variations by team size or industry
- **Small teams.** The setup above is enough.
- **Support at volume.** Not today; use a help desk.
## 7. Getting started
**Prerequisites.** A form, a database, GitHub connected, a named owner.
**Playbooks.** [CRM field sets](templates-and-playbooks.md), [task conventions](templates-and-playbooks.md).
**Help docs.** See `docs/product/features/` for CRM, forms and GitHub sync.
## 8. See how teams use this
- [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md): bugs linked to PRs.
