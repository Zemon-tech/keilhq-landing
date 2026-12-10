# Use Case 1: Run Projects and Track Delivery

## 1. Use case overview

**What it is.** Each project gets one space that holds its task board, its documents, its chat and its recorded meetings, so the plan and the work stay together.

**Who owns it.** A project manager, ops lead, or the founder in a small company. Team leads own their own spaces. Account managers, designers, engineers and contractors contribute.

**When you need it.** You run three or more projects at once, the brief lives in one tool and the tasks in another, and people ask in chat what the status is. This often shows up at 5 to 10 people, when the founder can no longer hold everything in their head.

## 2. The problem it solves

**In buyer language.**
- "I can't find the latest brief."
- "I keep asking for status updates, and the answers are out of date."
- "A decision was made on a call and nobody wrote it down."

**What it costs when unsolved.**
- Time spent looking for context. In Atlassian's 2026 developer survey (1,155 developers, 405 leaders; vendor research), finding information was the top friction at 51%, meetings 50%, context switching 45%, unclear requirements 40%. Stack Overflow's 2026 survey found 75% of developers spend five or more hours a week searching for answers.
- Rework from unclear requirements.
- Slipped dates nobody saw coming, because status lives in people's heads.
- In the case studies, the modeled cost is 1.5 to 2 hours a week per person of internal-context search and 1 to 3 hours a week per manager of status compilation ([SaaS](../case-studies/b2b-saas-product-engineering-team.md), [agency](../case-studies/growth-agency-consulting-automation.md)).

## 3. How it works in KeilHQ

**Modules.** Spaces and tasks, Motion docs, Messages, Calendar, Meetings, AI assistant. **Integrations.** Google Calendar (two-way sync of dated tasks and events); GitHub and Google Drive if you use them.

| # | Phase | Step | What happens | Capture (screenshot or clip) |
|---|---|---|---|---|
| 1 | Setup | Create the organisation, invite people, set roles | Roles are owner, admin, manager, member. Managers and admins create tasks directly; members' tasks are filed as requests for approval | Settings > members; invite link dialog |
| 2 | Setup | Create a space per project | The space holds board, docs, chat. Project Settings > Kanban Stages: rename, reorder, add or remove stages (at least one must remain) | Projects page; Project Settings, Kanban Stages tab |
| 3 | Setup | Write the brief in Motion | Goal, audience, success measure, constraints, owners. Nest supporting pages in numbered folders | A Motion page inside the space with the folder tree |
| 4 | Setup | Create tasks from the brief | By hand, or paste the brief to the assistant: "Create tasks from this project brief". Add owner, due date, priority, subtasks, checklist, dependencies (blocked by / blocking) | Task detail panel with dependency links |
| 5 | Setup | Connect Google Calendar | Tasks with due dates show on your calendar; calendar events show in KeilHQ | Settings > Connectors, Google Calendar |
| 6 | Daily | Work from List, Kanban or Calendar | Members move tasks; managers approve requests; dependencies show what blocks what | Kanban view with a blocked card |
| 7 | Daily | Ask the assistant | "What should I focus on today?", "Show me everything overdue", "What is blocked or waiting for someone else?" | AI prompt bar with a response |
| 8 | Weekly | Record the weekly review | The recording becomes a transcript, summary, decisions and proposed tasks (see [UC10](uc10-meeting-to-action.md)) | Meeting detail with the approval drawer |
| 9 | Reporting | Ask for the week's summary | "Write a brief summary of what the team accomplished this week" reads recent task activity (see [UC02](uc02-team-progress-and-workload.md)) | AI response saved to Motion |

Live check needed before publishing: step 5 (calendar OAuth flow) and step 7 (exact prompt-bar location).

## 4. Best practices

**Set up correctly on day one**
- One space per project or per client. A space that mixes two clients makes permissions and search messy.
- Keep stages to five or fewer: Backlog, To do, In progress, In review, Done. Add Testing only if QA is a separate step. Every extra stage is a place for work to hide.
- Put a Motion folder tree in every space: `00 Brief`, `10 Specs`, `20 Meetings`, `30 Decisions`, `90 Archive`. Pin the naming rules in a page.
- Give every task in the current two-week window an owner and a due date. Undated work stays in Backlog.
- Make each active task creator a space manager so tasks are created directly. Everyone else's requests wait for approval, which is useful for client-originated work and slows daily work.

**Recommended configuration.** Use dependencies only for handoffs between people or teams. Use recurring tasks for rituals (weekly report, monthly invoice run). Use priority "Urgent" for fewer than 10% of open tasks. See [templates](templates-and-playbooks.md) sections 1, 2 and 6.

**Common mistakes**

| Mistake | What goes wrong | Fix |
|---|---|---|
| One huge space for everything | Search returns noise; permissions are all-or-nothing | One space per project |
| Many custom stages | Cards stall between near-identical stages | Five stages |
| Briefs outside Motion | Tasks drift from the plan | Link the brief from every epic-level task |
| Keeping the old tracker "just in case" | Two sources of truth | Make the old tool read-only on cut-over day |
| Public links set to "can edit" | A client edits a spec | View only, with an expiry |
| Expecting sprints or story points | The product does not store estimates | Plan by due-date windows (UC02) |

