# Use case update report
Draft bullets merged into `docs/plans/use-cases/`. Existing files were edited by inserting bullets at the end of section 6 ("Variations") and nothing was deleted or renumbered. No status convention exists in the docs, so none was added. Features not found in code are stated as constraints ("not built", "not confirmed"), the way the existing pages state gaps.
New files: uc16 to uc21. README library table, team table (customer support and finance rows) updated. No merges, splits or renumbering.
Code checks were targeted `rg` searches only; nothing was run. "Not confirmed" means the search did not find it.

## New files
| File | Why |
|---|---|
| uc16-project-planning-roadmap-and-milestones.md | Sprints, roadmap, milestones fit no existing UC |
| uc17-finance-books-and-reporting.md | UC13 covers deal to cash only; books, vendors, recurring, receipts, reports needed a page |
| uc18-team-conversation-and-mailbox-triage.md | Chat and mailbox triage had no page |
| uc19-docs-wiki-forms-and-feedback.md | Block docs, wiki, files, forms, surveys had no page |
| uc20-support-ticket-to-resolution.md | Unbuilt use case (README says no help desk); describes closest setup |
| uc21-ai-assistant-research-and-agentic-work.md | General chat, deep research, agentic tasks, workspace management |

## Bullet-to-file mapping
Flags: A = ambiguous target, N = feature not built or not confirmed in code.
| Draft bullet | File(s) | Flag |
|---|---|---|
| Project: Connect GitHub repo (commits, PRs, issues, changelog) | uc01, uc08 | N for changelog (no changelog action found) |
| Project: Support ticket to resolved, full pipeline | uc20 | N (no help desk) |
| Project: Keil MCP tracks IDE agent activity | uc09 | none |
| Project: Sprints and plan, Scrum, agile | uc16 | N (no sprint object; estimates dropped) |
| Project: Roadmap and schedule | uc16 | N (no roadmap page; Track and Calendar views only) |
| Project: Track milestones | uc16, uc02 | N (no milestone object) |
| Project: Bug and issue tracking | uc08, uc20 | N (no severity or SLA) |
| Project: Track teams' progress | uc02 | none |
| Project: Let users book meetings and calls | uc03 | none |
| Project: Create a meeting and send an invite | uc10, uc03 | A (calendar or meetings); invite via Google event code |
| Project: Multiple projects in one space | uc01, uc16 | none |
| Project: Project and team progress report | uc01, uc02 | N (no one-click report) |
| Project: Project for all kinds of teams, simple to complex | uc01, uc16 | none |
| Project: Follow-ups and notifications for tasks | uc01, uc10 | N (due-soon emails exist; stalled-task nudges not found) |
| CRM: Prospect data in different databases | uc06 | none |
| CRM: Log conversations and key information | uc06 | none |
| CRM: Find and enrich leads | uc07 | none |
| CRM: Track every deal through lists | uc06 (existing) | none |
| CRM: Integrations for inbound lead | uc05 | none |
| CRM: Outbound with campaigns, workflows | uc05 | N (no campaign sender or workflow builder) |
| CRM: Support tickets connected to tasks | uc06, uc20 | N (no help desk) |
| CRM: CRM data for brief or enrichment before meetings | uc06, uc07 | none |
| CRM: Send email from CRM | uc06 | none |
| CRM: GTM pipeline (signals, formulas, ICP match) | uc05, uc07 | A; N for formula fields and stored ICP score |
| CRM: Waterfall data enrichment | uc07 | agent instructions only; order and cost untested |
| CRM: Targeted outbound in cold outreach | uc05 | N (no sequencing) |
| CRM: Inbound enrichment, routing, campaign analytics | uc05, uc07 | N (no routing found; no campaign dashboard) |
| CRM: Cleanup and data hygiene | uc06 | N for scheduled jobs |
| Finance: Track transactions in one place | uc17 | none |
| Finance: Multiple books | uc17, uc13 | none |
| Finance: Create and send invoice | uc13 | none |
| Finance: Import from banks and UPIs | uc17, uc13 | statement upload only, no live feed |
| Finance: Reconcile transactions | uc17 | N for automatic matching |
| Finance: Reports (P&L, runway) | uc17 | none |
| Finance: Multiple vendors and accounts | uc17 | none |
| Finance: Recurring transactions with notice before billing | uc17 | N (recurring email template exists; timing not confirmed) |
| Finance: Receipt photo with automatic reconciliation | uc17 | N (receipt upload exists; auto-create and auto-reconcile not confirmed) |
| Motion: Block docs, share | uc19 | none |
| Motion: Wiki and knowledge base | uc19, uc12 | none |
| Motion: Meeting notes, summary, action items | uc10, uc19 | none |
| Motion: Forms and analytics | uc19 | none |
| Motion: Raw notes to structured data with agents | uc19 | A (uc19 or uc21) |
| Motion: Brainstorm with peer agents | uc21 | A (uc19 or uc21); peer agents are advisory |
| Motion: Files like Google Drive, share, index | uc19 | N for full drive and all-type indexing |
| Motion: Form connected to database | uc19, uc05 | none |
| Motion: Product feedback and surveys | uc19, uc08 | N (no survey module) |
| Motion: Collaborative seamlessly | uc19 | none (Yjs live editing) |
| Conversation: Multiple email providers (Google, Zoho, Titan) | uc18 | N for Titan or IMAP |
| Conversation: Views for categorized conversations | uc18 | none |
| Conversation: Only important emails, filter noise | uc18 | N for automatic spam classification (manual rules) |
| Conversation: Team chat with attachments and tags to files, tasks, CRM | uc18 | N (tag types not confirmed) |
| Conversation: Automated follow-ups and reminders | uc18, uc10 | N |
| AI: Chat like ChatGPT or Claude | uc21 | none |
| AI: Deep research | uc21 | none |
| AI: Shared context on company knowledge | uc21, uc12 | none |
| AI: Agentic tasks (assign, research to Motion doc, CRM conversation, presentation) | uc21 | N for finished presentation |
| AI: Create and use agent skills | uc11, uc21 | none |
| AI: Custom agent and schedule | uc11 | N (no scheduler) |
| AI: Share skills and agents | uc11 | skills shared; N for sharing agents (personal only) |
| AI: Manage workspace with agents | uc21 | N for admin settings |

## Ambiguous placements to review
Create a meeting and invite (uc10 vs uc03), GTM pipeline (uc05 vs uc07), raw notes to structure and brainstorm with peer agents (uc19 vs uc21), project report (uc01 vs uc02).

## Left as is
uc04 received no draft bullet. templates-and-playbooks.md unchanged (no draft bullet needed new templates). README sections 2, 4 to 9 unchanged except the two table rows named above. Case-study links in new files point to existing case studies only. The "what else could use cases be" web research asked for in the user's message is not part of this step.

Proposed additional use cases from web research (not merged): see [proposed-additional-use-cases.md](proposed-additional-use-cases.md).
