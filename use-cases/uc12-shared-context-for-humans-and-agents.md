# Use Case 12: Keep Shared Context That Humans and Agents Can Both Read

## 1. Use case overview

**What it is.** Your decisions, specs, meeting transcripts, tasks, customer records and code status are kept in linked records inside one workspace. People find them with search and the assistant; AI assistants read them as context; external coding agents read the task layer through MCP. Writes by agents are labeled and gated.

**Who owns it.** The founder, chief of staff or tech lead sets the rules; every contributor keeps the record current. An admin owns permissions and cleanup.

**When you need it.** Answers to "what did we decide and why" depend on whoever was in the room. New people take weeks to catch up. AI assistants give generic answers because they cannot see your actual work, and every person pastes context by hand.

## 2. The problem it solves

**In buyer language.**
- "The context is in someone's head."
- "I paste the same background into every AI chat."
- "We find out an assumption was wrong after we built on it."

**What it costs when unsolved.** Stack Overflow's 2026 survey (30,903 responses) on getting context at work:
- 63% say information is incomplete, 61% say important context lives in people's heads, 56.5% say it is outdated, 53% say it is spread across too many tools.
- 79% at least sometimes find important context only after starting or finishing a task.
- 75% spend five or more hours a week searching for answers.
- For AI, developers rank project goals and requirements (85%) and code and docs (73%) as the context that matters most, then prior decisions (44%) and related tickets (37%).

Atlassian's 2026 survey agrees: finding information is the top friction (51%). DORA's 2025 report says AI amplifies the system it lands in, and calls out clear workflows and AI-accessible internal data among the capabilities that make AI pay off.

## 3. How it works in KeilHQ

**Modules.** Motion, Tasks, Meetings, CRM, Mailbox, Messages, Global Search, AI assistant with the Context Engine, MCP server, GitHub sync, data export. **Integrations.** GitHub, Google Drive references, Notion export, Markdown export.

What the AI can read, verified in code and docs:
- The retrieval index (vector plus keyword search, with source citations) covers **tasks, Motion pages and meetings**. It is isolated per organisation and space.
- The assistant also reaches CRM records, the calendar, recent chat, mailbox and finance data through live tools, not the index.
- Global search (Cmd+K) covers tasks, Motion pages and files, CRM, mail, meeting transcripts and summaries, invoices, spaces and people. It does not search chat messages.
- Docs say agents never exceed the user's own access.
- External agents: the MCP server exposes seven task tools only. It cannot read Motion pages or CRM. To give an outside agent a spec, put the key points in the task description, link the page, or export the Motion page as Markdown into the repo.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Decide the sources of truth | Specs and decisions in Motion; work in tasks; customers in CRM; code in GitHub. Write the rule on one page | "Where things live" Motion page |
| 2 | Setup | Create a standard folder tree per space | `00 Brief`, `10 Specs`, `20 Meetings`, `30 Decisions`, `90 Archive` | Folder tree |
| 3 | Setup | Link everything | Specs linked from tasks; meeting notes linked from specs; PRs linked to tasks; tasks linked from CRM records | A task with links to doc, meeting and PR |
| 4 | Daily | Capture decisions as they happen | Record the meeting; save notes to Motion; write the one-paragraph decision with the reason | Decision page |
| 5 | Daily | Ask, don't hunt | Cmd+K for a known item; assistant for a question ("Why did we change the pricing model in June?") with source links | Assistant answer with citations |
| 6 | Daily | Let IDE agents read and write the task layer | Agents call `get_task` for the description and notes; they log progress and edit the summary ([UC09](uc09-engineer-and-ai-agent-tracking.md)) | Agent chat and task activity |
| 7 | Weekly | Prune | Archive finished work; update or retire stale pages; fix broken links | Archive folder |
| 8 | Quarterly | Export | Run the organisation export (CSV and JSON with a manifest) and store it outside KeilHQ | Export manifest |

Live check needed: step 5 (citation display) and step 8 (what the export contains). Test an outside agent with a task that links a Markdown export.

## 4. Best practices

**Set up correctly on day one**
- Write down the sources of truth and the folder tree before anything moves.
- Write for a reader who was not there: the problem, the decision, the reason, the date, the owner.
- Put the "why" into a decision page the moment it is made; the "what" can live in tasks.
- Keep titles consistent ([naming rules](templates-and-playbooks.md)); search and the assistant both depend on titles.

**Recommended configuration**

