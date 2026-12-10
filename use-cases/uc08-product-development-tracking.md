# Use Case 8: Track Product Development, From Feedback to Release

## 1. Use case overview

**What it is.** Customer requests, interview notes, specs, tasks and pull requests are linked in one place, so you can follow an idea from the person who asked for it to the PR that shipped it and tell them it shipped.

**Who owns it.** The head of product or a PM owns intake and specs. Engineering managers own delivery. Designers, QA, sales and customer success feed requests. Product ops, where it exists, runs triage.

**When you need it.** Feedback is spread across Slack, a CRM, a support desk and calls; specs and decisions are in a doc tool that engineers rarely open; the roadmap and the tickets disagree; and "who asked for this?" has no answer.

## 2. The problem it solves

**In buyer language.**
- "We build what the loudest person asked for."
- "Which customers want this, and how big are they?"
- "The spec says one thing, the ticket another."
- "Nobody told the customer it shipped."

**What it costs when unsolved.** Atlassian's State of Product 2027 (1,000 product professionals, fielded August 2026; vendor research):
- 77% log feedback formally but 64% say it is not used consistently in decisions.
- 41% say feedback is spread across too many tools or channels.
- Only 4% can trace every roadmap decision to customer evidence.
- 69% say decision-making has not sped up even as AI speeds shipping.

Atlassian's 2026 developer survey adds that unclear requirements are a top-five friction at 40% and finding information the top at 51%. DORA's 2025 report (about 5,000 respondents) found AI raises delivery throughput but also delivery instability, and that its benefits depend on clear workflows and aligned teams.

## 3. How it works in KeilHQ

**Modules.** CRM (Feature requests database and triage list), Forms, Meetings, Motion, Tasks with dependencies, GitHub sync, global search, AI assistant. **Integrations.** GitHub (OAuth per user, repos linked to spaces; webhooks with an hourly polling fallback).

What is not there: roadmap or timeline views, scoring frameworks, story points, cycle-time reports, GitLab or Bitbucket, and integrations with Intercom, Zendesk or HubSpot (requests arrive through a form or by hand). Chat messages are not in global search.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create the Feature requests database | Fields from [templates](templates-and-playbooks.md): problem, account, value band, source, status, merged-into | Database fields |
| 2 | Setup | Create the intake form | Required: account, problem, source link. Sales, CS and support submit here instead of Slack | Form builder; public link |
| 3 | Setup | Create the Triage list | Stages: New, Needs info, Merged, Planned, Shipped, Declined | List stages |
| 4 | Setup | Connect GitHub | Link repos to the space; add the rule "PR names the task or `fixes #N`" | GitHub integration screen |
| 5 | Daily | Triage (rotating owner) | Merge duplicates by hand into one record, restate the problem, set a stage | Triage Kanban |
| 6 | Daily | Run discovery calls | Record in the browser; approve proposed tasks; save the summary to Motion; link to the request record | Meeting summary page |
| 7 | Daily | Write the spec in Motion | Problem, users, success measure, scope, open questions; live co-editing with Yjs; link from the task | Motion page with linked task |
| 8 | Daily | Build | A PR that names the task moves it to in-review; merging it marks the task completed (closing it unmerged returns it to To do). Dependencies show cross-team blockers | Task panel with PR |
| 9 | Weekly | Planning | Review the Planned list; select work for the next two-week window by due dates | Calendar or List view |
| 10 | Release | Close the loop | Filter requests by Shipped and notify the accounts; use the `write-release-notes` skill for the post | Filtered view; skill output |

Live check needed: step 8 (what the tracking branch is set to per repo), and what happens to PRs and commits that name no task (they create new "PR #..." and "Commit: ..." tasks, which clutter boards unless the naming rule holds).

## 4. Best practices

**Set up correctly on day one**
- One intake path. Every request becomes a record with an account and a source link; a request with no account is a comment, not a request.
- Track demand by accounts, not by requests. Merge duplicates into one record and relate the accounts to it.
- Frame requests as problems, not solutions ("customers cannot export billing history", not "add a CSV button").
- Agree the GitHub rule before connecting any repo, and set the tracking branch deliberately.

**Recommended configuration**

