# Use Case 9: Track Engineers and Their AI Agents

## 1. Use case overview

**What it is.** Each engineer connects their coding agent (in Kiro or Google Antigravity, using ready-made templates) to KeilHQ through an MCP server and a personal token. While the agent works, it keeps one KeilHQ task current: it starts or finds the task, logs short progress notes, edits a summary description, and asks before marking anything done. Notes appear on the task labeled "via agent", next to the human's own comments and the linked pull requests.

**Who owns it.** The engineering manager or tech lead sets the convention and reviews it. Each developer owns their token and their agent's notes. Admins govern tokens and approvals.

**When you need it.** Most of the team uses coding agents. Managers cannot see what the agents did, tickets are stale because developers forget to update them, and nobody can say how much work is agent-written.

## 2. The problem it solves

**In buyer language.**
- "I can't tell what the agent changed or why."
- "Tickets are never current."
- "We adopted AI, but our delivery numbers did not move."

**What it costs when unsolved.**
- AI shifts effort into review. Atlassian's 2026 developer survey (1,155 developers, 405 leaders; vendor research) found 49% spend four or more hours a week managing AI output, 65% regularly correct AI output that missed the intent, and the share saving 10 or more hours a week fell from 68% in 2025 to about 25%.
- Usage is mistaken for results. In the same survey 60% say their organization treats AI use as a productivity signal and 41% say they use AI more than needed because they feel expected to.
- Trust is conditional. Stack Overflow's 2026 survey (30,903 responses) found 48% trust AI only when they can verify the output and just 6.6% trust it for important work decisions; 79% call source attribution important when judging AI answers.
- Delivery risk. DORA's 2025 report found higher AI adoption goes with higher delivery instability unless the surrounding system keeps up.
- Visibility: with no record in the tracker, agent work is invisible to reviewers, product and support.

## 3. How it works in KeilHQ

**Modules.** Tasks (Activity, History, GitHub panel), the `keil-mcp` server (local stdio or hosted at `https://mcp.keilhq.in/mcp`), Settings > Connectors > Agent API tokens, GitHub integration, AI task summaries. **Integrations.** GitHub; IDE agents through MCP.

Hard limits that shape the design:
- The token is bound to one organisation and nine task-related routes. It can search and create tasks, read and edit a description, change status and read or add comments. It cannot touch Motion docs, CRM, finance or settings, and it cannot delete, approve, reassign or change dependencies.
- Agent notes never notify anyone. They show in the Activity tab, which the web app hides in personal organisations.
- `done` requires `confirmed_by_user: true`. Members' agents file pending requests when the org requires approval; notes and descriptions still work while pending.
- Ready-made templates exist for Kiro and Antigravity. Other MCP-capable agents (Claude Code, Copilot) can in principle use the same server, but the docs do not cover them.
- There is no agent run log, cost view or per-agent dashboard. The token list shows prefix, expiry and last used.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Build or choose the server | Build `keil-mcp` or use the hosted URL | Terminal build or hosted config |
| 2 | Setup | Create a token per developer | Settings > Connectors > Agent API tokens; name it, choose lifetime (default 90 days, max 365); copy once | Token creation dialog |
| 3 | Setup | Install templates | Copy the MCP settings, the steering file `keil-task-sync.md` and the hook `keil-task-sync.json` into `.kiro/` (Antigravity has its own rules file) | `.kiro/` folder |
| 4 | Setup | Pick a default space | The agent calls `list_workspaces`, asks, and saves `.keil/project.json`; commit it | The JSON file |
| 5 | Daily | Start work | The agent calls `start_work`; it reuses one exact open task or asks before creating one | Agent chat showing the call |
| 6 | Daily | Log milestones | `log_activity` with one to three plain sentences, no code or paths | Activity tab, "via agent" badge |
| 7 | Daily | Keep the summary current | `get_task` then `update_description` with the version it read; a stale edit fails with a conflict and the agent rereads | Description with version history |
| 8 | Daily | Link the code | A PR that names the task moves it to in-review; merging the PR marks the task completed and closing it unmerged returns it to To do (GitHub sync, not the agent) | Task with PR panel |
| 9 | Weekly | Review | Managers read Activity and History on tasks in review; the AI task summary refreshes at most every 30 minutes after new agent notes, sooner when 8 or more notes wait | Task summary |
| 10 | Offboarding | Revoke | Revoke the token; later requests fail with `TOKEN_REVOKED` | Token list |

Live check needed: step 3 for each IDE, and what a reviewer sees when GitHub sync and MCP both write to the same repo (the docs warn GitHub sync still creates done "Commit: ..." tasks on tracking branches, so review that setting).

## 4. Best practices

