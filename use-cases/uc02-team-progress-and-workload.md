# Use Case 2: See Team Progress and Workload Without Status Meetings

## 1. Use case overview

**What it is.** Managers read progress, blockers and workload straight from the work (tasks, dates, dependencies, PR state, meeting decisions) and use the AI assistant to turn that into a weekly digest, instead of collecting updates by hand.

**Who owns it.** Team leads and engineering or project managers own the views and the digest. The head of a function or the founder reads it. Contributors keep tasks accurate.

**When you need it.** A manager spends one to two hours a week building status notes, a Thursday sync exists only to read out progress, or leadership asks "where are we?" and the honest answer is "let me check."

## 2. The problem it solves

**In buyer language.**
- "I spend Wednesday assembling a status update from three tools."
- "Nobody knows who is overloaded until someone burns out or misses a date."
- "We hold a meeting to find out what we already know."

**What it costs when unsolved.**
- Manager time: the SaaS case study models 15.5 hours a week across four engineering managers, the head of product and four PMs on status and "when does X ship" pings.
- Late discovery of blockers and overload.
- Meeting load: Reclaim's 2025 analysis of 10,000+ Outlook users found product staff attend 13.0 meetings a week (they want 9.1) and engineers 10.5 (they want 7.2). Status meetings are part of that gap. In Microsoft's CoreAI organization (ACM Queue, 2026), status meetings fell 10% in eight weeks once focus time was managed deliberately.
- Atlassian's 2026 survey: 66% of developers say leadership does not fully understand the challenges they face, up from 44% in 2024. Reporting that reflects real work narrows that gap.

## 3. How it works in KeilHQ

**Modules.** Tasks (List, Kanban, Calendar, Track), saved task views, Analytics, Meetings, AI assistant, GitHub sync. **Integrations.** GitHub (status from PRs and commits), Google Calendar.

What KeilHQ does not have today, so the workflow avoids it: story points and estimates are not stored, the sprint capacity widget uses a fixed 80 hours and reads no data, there is no workload heatmap, and there are no timesheets or cycle-time reports.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Agree the definition of progress | Stages, due dates and "done" mean the same thing in every space (see UC01) | A Motion page "How we track work" |
| 2 | Setup | Create saved views per role | Examples: "My team: due this week", "Blocked", "Overdue", "No owner or no date" | Task view builder with filters |
| 3 | Setup | Turn on GitHub sync for code teams | A PR that names a task moves it to in-review; merging it marks the task completed ([UC08](uc08-product-development-tracking.md)) | Task panel showing the linked PR |
| 4 | Daily | Contributors move their own cards | Dependencies show who is waiting on whom | Kanban with a dependency badge |
| 5 | Weekly | Record the planning or standup | Summary, decisions and proposed tasks; a person approves each | Approval drawer |
| 6 | Weekly | Ask for the digest | Prompts: "Write a brief summary of what the team accomplished this week", "What is blocked or waiting for someone else?", "How many open tasks does each person have due this week?" | AI response; "Save to Motion" |
| 7 | Reporting | Publish the digest | Edit the AI draft and post it to the space page or share by view-only link | Motion page with the digest |
| 8 | Reporting | Read throughput | Analytics shows tasks completed per day with 7- and 30-day averages | Analytics page |

Live check needed: step 6, the per-person workload prompt, was not tested; the assistant has task tools but accuracy depends on how consistently people assign owners and dates.

## 4. Best practices

**Set up correctly on day one**
- Define "done" and who can mark it. In a repo with GitHub sync, done means the PR merged; for other work, name the approver.
- Make owner and due date required by habit: a weekly view of "no owner or no due date" should be empty.
- Create the saved views before launch and pin them in the space notes.

**Recommended configuration**

