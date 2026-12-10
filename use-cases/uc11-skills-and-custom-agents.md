# Use Case 11: Build Skills and Agents to Improve Your Process

## 1. Use case overview

**What it is.** Two ways to teach the AI your way of working. A **skill** is a shared instruction page (stored in Motion) that anyone in the organisation can @-mention to get the same method and output format. A **custom agent** is a personal assistant you define by chatting, with a chosen set of tools; it stays active in a conversation until you remove it.

**Who owns it.** An ops lead, chief of staff or admin writes and maintains skills (organisation owners, admins, and managers of the space that holds the skills folder can edit them). Any member can create personal agents. Team leads decide which processes become skills.

**When you need it.** People paste the same long prompt every week, outputs differ by person, new hires do not know the house style, and the team wants AI help on repeat work (call prep, release notes, client updates, SOPs) without pasting context every time.

## 2. The problem it solves

**In buyer language.**
- "Everyone prompts differently, so the output is inconsistent."
- "Our best process is in one person's head."
- "I re-explain our format to the AI every time."

**What it costs when unsolved.**
- Inconsistent output and rework. In Stack Overflow's 2026 survey (30,903 responses), developers ranked project goals and requirements (85%) and prior decisions (44%) among the context they most want AI to have; a skill is a way to hand the same context to every person's prompt.
- Unmanaged AI. Atlassian's 2026 survey found only 17% of developers and 23% of leaders say their organization has a clearly communicated, actively implemented AI strategy across delivery; among developers who do, 41% report noticeably less friction against 22% where the strategy is unclear (association, not proof). Jellyfish's 2026 survey (636 respondents) found only 10% report strong enablement with high AI adoption, and those teams report much better outcomes (self-reported).
- Time on repeat tasks. Salesforce's 2026 State of Sales reports sellers expect agents to cut email drafting time by 36% and research time by 34% (expectation, vendor survey).

## 3. How it works in KeilHQ

**Modules.** Motion (skills folder), AI assistant (skills and agent tools), Settings (manage agents), approvals. **Integrations.** Whatever the skill's instructions use inside the workspace: tasks, docs, CRM, meetings, GitHub.

What it is not: agents and skills run when someone invokes them. There is no scheduler, trigger or rules engine, so "an agent that summarises overdue tasks every morning" means a reusable agent you ask each morning. Agents are personal: other members, including admins, cannot see or use yours, and sharing is not available. Skills are shared and read-only for everyone except editors. Tools that change data, send messages or delete things ask for approval every time. An agent never has more access than you do.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Find the skills folder | A protected `skills` folder sits inside the organisation system folder; it is created automatically | Motion tree with the skills folder |
| 2 | Setup | Create a skill page | Title is the skill name; first block is frontmatter with `description` (when to use), `version`, optional `author`. The server fills missing frontmatter | Skill page with frontmatter block |
| 3 | Setup | Write the instructions | When to use, inputs to collect, steps, output format, what not to do. Add up to one level of reference sub-pages | Skill body |
| 4 | Daily | Use a skill | In the assistant, type `@` and pick the skill; it is applied to that message only | Chat with skill pill |
| 5 | Setup | Create a personal agent | Describe it in chat; review the draft card (name, instructions, guardrails, tools); choose Create, Change or Not now. Drafts expire after about 30 minutes | Draft card |
| 6 | Setup | Choose tools | New agents get read-only search tools by default; add write tools only when needed; there is a cap on tools per agent | Tools selection |
| 7 | Daily | Talk to the agent | `@Agent` creates a sticky pill; every later message in that conversation goes to it until you remove it | Chat with agent pill and "Answered by" label |
| 8 | Weekly | Maintain | Edit or delete agents in Settings; bump skill versions; archive skills nobody uses | Settings, manage agents |
| 9 | Reporting | Review what changed | Compare outputs against the old way on a sample of five | Side-by-side before and after |

Live check needed: steps 2 and 4 (the frontmatter auto-repair and the `@` picker list), and the maximum number of agents and tools, which the docs do not state.

## 4. Best practices

**Set up correctly on day one**
- Start with one process that happens at least weekly and has a clear "good" output. Do it by hand three times, write down the steps, then turn it into the skill.
- Keep a skill under one page of instructions and one level of references. Long skills are harder to follow and to maintain.
- Make the `description` field say when to use the skill and when not to, in one or two sentences. The assistant uses it to decide relevance.
- Give each skill an owner and a version.