| Item | Setting |
|---|---|
| Spaces | By project or team; isolation is by org and space, so use spaces to set who sees what |
| Sharing | Internal by default; public links view-only with expiry |
| Pages | One topic per page; frontmatter only on skills |
| Agent access | Per-person tokens, org-bound; no agent has more than its owner |
| Retention | Archive rather than delete; export quarterly |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Assuming outside agents can read Motion or CRM | They get tasks only. Put context in descriptions or exports |
| Treating the index as complete | It covers tasks, Motion pages and meetings. Do not rely on chat history or old email as AI context |
| Stale docs | An owner and a review date on important pages; Stack Overflow found 56.5% call information outdated |
| Writing for yourself | Write for a new joiner |
| Letting AI summaries replace decisions | Summaries are drafts; a person writes the decision |
| Public links that never expire | Expiry and a monthly sweep |

**Roll out.** Start with one team's active project. Move current specs and the last 10 decisions; do not migrate the archive. After four weeks check whether people answer questions by search rather than by asking.

**Governance.** Space managers own folder hygiene; admins own roles, tokens and links; one person owns the "where things live" page. Review monthly. For regulated data, set the rule on what may be stored before anyone writes.

**Habits of high performers.** A decision page after every major call; "ask the assistant first" before interrupting a teammate; weekly 15-minute pruning; skills for repeated tasks ([UC11](uc11-skills-and-custom-agents.md)); onboarding new hires through a reading list of pages.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Specs in Motion, tasks linked, search used |
| Intermediate | Decision pages, recorded meetings, GitHub-linked work, assistant questions with sources |
| Advanced | MCP for IDE agents, skills as shared playbooks, Markdown exports into repos for agent context, quarterly pruning and export |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Time to find the current spec or decision | Survey or timed samples | The SaaS and healthtech case studies model a 15% to 45% cut in context search |
| Decisions with a page | Count major decisions vs pages in `30 Decisions` | 90% or higher (suggested) |
| Questions answered by search or assistant before asking a person | Survey | Rising |
| Tasks with a linked spec or doc | Saved view of tasks without a link | 80% or higher for planned work (suggested) |
| Stale pages | Pages not updated in 90 days among active ones | Falling |
| New-hire time to first merged PR | DX: average 33 days to the tenth merged PR in a 400-company sample (vendor, April 2026) | Track your own |
| Agent notes linked to tasks | Task Activity tab | Present on tasks agents worked |

## 6. Variations by team size or industry

| | Under 10 | 10 to 50 | 50+ |
|---|---|---|---|
| Approach | One workspace; the founder writes most decisions | A space per team; a context owner | More structure and SSO needed |

- **AI-native small teams.** The core value: agents and humans read the same task layer; Motion holds the why.
- **Hardware and deeptech.** Link CAD and BOM files by reference; decisions from design reviews live here ([case study](../case-studies/deeptech-hardware-product-development-team.md)).
- **Healthtech.** Store de-identified knowledge only, such as payer rules written with synthetic examples ([case study](../case-studies/healthtech-product-development-team.md)).
- **Regulated work.** Use the data export manifest as an audit aid, not as a compliance claim.

- **Company knowledge base (draft goal).** Wiki folders and files in Motion form the base; see [UC19](uc19-docs-wiki-forms-and-feedback.md). Ask questions through the assistant ([UC21](uc21-ai-assistant-research-and-agentic-work.md)).
## 7. Getting started

**Prerequisites.** Decide the rule for what must never be stored; name a context owner; list the ten decisions someone new would ask about.

**Playbooks.** [Folder tree and naming](templates-and-playbooks.md), [governance checklist](templates-and-playbooks.md), [review cadence](templates-and-playbooks.md).

**Help docs.** [Context engine and memory](../../product/features/ai-assistant/context-engine-and-memory.mdx), [Global search](../../product/features/global-search/overview.mdx), [Motion overview](../../product/features/motion/overview.mdx), [Data export](../../product/features/platform/data-export.mdx), [MCP tools](../../integrations-and-storage/mcp-tools.mdx). The context-engine doc says chat is indexed; the code has chunkers for tasks, Motion pages and meetings only.

## 8. See how teams use this

- [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md): Motion pages linked to tasks, PRs and recorded reviews.
- [Healthtech](../case-studies/healthtech-product-development-team.md): turning expert knowledge into searchable pages.
- [B2B AI product company](../case-studies/b2b-ai-product-company-voice-vision.md): a trust library and pilot records in one space.
- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): one person's context shared with an IDE agent.