**Roll out.** Pilot with one project and one team of 3 to 8 for four weeks (see the [pilot plan](templates-and-playbooks.md)). Move the next project only when the pilot team stops using the old board. Move the whole company last.

**Governance.** Owner: one admin per space. Approver: the space manager approves member requests within a working day. Monthly: archive finished spaces, check roles, revoke old public links.

**Habits of high performers.** A 20-minute weekly overdue-and-blocked review; every meeting ends with owned tasks; decisions get a page in `30 Decisions`; the assistant's morning prompt is routine.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | One space, Kanban, tasks with owners and dates, briefs in Motion |
| Intermediate | Dependencies, recurring tasks, recorded weekly reviews, calendar sync, approval flow |
| Advanced | GitHub-linked work, skills for repeat docs, shared saved views per role, quarterly export and cleanup |

## 5. Metrics to track

| Metric | How to measure in KeilHQ | What "good" looks like |
|---|---|---|
| Tasks completed per week | Analytics, tasks-completed-daily metric (daily counts with 7- and 30-day averages) | Steady, not spiky; compare against your own four-week baseline |
| Overdue tasks | A saved task view filtered to overdue | Under about 10% of open tasks (suggested target, not a market benchmark) |
| Tasks in the current window with owner and due date | Saved view: current window and no owner or no due date | 95% or higher (suggested) |
| Time to find the current spec | Two-question survey at baseline and week 4 | Falling; the case studies model a 15% to 45% cut in context search |
| Meeting-to-task lag | Compare meeting end time with task creation time | Same day for recorded meetings |
| Status requests in chat | Count by search at baseline and week 4 | Falling |

External context: Atlassian's 2026 report puts finding information (51%) and meetings (50%) at the top of developer friction; use these as the problems you expect to shrink, not as targets.

## 6. Variations by team size or industry

| | Under 15 people | 15 to 50 | 50+ |
|---|---|---|---|
| Structure | A handful of spaces; the founder is admin | A space per team and per project; managers per space | Works, but you will want SSO, estimates and portfolio views that KeilHQ lacks today |
| Approvals | Off or lightweight | On for client-originated requests | Hard to run without SCIM for offboarding |

- **Agencies.** One space per client; link the finance book; no timesheets, so billable hours live elsewhere ([UC03](uc03-client-management-and-collaboration.md)).
- **Software teams.** Add GitHub sync ([UC08](uc08-product-development-tracking.md)).
- **Regulated work.** Keep restricted data out of tasks and Motion (see the healthtech case study); no e-signatures or validated quality system.

- **Projects for any kind of team (draft goal).** The same task can be a title and a date (marketing checklist, sales follow-up) or carry subtasks, dependencies and linked docs (development). Several projects fit in one space with parent tasks; use one space per project when permissions differ. Planning detail is in [UC16](uc16-project-planning-roadmap-and-milestones.md).
- **Follow-ups and notifications (draft goal).** Tasks send due-soon emails from the notification worker, and recurring tasks cover rituals. Automatic follow-up nudges for stalled tasks were not found in the code.
- **Report on a project (draft goal).** Counts by status and due date come from saved views and Analytics ([UC02](uc02-team-progress-and-workload.md)). The assistant can summarise a space on request. There is no one-click project report document.
- **GitHub (draft goal: commits, PRs, issues, changelog).** See [UC08](uc08-product-development-tracking.md) and [UC09](uc09-engineer-and-ai-agent-tracking.md). Changelog generation is not a built-in action; use a release-notes skill ([UC11](uc11-skills-and-custom-agents.md)).
## 7. Getting started

**Prerequisites.** One owner account, a Google account if you want calendar sync, a list of current projects with owners.

**Playbooks.** [Naming conventions](templates-and-playbooks.md), [roles](templates-and-playbooks.md), [task conventions](templates-and-playbooks.md), [30-day pilot](templates-and-playbooks.md).

**Help docs.** [Tasks and projects](../../product/features/tasks/overview.mdx), [views](../../product/features/tasks/views-and-organization.mdx), [dependencies and approvals](../../product/features/tasks/dependencies-and-approvals.mdx), [project planning workflow](../../product/workflows/project-planning.mdx), [AI daily planning](../../product/workflows/ai-daily-planning.mdx), [account and workspace](../../product/setup/account-and-workspace.mdx).

Note: the sprint and capacity page describes story points and velocity that the product does not store. Ignore those sections.

## 8. See how teams use this

- [Growth agency](../case-studies/growth-agency-consulting-automation.md): space per client with CRM and invoices; modeled 27 to 48 hours a week recovered.
- [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md): spaces per squad, GitHub-linked tasks; modeled 18 to 76 hours a week across 44 people.
- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): one workspace for several products.