**Recommended configuration**

| Item | Setting |
|---|---|
| Skill editors | Two or three people (admins and the managers of the space holding the folder) |
| Skill naming | `<verb>-<object>`, lowercase |
| Agent naming | `<Role> Agent` |
| Tool grants | Read first. Add write tools after a week of reliable use, and review each write before approving |
| Output | State the format in the skill: sections, length, tone, examples of good and bad |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Skills nobody mentions | Skills are never applied automatically. Add the skill name to the process checklist |
| One giant skill | One skill per job |
| Skills that invent facts | Include "do not invent; ask the assistant to list the source records" in every skill |
| Writing agents with every tool | Fewer tools, clearer instructions |
| Expecting automation | Nothing runs on a schedule. Use recurring tasks and calendar prompts to remind people |
| Sharing credentials or secrets in a skill | Skills are readable by every member |
| Letting agents approve anything | Writes need your approval each time; keep it |

**Roll out.** Pilot with five skills across two teams for four weeks. Collect feedback in a feedback page per skill. Retire what is not used.

**Governance.** Owner: the ops lead. Approver for new skills: a space manager. Quarterly: review each skill, bump versions, archive. Agents are personal, so governance means training and a short written policy (no secrets, approve every write, record what you build in a shared page if it is worth sharing).

**Habits of high performers.** A "skills of the month" review; new hires learn the top five skills in week one; every repeated question to the assistant becomes a skill candidate; humans review before anything leaves the building.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Three skills (call prep, weekly update, release notes); everyone uses `@` |
| Intermediate | Ten skills with owners; personal agents for overdue work and pipeline checks |
| Advanced | Skills reference Motion pages and CRM fields; SOPs written from recorded walkthroughs; an AI usage policy and quarterly review of what to keep |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Skills in active use | No built-in usage count. Survey, or count mentions you can see in shared outputs | Each core skill used by the team weekly |
| Time per repeat task | Time five samples before and after | Your baseline minus a third (suggested) |
| Output consistency | Review five outputs against the skill's format | 4 of 5 pass |
| Rework rate | Edits needed before sending | Falling |
| AI token use per member | Teams allocation view (3M tokens a seat a month, pooled) | Within budget; no one running out mid-month |
| Clear AI strategy | Atlassian found 17% of developers say they have one | Write yours on one page and share it |

## 6. Variations by team size or industry

| | Under 10 | 10 to 50 | 50+ |
|---|---|---|---|
| Approach | One person writes all skills | A skill owner per function | No agent sharing or usage analytics; harder to govern |

- **Sales and CS.** Call prep, QBR drafts, renewal emails.
- **Product and engineering.** Interview synthesis, PR review checklists, release notes.
- **Operations.** SOPs from recorded walkthroughs; weekly review summaries.
- **Regulated work.** Add "never include personal data" to every skill; do not mention clients by name in shared skill text.

- **Schedule an agent and share agents (draft goals).** Neither is built: agents run when someone invokes them and are personal. Skills are the shared unit. Both stay listed as goals; the constraints above still apply.
- **Everyday use of skills and agents.** See [UC21](uc21-ai-assistant-research-and-agentic-work.md) for how the assistant uses them in daily work.
## 7. Getting started

**Prerequisites.** An admin or space manager; a chosen process; a place to collect feedback.

**Playbooks.** [Skill template and starter skills](templates-and-playbooks.md), [custom agent starters](templates-and-playbooks.md), [governance checklist](templates-and-playbooks.md).

**Help docs.** [Agent skills](../../core-features/motion/skills.mdx), [Custom agents](../../ai-intelligence/custom-agents.mdx), [Managing agents in Settings](../../ai-intelligence/custom-agents-settings.mdx), [Agent messages and errors](../../ai-intelligence/custom-agents-errors.mdx), [AI assistant overview](../../product/features/ai-assistant/overview.mdx).

## 8. See how teams use this

- [In-house growth and GTM team](../case-studies/product-led-growth-gtm-team.md): a GTM engineer writes reviewed skills (ICP scoring, hand-raiser research brief, partner brief, experiment readout) so every person's prompts match.
- [B2B AI product company](../case-studies/b2b-ai-product-company-voice-vision.md): a skill that drafts security-questionnaire answers from approved text in Motion.
- [Operating core](../case-studies/revops-founders-office-finance.md): skills and personal agents for analysis; the study keeps Zapier-style automation outside because KeilHQ has no automation builder.