| Item | Setting |
|---|---|
| Spaces | One per squad or product area; a "Product hub" space for strategy and the request database |
| Roles | PMs and EMs: space admins; engineers: space managers so tasks create directly; GTM staff: editor on the Feature requests database only |
| PR convention | `type: summary (fixes #123)` |
| Spec template | Problem, evidence (links to request records and call summaries), scope, out of scope, risks, rollout |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Letting engineers and PMs plan in different tools | One space per squad |
| No convention for PR titles | Enforce in the PR template; otherwise noise tasks appear |
| Treating AI-written specs as decisions | A person owns the decision; the AI drafts |
| Declining requests silently | Mark Declined and tell the accounts |
| Waiting for scoring or roadmap views | Use a Planned list plus a Motion page for the quarter |

**Roll out.** Pilot with one squad and the GTM people who feed it for four weeks. Do the feature-request intake first; move code tasks second.

**Governance.** A rotating weekly goalie triages; the PM owns the spec; the EM owns task hygiene; admins review roles monthly. Keep the GitHub rule in the engineering handbook.

**Habits of high performers.** Spec links in every task; discovery calls recorded; requests closed with a note to accounts; release notes written from done tasks, not memory.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Specs in Motion, tasks in spaces, a request form |
| Intermediate | Triage list, GitHub-driven status, recorded discovery, release notes skill |
| Advanced | IDE agents log progress through MCP ([UC09](uc09-engineer-and-ai-agent-tracking.md)); an assistant digest of what shipped per account; quarterly review of requests that shipped vs declined |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Requests with account and source attached | Saved view of records missing either | 90% or higher (suggested). Before: the SaaS case study assumes about 30% |
| Shipped features traceable to a request | Count Shipped records with a linked task | Raise from the 4% reported industry-wide for "every decision traceable" |
| Time from request to first reply | Record created vs first note | Under 5 working days (suggested) |
| Spec-to-first-PR time | Motion page date vs first linked PR date | Your baseline; falling |
| Requests closed with a note to accounts | Shipped records with a closing note | 100% (suggested) |
| Onboarding time for new engineers | DX reports an average of 33 days to the tenth merged PR in a sample of 400 large companies (vendor, April 2026) | Compare your own; documentation helps but is only one factor |
| Time looking for the current spec | Survey | The SaaS case study models a 15% to 45% cut |

## 6. Variations by team size or industry

| | Under 15 | 15 to 50 | 50+ |
|---|---|---|---|
| Fit | Good | Good, with limits (no estimates, no roadmap view) | Not enough alone: add a dedicated tracker |

- **B2B SaaS.** The pattern above. Support tickets stay in the help desk; reference the ticket ID in the request.
- **Hardware and deeptech.** Hardware changes become tasks that block firmware tasks; CAD and BOM stay in their tools ([case study](../case-studies/deeptech-hardware-product-development-team.md)).
- **Agritech and field products.** Interviews in Indian languages are transcribed; field reports arrive by form ([case study](../case-studies/agritech-product-development-team.md)).
- **Healthtech.** Keep patient data out; use the pattern for rule knowledge and project work ([case study](../case-studies/healthtech-product-development-team.md)).

- **Bug and issue tracking (draft goal).** GitHub issues sync with tasks; use tasks with priority and assignees as the bug board. There is no severity model or SLA. Support-ticket flow is in [UC20](uc20-support-ticket-to-resolution.md).
- **Changelog (draft goal).** Release notes are drafted by the assistant or a skill from closed tasks and PRs; there is no automatic changelog page.
- **Product feedback and surveys (draft goal).** See [UC19](uc19-docs-wiki-forms-and-feedback.md).
## 7. Getting started

**Prerequisites.** GitHub access for repo links; a PM or product ops owner; a decision on PR naming; GTM teams willing to use one form.

**Playbooks.** [Feature requests fields and triage stages](templates-and-playbooks.md), [naming and PR rules](templates-and-playbooks.md), skills `triage-feature-request`, `synthesize-interviews` and `write-release-notes` ([templates](templates-and-playbooks.md)).

**Help docs.** [GitHub integration](../../integrations-and-storage/github.mdx), [Motion overview](../../product/features/motion/overview.mdx), [Forms to CRM](../../product/features/forms/crm-sync-and-analytics.mdx), [Meetings summaries](../../product/features/meetings/summaries-and-action-proposals.mdx).

## 8. See how teams use this

- [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md): the full pattern with a feature-request database; modeled 18 to 76 hours a week for 44 people.
- [B2B AI product company](../case-studies/b2b-ai-product-company-voice-vision.md): pilots, design partners and feedback into the roadmap.
- [Deeptech](../case-studies/deeptech-hardware-product-development-team.md), [agritech](../case-studies/agritech-product-development-team.md) and [healthtech](../case-studies/healthtech-product-development-team.md) variants.
