# Use Case 19: Docs, Wiki, Files, Forms and Feedback
## 1. Use case overview
**What it is.** Motion holds block-style docs you edit together and share, a wiki or knowledge base organised in folders, uploaded files and documents that the AI can read, and forms (feedback, surveys, intake) that send responses to analytics and to a CRM database.
**Who owns it.** A team lead or ops owner owns the wiki structure. Product owns feedback forms. Everyone writes docs.
**When you need it.** Knowledge lives in chat and personal drives, feedback arrives by email, and nobody can say how many people opened the form or the shared doc.
## 2. The problem it solves
**In buyer language.**
- "Where is the spec?"
- "We collect feedback in three places."
- "I shared a doc and don't know if anyone read it."
**What it costs when unsolved.**
- Time spent searching. Atlassian's 2026 survey lists finding information (51%) as the top developer friction point.
- Feedback that is never counted or acted on.
## 3. How it works in KeilHQ
**Modules.** Motion (pages, folders, share links with view analytics, live co-editing with Yjs), file intelligence (uploads, indexing, AI reading), Forms (builder, public links, responses, analytics, CRM projection), CRM, Global Search, AI assistant. **Integrations.** Google Drive references, Notion and Markdown export.
Constraints to state up front:
- **Block docs and sharing.** Motion pages are block-style (Tiptap) with live co-editing and share links. Share links have view analytics (see [UC03](uc03-client-management-and-collaboration.md)).
- **Wiki and knowledge base.** Folders and pages in Motion serve as a wiki. There is no separate wiki product, page-tree permissions model or Notion/Confluence import (README section 4). The retrieval index covers tasks, Motion pages and meetings ([UC12](uc12-shared-context-for-humans-and-agents.md)).
- **Files like Google Drive.** Motion folders and the file-intelligence routes accept uploads and let the AI read them. Google Drive is linked by reference. Whether every uploaded file type is indexed was not confirmed; test with your file types. KeilHQ is not a full drive with sync clients.
- **Forms and analytics.** The forms service records public views and submissions and exposes form analytics. Responses can be projected into a CRM database through lead ingestion ([UC05](uc05-lead-generation.md)). Forms and booking pages sit behind the desktop-only screen on phones (README section 7).
- **Surveys and product feedback.** A form with rating or choice questions works as a survey. The code has no dedicated survey or NPS module. Feedback requests flow to the Feature requests database ([UC08](uc08-product-development-tracking.md)).
- **Raw notes to structure.** The assistant can restructure a page or notes on request, and the Motion AI controller has brainstorm and rewrite actions. Peer agents are advisory prompts (README section 7); they do not act on data.
- **Meeting notes.** "Save to Motion" from a meeting ([UC10](uc10-meeting-to-action.md)).
| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Create folders | `10 Specs`, `20 Meetings`, `30 Wiki`, `40 Files` | Motion sidebar |
| 2 | Setup | Build the first form | Feedback form linked to a CRM database | Form builder |
| 3 | Daily | Write and share | Co-edit a page; send a share link | Share dialog |
| 4 | Daily | Upload files | Add contracts, decks, research | Folder view |
| 5 | Weekly | Read form analytics | Views, submissions, completion | Analytics tab |
| 6 | Weekly | Triage feedback | Move responses into a triage list | CRM list |
| 7 | Monthly | Ask the assistant | "What did customers say about pricing?" with sources | Assistant thread |
Live check needed: step 4 (file types indexed), step 7 (survey answers from a CRM database).
## 4. Best practices
- Put one owner on each wiki folder.
- Name pages with the same pattern so search finds them.
- Keep feedback forms short; link them with `?utm_source=`.
| Mistake | Fix |
|---|---|
| Treating Motion as a drive with sync | Store reference files only |
| No triage owner for feedback | Name one |
**Roll out.** Move one team's docs for four weeks.
**Governance.** Page owners review quarterly; admins control sharing.
**Maturity path**
| Level | Looks like |
|---|---|
| Basic | Docs and a shared folder |
| Intermediate | Wiki folders, feedback form, analytics |
| Advanced | Assistant answers from docs and feedback with sources |
## 5. Metrics to track
| Metric | How to measure | What "good" looks like |
|---|---|---|
| Form completion rate | Form analytics | Rising |
| Feedback triaged within a week | CRM list | Most of it |
| Pages without an owner | Review | Zero |
## 6. Variations by team size or industry
- **Product teams.** Interview notes plus feedback forms ([UC08](uc08-product-development-tracking.md)).
- **Regulated work.** De-identified content only.
## 7. Getting started
**Prerequisites.** Folder plan, form owner, a CRM database for responses.
**Playbooks.** [Naming conventions](templates-and-playbooks.md), [CRM field sets](templates-and-playbooks.md).
**Help docs.** See `docs/product/features/` for Motion, forms and global search.
## 8. See how teams use this
- [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md): specs and feedback.
- [Agritech](../case-studies/agritech-product-development-team.md): interview notes.