**Set up correctly on day one**
- Write the convention once in the steering file and commit it: one task per piece of work; notes at milestones and blockers only; never paste code or paths into notes.
- One token per person and machine, named for both, 90-day expiry, calendar reminders to rotate.
- Put the repo's default space in `.keil/project.json` so every agent writes to the same place.
- Keep GitHub sync and MCP rules aligned: PR names the task; agents log; humans confirm done.

**Recommended configuration**

| Item | Setting |
|---|---|
| Who may create tokens | Everyone for themselves; admins review the list monthly |
| Task approval | Leave approval on for members' agents; managers approve new tasks daily |
| Agent notes | Short plain text; "what is happening and what is in the way" |
| Done | Always a human confirmation |
| Rate limits | Defaults are 20 comments a minute, 200 an hour, 30 other writes a minute; tell agents to combine notes |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Measuring agent notes or AI usage as productivity | Measure outcomes: PRs merged and reviewed, tasks done, reopened tasks, bugs found later |
| Letting agents mark tasks done | The MCP server blocks `done` without the developer's confirmation. Note that GitHub sync still marks a task completed when a PR that names it is merged, so merge approval is your real gate |
| Sharing one token across a team | One per person; revoke on departure |
| Surveillance framing | Tell the team what is recorded (task notes), what is not (keystrokes, prompts) and why |
| Duplicate tasks from GitHub and MCP | Review the tracking-branch setting for repos that use both |
| Expecting the agent to read your specs | MCP exposes tasks only. Put the key context in the task description, or link the Motion page |

**Roll out.** Start with two or three developers on one repo for two weeks. Review the notes together in week 2 and adjust the steering text. Extend to the squad, then the org.

**Governance.** Tech lead owns the convention. Admins own the token review and roles. Security reviews that tokens are org-bound and short-lived. No agent-written text counts as an approval.

**Habits of high performers.** Agents' notes are read in code review; the description is a short human-readable summary, not a log; a weekly look at tasks with no activity for five days; blockers get a person's reply within a day.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | GitHub sync; humans update tasks |
| Intermediate | MCP on one repo with the steering file; PR naming rule; pending approvals |
| Advanced | Every active repo on MCP; a custom agent that lists tasks with no activity; a skill for PR review checklists; quarterly review of what agent notes were useful |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Active tasks with a linked PR or an agent note | Saved task view; compare against tasks in progress | 90% or higher (suggested) |
| Tasks in progress with no activity for 5 days | Filter on last update | Near zero, each with a reason |
| Pending agent-created tasks awaiting approval | Approval queue for space admins | Cleared within one working day |
| Active tokens vs team size | Token list per person | Exactly one per developer and machine; none expired but not revoked |
| Rate-limit hits | Server logs (token id and prefix, never the secret) | Rare |
| Review load | Count of PRs waiting for review (GitHub) | Falling or flat while throughput rises; Atlassian found 49% spend 4+ hours a week managing AI |
| Delivery stability | Your CI and incident data, outside KeilHQ | DORA's four metrics are not computed by KeilHQ |

## 6. Variations by team size or industry

| | Under 10 | 10 to 40 | 40+ |
|---|---|---|---|
| Rollout | Everyone at once | Repo by repo | No SSO or SCIM, and no run-level audit; add controls elsewhere |

- **Startups and AI-native teams.** The strongest fit: many agent sessions, few managers.
- **Regulated software.** Agents must not log secrets or customer data; the steering file should say so, and tokens expire.
- **Teams on other IDE agents.** Expect to wire MCP by hand; templates cover Kiro and Antigravity.

- **Track IDE agent activity through Keil MCP (draft goal).** This is the page's main flow. Agents call `start_work`, `log_activity`, `update_description` and `set_status`; notes appear on the task as "via agent". Only tasks are exposed, not docs or CRM.
## 7. Getting started

**Prerequisites.** Developers on Kiro or Antigravity, a company (non-personal) organisation so the Activity tab is visible, GitHub linked to the space, and an approved convention.

**Playbooks.** [PR and naming rules](templates-and-playbooks.md), skill `review-pr-checklist` ([template](templates-and-playbooks.md)), [governance checklist](templates-and-playbooks.md). The steering and hook files are in the repo at `keil-mcp/templates/kiro/`.

**Help docs.** [MCP tools](../../integrations-and-storage/mcp-tools.mdx), [IDE setup](../../integrations-and-storage/mcp-ide-setup.mdx), [Agent API tokens](../../integrations-and-storage/agent-api-tokens.mdx), [Agents, approvals and notifications](../../integrations-and-storage/agent-approvals.mdx), [GitHub integration](../../integrations-and-storage/github.mdx).

## 8. See how teams use this

- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): MCP and GitHub for a one-person shop shipping several products.
- [B2B AI product company](../case-studies/b2b-ai-product-company-voice-vision.md): engineers and AI work next to pilots and customers; models both "engineering on KeilHQ" and "engineering stays on Linear".
- [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md): the PR naming rule, MCP for volunteers, and the template gap for Claude Code and Copilot.