| Item | Setting |
|---|---|
| Views per space | Due this week; Overdue; Blocked; No owner or date; Waiting for review |
| WIP limit | Agree a number per person (for example three in progress) and check it in the weekly review; KeilHQ does not enforce it |
| Digest | One AI draft per team per week, edited by the lead before it goes out |
| Roles | Leads are space managers; contributors are members |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Treating AI output as the report | The assistant reads what is in the tasks. Stale tasks give a stale digest. Review before sending |
| Using story points or the capacity widget | They do not work today. Use counts, dates and WIP |
| Measuring tasks completed alone | Count by size band or compare week to week only; tasks vary in size |
| Using AI usage as a productivity signal | Atlassian's 2026 report found 60% of developers say their organization treats it that way and 41% use AI more than needed because they feel expected to. Measure outcomes |
| No owner for the views | Name one person per space |

**Roll out.** Pilot with one team for four weeks. Run the old status meeting at half length in week 3 and drop it in week 4 if the digest covers it.

**Governance.** Each lead owns their views and the Friday digest. Admins review roles monthly. Keep the rule "if it is not in a task, it is not tracked" explicit.

**Habits of high performers.** A 15-minute Monday look at the Blocked and Overdue views; the digest sent the same day each week; one conversation a month about WIP and overload using the counts; decisions recorded in Motion so they do not return.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Saved views, Kanban, a weekly AI draft edited by hand |
| Intermediate | GitHub-driven status, recorded planning meetings, WIP rule, per-person count check |
| Advanced | Custom agent for blocked work, a skill for the weekly digest, quarterly export to a spreadsheet for cycle-time and trend analysis |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Hours a week spent assembling status | Survey of leads at baseline and week 4 | The SaaS case study models a 10% to 60% cut (expected 40%); treat as a hypothesis |
| Status meeting minutes per week | Calendar count | Falling; Microsoft's CoreAI program saw status meetings fall 10% in eight weeks |
| Throughput (tasks completed per week) | Analytics metric | Stable or rising against your four-week baseline |
| Overdue share | Saved view count divided by open tasks | Under about 10% (suggested target) |
| Blocked tasks older than 5 working days | Blocked view | Zero is the goal; each one has an owner |
| Cycle time (start to done) | Not in the product. Export data (Settings, data export) and compute in a spreadsheet | Compare to your own history |

## 6. Variations by team size or industry

| | Small (under 15) | Mid (15 to 50) | Large |
|---|---|---|---|
| Approach | One digest for the whole team | One per team plus a leadership roll-up | Needs portfolio views, estimates and SSO that are not available |
| Who reads | Everyone | Leads and the founder | Not recommended on KeilHQ alone |

- **Agencies.** Build a "by client" view and use it for account reviews; hours and utilization stay in your time tool.
- **Software and hardware.** Add GitHub sync; add cross-space dependencies for hardware-to-firmware handoffs (see the [deeptech case study](../case-studies/deeptech-hardware-product-development-team.md)).
- **Regulated industries.** Do not put restricted data in task text; keep progress notes de-identified.

- **Track team progress and milestones (draft goal).** Use saved views, counts and due dates; milestones are parent tasks (see [UC16](uc16-project-planning-roadmap-and-milestones.md)). There is no dedicated milestone tracker or sprint report.
- **Project and team progress report (draft goal).** The AI task summaries and the assistant give a written status on request. A scheduled or one-click report is not built; ask the assistant each week or use a recurring task as the prompt.
## 7. Getting started

**Prerequisites.** Tasks with owners and dates in at least one space; GitHub linked if you have code; leads with manager roles.

**Playbooks.** [Review cadence](templates-and-playbooks.md), [task conventions](templates-and-playbooks.md), skill `write-weekly-client-update` adapted for internal digests ([skill template](templates-and-playbooks.md)).

**Help docs.** [Task views](../../product/features/tasks/views-and-organization.mdx), [AI daily planning](../../product/workflows/ai-daily-planning.mdx), [Analytics overview](../../product/features/analytics/overview.mdx) (the velocity and heatmap parts describe features that are not in the product), [GitHub integration](../../integrations-and-storage/github.mdx).

## 8. See how teams use this

- [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md): status compilation and "when does X ship" pings; 4 EMs plus product leads.
- [Operating core](../case-studies/revops-founders-office-finance.md): a founder's office running weekly reviews across teams.
- [B2B AI product company](../case-studies/b2b-ai-product-company-voice-vision.md): modeled 24 to 40 hours a week recovered, with and without engineering on KeilHQ.
