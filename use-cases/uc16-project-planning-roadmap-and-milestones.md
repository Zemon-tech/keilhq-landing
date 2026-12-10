# Use Case 16: Plan Roadmaps, Sprints and Milestones
## 1. Use case overview
**What it is.** You turn a goal into a plan: milestones, ordered tasks with dependencies, dates on a calendar, and a roadmap view you can show the team. Teams that work in sprints (Scrum, agile) want a fixed-length cycle with a backlog and a review. This page covers what KeilHQ does today for planning and where sprint features are missing.
**Who owns it.** A project manager, product lead or founder owns the plan. Space managers keep the tasks current. Team leads review the plan weekly.
**When you need it.** Work is planned in someone's head or in a spreadsheet, nobody can say which milestone is at risk, and marketing, sales and engineering each plan in a different tool. This page is sourced from the user's draft list: sprints and plan (Scrum, agile), product roadmap and schedule, milestones, projects for any kind of team, and multiple projects in one space.
## 2. The problem it solves
**In buyer language.**
- "We have a launch date but no plan that shows what leads to it."
- "I cannot tell which milestone is late."
- "Marketing wants a simple checklist and engineering wants dependencies. We use two tools."
**What it costs when unsolved.**
- Dates slip without a visible cause, because dependencies live in people's heads.
- Teams keep a second planning tool next to the task tool, so the plan and the work drift apart.
- Atlassian's 2026 survey lists finding information (51%) among the top developer friction points; plans in side documents add to it.
## 3. How it works in KeilHQ
**Modules.** Spaces and tasks (subtasks, dependencies, recurring tasks), Project Track view, Calendar view, Motion docs, AI assistant (task agent plans a goal into milestones and tasks), Analytics. **Integrations.** Google Calendar, GitHub.
Constraints to state up front:
- **No sprint object.** The code has no sprint, backlog-to-sprint planning, burndown or velocity. Story points and time estimates are dropped before saving (see README section 7). The draft goal "create sprints and plan, Scrum, agile" is not built. Use a two-week due-date window and a saved view as a stand-in.
- **No milestone object.** A milestone today is a parent task or a task with a milestone label, with subtasks and dependencies under it. The AI task agent's planning instructions describe goal, milestones, execution plan and schedule, so the assistant can draft that structure when asked. Check the result before you rely on it.
- **Roadmap and schedule.** The Project Track view and the Calendar view show dated tasks. There is no dedicated roadmap page with themes or quarters. Confirm in the live app how far the Track view fits your roadmap.
- **Many projects in one space.** A space holds many tasks, and parent tasks can group them; a team that wants hard separation uses one space per project (see [UC01](uc01-project-delivery.md)).
- **Simple or complex.** A task can be a title and a date, or carry subtasks, dependencies, priority, assignees, recurrence and linked docs. The same task type serves marketing checklists and engineering work.
| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create a space for the project | One space per project, or one shared space with parent tasks per project | Create space dialog |
| 2 | Setup | Write the goal and milestones | Ask the assistant to draft milestones and tasks from a goal; edit the draft | Assistant thread |
| 3 | Setup | Create milestone parent tasks | Name them `M1 - <outcome> - <date>`; add a done condition in the description | Task list |
| 4 | Setup | Add dependencies | Link handoffs between people or teams only | Task detail, dependencies |
| 5 | Daily | Work from a saved view | A view for "this cycle": due in the next 14 days, grouped by assignee | Saved view |
| 6 | Weekly | Review the Track and Calendar views | Check milestone tasks against dates; move or split what is late | Project Track view |
| 7 | Weekly | Hold the cycle review | Record the meeting; approve proposed tasks (see [UC10](uc10-meeting-to-action.md)) | Approval drawer |
| 8 | Reporting | Read progress | Counts by status and due date (see [UC02](uc02-team-progress-and-workload.md)) | Analytics |
Live check needed: step 2 (quality of the assistant's milestone draft), step 6 (what the Track view shows for your data).
## 4. Best practices
**Set up correctly on day one**
- Keep three to five milestones per project, each with a verifiable done condition.
- Plan one cycle ahead in detail and the rest as milestones only.
- Use the same naming rule for every milestone so a search finds them ([naming conventions](templates-and-playbooks.md)).
**Recommended configuration**
| Item | Setting |
|---|---|
| Milestone | Parent task, label `milestone`, owner and date |
| Cycle | Fixed 14-day due-date window in a saved view |
| Retro | A recurring task on the last day of the cycle |
| Simple teams | Title, date, assignee only |
**Common mistakes**
| Mistake | Fix |
|---|---|
| Expecting sprint reports or velocity | Not available; count completed tasks per window by hand |
| Putting every task on a dependency | Use dependencies only at handoffs |
| One huge shared space for unrelated projects | Split spaces when permissions or noise differ |
**Roll out.** Pilot with one project for four weeks. Compare the number of milestones missed without warning before and after.
**Governance.** The project manager owns milestones; space managers own tasks.
**Maturity path**
| Level | Looks like |
|---|---|
| Basic | Tasks with dates; a calendar |
| Intermediate | Milestone parents, dependencies, a cycle view, recurring retro |
| Advanced | Assistant-drafted plans reviewed by a person; weekly milestone review from recorded meetings |
## 5. Metrics to track
| Metric | How to measure | What "good" looks like |
|---|---|---|
| Milestones hit on date | Done date vs planned date | Track the trend; no external benchmark used here |
| Tasks completed per 14-day window | Saved view count | Stable or rising |
| Late tasks without a reason | Overdue tasks with no comment | Falling |
## 6. Variations by team size or industry
- **Engineering.** Teams that need sprints, estimates and velocity should keep Linear or Jira next to KeilHQ and link PRs through GitHub sync.
- **Marketing and sales.** Use campaign or quarter milestones with simple checklists.
- **Small teams.** One space and one milestone list is enough.
## 7. Getting started
**Prerequisites.** A space, task conventions, a named plan owner.
**Playbooks.** [Task conventions](templates-and-playbooks.md), [naming conventions](templates-and-playbooks.md), [30-day pilot](templates-and-playbooks.md).
**Help docs.** See the task and calendar pages in `docs/product/features/tasks/`; the sprint and capacity page describes features the product does not store (see README section 7).
## 8. See how teams use this
- [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md): planning across squads.
- [Deeptech](../case-studies/deeptech-hardware-product-development-team.md): milestones with test dates.
