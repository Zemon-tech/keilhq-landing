# Use Case 18: Team Chat and One Triaged Inbox
## 1. Use case overview
**What it is.** Two channels in one workspace: team chat (direct messages and groups with attachments and tags to files, tasks and CRM records) and a Mailbox that pulls several email accounts into one place and sorts them with views and category rules so that important mail stands out and noise stays out of the main inbox.
**Who owns it.** Each person owns their mailbox rules. A team lead decides chat norms and shared views.
**When you need it.** Mail from Gmail and Zoho sits in separate tabs, important messages hide under promotions, and requests made in chat never become tasks.
## 2. The problem it solves
**In buyer language.**
- "I check three inboxes."
- "Important mail drowns in newsletters."
- "A teammate asked in chat and I forgot."
**What it costs when unsolved.**
- Context switching between mail, chat and tasks. Atlassian's 2026 survey lists finding information (51%) among the top friction points.
- Follow-ups depend on memory.
## 3. How it works in KeilHQ
**Modules.** Mailbox (connect account, sidebar views, category rules, composer with snippets), Messages (chat), Tasks, CRM, Notifications, AI assistant. **Integrations.** Google and Zoho mail providers (sync code exists for both).
Constraints to state up front:
- **Providers.** The backend has Google and Zoho email providers. Titan Mail or generic IMAP was not found in the code, so the draft goal naming Titan is not built.
- **Views and rules.** You create views and category rules in the Mailbox. The rules dialog has Important and a category that excludes promotional noise, alerts or chosen senders from the main inbox. Rules are set by you; automatic spam or marketing classification was not confirmed.
- **Chat.** Direct and group chat exist in Messages. The draft goal asks for attachments and tags to files, tasks and CRM records inside chat; confirm each tag type in the live app before promising it.
- **Follow-ups and reminders.** Task due-soon emails go out from the notification worker. The mailbox sync code has reminder logic. Automatic follow-up drafts for tasks and reminders were not confirmed.
- **Inbound email is not linked to CRM records and has no one-click email-to-task action** (README section 7). The assistant can create tasks from a thread on request.
- Chat messages are not in global search (README section 4).
| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Connect accounts | Add each Google or Zoho mailbox | Connect account dialog |
| 2 | Setup | Create views | Views per client, project or sender group | Create view dialog |
| 3 | Setup | Set category rules | Mark senders Important; exclude promotional noise | Category rules dialog |
| 4 | Daily | Triage | Read the Important view first | Mailbox table |
| 5 | Daily | Turn requests into tasks | Ask the assistant to create a task from a thread | Assistant thread |
| 6 | Daily | Chat in a team group | Share files; mention people | Messages |
| 7 | Weekly | Review rules | Fix senders that landed in the wrong view | Rules dialog |
Live check needed: step 3 (rule behavior on new mail), step 6 (tags).
## 4. Best practices
- Start with one account and three views.
- Keep client conversation in the mailbox and internal talk in chat.
- Move any request that has an owner and a date into a task.
| Mistake | Fix |
|---|---|
| Expecting automatic spam filtering | Build rules per sender and review weekly |
| Deciding things in chat only | Create the task or note the decision in Motion |
**Roll out.** One person, two weeks, then the team.
**Governance.** Personal rules stay personal; shared views are agreed by the team lead.
**Maturity path**
| Level | Looks like |
|---|---|
| Basic | One account, one Important view |
| Intermediate | Several accounts, client views, snippets |
| Advanced | Assistant-assisted triage; chat and tasks linked |
## 5. Metrics to track
| Metric | How to measure | What "good" looks like |
|---|---|---|
| Unread Important mail older than a day | Mailbox filter | Near zero |
| Requests in chat without a task | Weekly sample | Falling |
## 6. Variations by team size or industry
- **Agencies and sales.** Views per client; send from the CRM record and log by hand (see [UC06](uc06-lead-management-and-pipeline.md)).
- **Solo.** One inbox view and snippets.
## 7. Getting started
**Prerequisites.** Mailbox access for each account; a naming rule for views.
**Playbooks.** [Naming conventions](templates-and-playbooks.md).
**Help docs.** See the Mailbox pages in `docs/product/features/mailbox/`.
## 8. See how teams use this
- [Growth agency](../case-studies/growth-agency-consulting-automation.md): mail and client chat.
- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): snippets and one inbox.
