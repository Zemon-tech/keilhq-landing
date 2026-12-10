# Use Case 21: Use the AI Assistant for Research and Workspace Work
## 1. Use case overview
**What it is.** You chat with an AI assistant that reads your workspace: tasks, Motion docs, meetings, CRM records, calendar, recent chat and finance. It can answer questions with sources, run web research, and do multi-step work such as assigning a task, writing a Motion doc from research, pulling a CRM record's conversation and drafting a deck. Skills and custom agents ([UC11](uc11-skills-and-custom-agents.md)) and shared context ([UC12](uc12-shared-context-for-humans-and-agents.md)) extend it.
**Who owns it.** Each user. Admins set approval rules and plan quotas.
**When you need it.** People copy workspace text into a general chatbot, answers ignore company facts, and repeat chores (research, call prep, follow-ups) take hours.
## 2. The problem it solves
**In buyer language.**
- "The chatbot doesn't know our customers."
- "I paste the same context every time."
- "I want research done and written up as a doc."
**What it costs when unsolved.**
- Stack Overflow's 2026 survey: developers most want AI to have project goals and requirements (85%) and prior decisions (44%).
- Assumed data in answers instead of company data.
## 3. How it works in KeilHQ
**Modules.** AI assistant (Mastra supervisor with task, CRM, finance, Motion, email and research agents), Context Engine, approvals, skills. **Integrations.** Web research through Exa; MCP connectors.
Constraints to state up front:
- **General chat.** The assistant answers general questions as well as workspace ones. It is not a replacement for a general AI seat in every case (README section 4); 3M tokens per seat per month, pooled on Teams.
- **Deep research.** The code has a Deep Research agent that searches the web with Exa and validates sources. Check output quality on your topics.
- **Company knowledge, not assumed data.** Retrieval covers tasks, Motion pages and meetings with citations; CRM, calendar, chat, mailbox and finance come through live tools ([UC12](uc12-shared-context-for-humans-and-agents.md)).
- **Agentic work.** The assistant has tools to create and assign tasks, write Motion pages, read CRM records and send or draft email. Writes show approval cards: bulk record updates, financial transactions and client-facing email always do.
- **Presentation.** File-intelligence and Motion tools mention presentations; whether the assistant produces a finished slide deck was not confirmed. Treat "prepare a presentation" as a draft goal until you test it.
- **Scheduling agents: not built.** Agents run when invoked; there is no scheduler or trigger ([UC11](uc11-skills-and-custom-agents.md)).
- **Sharing agents: not built.** Custom agents are personal. Skills are shared through Motion.
- **Manage the whole workspace.** The assistant reaches most modules by tool. It cannot change billing, SSO or roles. This is the draft goal "manage the entire workspace with agents"; it holds for tasks, docs, CRM and finance, not for admin settings.
- **Brainstorm with peer agents.** 86 domain peer agents act as advisory prompts the assistant can consult (README section 7).
| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Check plan and quota | See the token pool | Billing and usage |
| 2 | Daily | Ask a workspace question | Answer with sources | Assistant thread |
| 3 | Daily | Run web research | Ask for a researched brief on a topic | Assistant thread |
| 4 | Daily | Ask for multi-step work | "Research X, write a Motion doc, assign a review task to Priya" | Approval cards |
| 5 | Weekly | Review what it wrote | Edit docs and tasks | Motion page |
| 6 | Monthly | Promote repeats to skills | See [UC11](uc11-skills-and-custom-agents.md) | Skill page |
Live check needed: step 3 (research quality) and step 4 (which actions in one request).
## 4. Best practices
- Name people, records and dates in the request.
- Approve writes the same day.
- Ask for sources and open them.
| Mistake | Fix |
|---|---|
| Trusting research without sources | Open and check the links |
| Expecting scheduled runs | Use recurring tasks as prompts |
**Roll out.** Four weeks with one team; compare time on call prep and research.
**Governance.** Admins set the approval setting; a short policy bans secrets in prompts.
**Maturity path**
| Level | Looks like |
|---|---|
| Basic | Questions and drafts |
| Intermediate | Multi-step requests with approvals |
| Advanced | Skills, personal agents, weekly review of outputs |
## 5. Metrics to track
| Metric | How to measure | What "good" looks like |
|---|---|---|
| Token use per seat | Usage settings | Under the pool |
| Approval rate on writes | Approved over proposed | High and stable |
| Research tasks done with the assistant | Count | Rising |
## 6. Variations by team size or industry
- **Sales.** CRM brief before a call ([UC07](uc07-lead-enrichment-and-research.md)).
- **Product.** Research plus a spec page ([UC08](uc08-product-development-tracking.md)).
- **Regulated.** Do not send restricted personal data.
## 7. Getting started
**Prerequisites.** Content in Tasks, Motion, Meetings or CRM; an approval setting.
**Playbooks.** [Skill template](templates-and-playbooks.md), [custom agent starters](templates-and-playbooks.md).
**Help docs.** [Context engine and memory](../../product/features/ai-assistant/context-engine-and-memory.mdx).
## 8. See how teams use this
- [Operating core](../case-studies/revops-founders-office-finance.md): analysis through skills and agents.
- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): one assistant across the workspace.
