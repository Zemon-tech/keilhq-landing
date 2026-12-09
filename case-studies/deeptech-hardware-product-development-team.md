# Case Study: The Product and Development Team at a Deeptech Hardware Company

> **Illustrative scenario.** "Vyomik Robotics" and every person in it are fictional. The profile is a composite built from 2025-2026 public reports on Indian deeptech, hardware product development and engineering toolchains (Appendix C). It is not a real KeilHQ customer, and no company or person named in the sources has used or endorsed KeilHQ. Hours and dollars are modeled from stated assumptions (Appendix A). Several sources are vendors who sell engineering software; they are labeled.
>
> Companion studies: `b2b-saas-product-engineering-team.md` (full KeilHQ product truth sheet), `agritech-product-development-team.md`, `healthtech-product-development-team.md`, and the comparison in `sector-comparison-saas-deeptech-agritech-healthtech.md`.

---

## 0. Working notes

### Phase 0: Scope

- **Team type:** the product and development (P&D) team of a B2B deeptech company that builds its own hardware, firmware, perception models and cloud software. Chosen example: autonomous inspection drones and an analytics platform sold to utilities and solar operators.
- **Purpose:** product validation and value proposition.
- **Path:** hypothetical, kept in `docs/plans/`.
- **Framing up front:** CAD, PCB design, BOM and supplier purchasing stay in their own tools. KeilHQ's fit is the coordination layer across mechanical, electrical, firmware, ML and cloud teams: design-review decisions, test findings, cross-team dependencies, supplier follow-ups and field issues. It does not replace a PLM system.

### What these teams actually do (2025-2026 sources)

- **India's deeptech base is large and early.** The Nasscom-Zinnov tech start-up report (February 2026) counts over 4,200 Indian deeptech start-ups, 550+ founded in 2025, raising $2.3B in 2025 (up 37%). AI accounts for 84% of them; robotics, space, semiconductors and drones are the hardware minority. The report names the Seed-to-Series A step as the most fragile, with start-ups reaching technical readiness before commercial readiness.
- **The prototype-to-product gap is the hard part.** NITI Aayog's planned study (Mint, September 2026) lists patient capital, test infrastructure, specialized talent, certifications and anchor customers as the bottlenecks. Founders describe long gestation and expensive testing.
- **Hardware and software teams do not share a system.** Microsoft's Signals survey of 120 design and engineering professionals (May-June 2025; vendor) found the biggest collaboration blockers are the lack of a shared system for requirements, tasks and test traceability (31%), misaligned cadences between software sprints and hardware lead times (26%), and hardware teams' limited view of software dependencies (26%). ECAD-to-MCAD integration scored lowest of all toolchain links (3.1 of 5).
- **Manual transfer and late changes are expensive.** Accuris's March 2026 survey of 439 electronics professionals (vendor-commissioned, run by Fuld & Company) found 49% spend more than 11 hours a week moving data between CAD, PLM and ERP, 51% say more than 11% of designs need component changes after design freeze, and 46% face 3-10 costly supply disruptions a year.
- **Change management is mostly manual.** Tech-Clarity's 2026 PLM-MES study (vendor-sponsored) found about half of manufacturers find it hard to see the impact of a change, and four in five need manual work to keep change data in sync. Only 21% of manufacturers in Tacton's 2026 survey propagate engineering changes automatically.
- **Software friction still applies.** The firmware, ML and cloud engineers face the same friction as any software team: Atlassian's 2026 survey puts finding information (51%) and meetings (50%) at the top; Stack Overflow's 2026 survey found 75% spend 5+ hours a week searching for answers.

### Phase 1: Team profile

**Company (assumed)**

| Field | Value |
|---|---|
| Name | Vyomik Robotics (fictional), Bengaluru |
| Product | Autonomous inspection drones with a docking station, onboard perception (defect detection on panels, insulators and towers), and a cloud platform for flight planning, reports and work orders |
| Model | Annual drone-as-a-service contracts plus software subscriptions; paid pilots with utilities and solar operators |
| Customers | 9 contracted customers, 3 paid pilots |
| Stage | Series A, about $2.5M annual revenue, 85 employees |
| Funding mix | Venture equity plus a state proof-of-concept grant with milestone reports |
| Hardware cycle | EVT / DVT / PVT gates; a PCB revision takes 5-7 weeks including fab and assembly |
| Pressure | Close pilots into contracts, pass DVT for the next airframe, cut unit cost |

**Company headcount (85):** product and development 38, field operations (pilots and technicians across 6 states) 20, assembly and manufacturing 10, sales and customer success 8, G&A 9.

**Product and development team (38)**

| Function | Roles | Headcount |
|---|---|---|
| Leadership | CTO (co-founder), Head of Product | 2 |
| Product and programs | 2 PMs (platform, hardware program), 1 NPI program manager | 3 |
| Systems | 1 systems engineer (interfaces, requirements) | 1 |
| Mechanical | Lead + 4 (airframe, dock, thermal) | 5 |
| Electrical | Lead + 3 (power, flight controller carrier board, dock electronics) | 4 |
| Firmware and embedded | Lead + 5 (flight stack, dock controller, OTA) | 6 |
| Perception and ML | Lead + 5 (models, data pipeline, evaluation) | 6 |
| Cloud and apps | 4 backend, 2 frontend, 1 mobile (pilot app) | 7 |
| Test and flight | 4 test engineers (bench, environmental, flight test days) | 4 |
| **Total** | | **38** |

**Roles (summary)**

| Role | Daily work | Tools | Biggest friction | Attitude |
|---|---|---|---|---|
| NPI program manager | Gate plans, supplier lead times, build schedules | Google Sheets (BOM and schedule), Gmail, Jira, Slack | Lead-time updates scattered across three inboxes | Champion |
| Systems engineer | Interface control docs, change impact | Notion, Google Docs, Slack | Nobody reads the interface doc before a change | Positive |
| Mechanical / electrical engineers | CAD, PCB layout, design reviews, supplier calls | Onshape, Altium 365, Google Sheets, Zoom (desktop) | Decisions from design reviews not written down | Skeptical; CAD is their real workspace |
| Firmware engineers | Flight stack, drivers, OTA releases | GitHub, Jira, VS Code with coding agents | Learn about a pin or connector change late | Neutral |
| Perception / ML | Data curation, training, evaluation | GitHub, W&B, Google Drive (datasets) | Field labels and failure cases arrive as WhatsApp photos | Neutral |
| Cloud / apps | Platform, reports, work orders | GitHub, Jira, Sentry | Customer requests arrive through sales with no context | Positive |
| Test engineers | Test days, bench tests, reports | Google Docs, Drive (logs), Jira | Writing reports and re-typing findings as tickets | Champion |
| PMs / Head of Product | Pilots, customer reviews, milestone reports | Notion, Gmail, Google Meet, Slack | Monthly pilot and grant reports built by hand | Positive |

**Workload (assumed)**

- Weekly flight-test day plus bench tests; about 3 test reports a week.
- 2 design reviews a week (PDR/CDR style for subsystems), 1 hardware-firmware sync, 1 flight-test debrief, 2 software planning sessions, about 2 supplier calls and 3 customer pilot calls.
- About 40 active suppliers (motors, ESCs, PCB fab and assembly, batteries, enclosures, cameras).
- 25-40 field issues a month from field technicians (dock faults, GPS drift, false detections), posted in WhatsApp groups with photos.
- Monthly milestone reports for 3 pilots and a quarterly grant report.
- Firmware OTA release every 3 weeks; cloud deploys weekly.

**Operations (concept to field)**

1. Requirement from a pilot customer or the roadmap: PM writes it in Notion.
2. Systems engineer updates the interface control document (Notion) and flags affected subsystems in Slack.
3. Mechanical and electrical design in Onshape and Altium; design review on Zoom or Meet. Decisions go into Slack, or nowhere.
4. BOM changes in Google Sheets; NPI program manager emails suppliers for quotes and lead times.
5. Firmware and cloud work in Jira and GitHub, scheduled against hardware build dates.
6. Test day: logs to Drive, report in Google Docs, findings re-typed into Jira by the test lead.
7. Field deployment: technicians report issues in WhatsApp groups; the hardware PM collates them weekly.
8. Customer and grant reporting: PMs assemble monthly reports from Jira, test reports and field notes.

Handoffs where information is retyped or lost: design review to Slack, test report to Jira, WhatsApp to the weekly field list, supplier emails to the BOM sheet, Jira and reports to milestone reports.

**Current tool stack (P&D-relevant, monthly list prices)**

| Tool | Use | Users | Monthly cost | Fate |
|---|---|---|---|---|
| Jira Software Standard | Software and hardware boards | 38 | 38 x $9.70 = $368.60 | Replaced in Phase 2 |
| Notion Plus | PRDs, interface docs, notes | 38 | 38 x $10 = $380 | Replaced by Motion |
| Slack Pro | Company chat | 85 | 85 x $8.75 = $743.75 | Kept |
| Google Workspace (Gmail, Drive, Meet, Sheets) | Email, files, BOM sheet | 85 | Not modeled | Kept |
| Zoom | Supplier and some customer calls (desktop app) | 6 | Not modeled | Kept |
| Onshape, Altium 365, W&B, GitHub, Sentry | Engineering toolchain | Engineers | Not modeled | Kept |
| WhatsApp groups | Field technicians and suppliers | Everyone | Free | Kept |

Replaceable spend: $748.60 a month.

**Constraints:** defence-adjacent customers ask where data is stored; flight logs and datasets are large (gigabytes); CAD-centric engineers will not adopt a tool that needs them to leave CAD for long; budget is tight after Series A.

### Phase 2: Product truth sheet (segment-specific rows; shared rows are in the B2B SaaS study)

| Feature | What it does | Source | Limits for this team |
|---|---|---|---|
| Spaces, Kanban stages, dependencies | Space per discipline or program; custom Kanban stages; blocked-by links | `docs/core-features/projects/task-views.mdx`; schema `task_dependencies` | No Gantt or timeline view; dependency dates are not scheduled automatically. |
| Due-date windows instead of sprints | Current and next two-week windows from due dates | `frontend/src/components/tasks/views/TaskListPane.tsx` | No sprint objects or stored estimates. Hardware milestones fit due dates; firmware sprints with points do not. |
| GitHub sync | Repo-to-space links; PR and commit references move task status | `backend/src/services/github-webhook.service.ts` | GitHub only. Firmware teams on GitLab or Bitbucket are not covered. |
| Meetings | Browser-tab recording, Sarvam transcription with diarization and code-switching, summary with decisions and blockers, approved task proposals; audio or video file upload | `docs/ai-intelligence/browser-meeting-recorder.mdx`; `frontend/src/components/motion/meeting/MotionMeetingPage.tsx` (`accept="audio/*,video/*"`) | Zoom desktop calls are not captured (upload the recording file instead). Teams pool is 30 min per seat per month (38 seats = 19 h). |
| Motion | Docs, folders, files, Google Drive references, comments, public links | `docs/core-features/motion/overview.mdx`, `folders-and-files.mdx` | No Notion-doc import (Notion pages import as tasks). Large logs should stay in Drive and be linked. |
| Mailbox | Gmail and Zoho accounts, CRM link | `docs/product/features/mailbox/overview.mdx`; `docs/integrations-and-storage/google-mail.mdx` | No Outlook mail; the Microsoft 365 integration covers Office files only (`microsoft-office-365.mdx`). |
| CRM custom databases | "Suppliers" and "Field issues" databases with typed fields, record Tasks tab | `docs/core-features/crm/overview.mdx`, `record-detail.mdx` | Not a BOM, PO or ERP. No supplier portal. |
| Forms | Public-link forms into a CRM database | `docs/core-features/crm/forms.mdx` | **Phones currently get the desktop-only screen** on form links: `/f/` and `/forms/` are not in the mobile allowlist (`frontend/src/lib/device-detection.ts`, `isPublicOrSharedRoute`). |
| Global search and AI assistant | Search across tasks, docs, files, meetings; assistant reads tasks, docs and transcripts | `backend/src/services/search/global-search.service.ts`; `docs/product/ai/what-the-ai-can-do.mdx` | Does not read CAD, PCB or BOM files' contents. |
| Hosting | File storage defaults to AWS `ap-south-1` (Mumbai) | `backend/src/config/index.ts` (`awsS3Region`) | Database region is not documented; confirm with KeilHQ for customers who ask. |
| Mobile | Web app shows a desktop-only screen on phones; a native app exists as a spec | `frontend/src/components/MobileBlocker.tsx`; `docs/mobile-app/mobile-app-spec.mdx` | Field technicians cannot use KeilHQ on phones today. |

### Phase 3: Pain-to-feature mapping

| # | Pain | Where | Cost (profile) | KeilHQ feature | How the flow changes | Residual gap |
|---|---|---|---|---|---|---|
| 1 | Interface docs, PRDs, test reports and decisions are split across Notion, Google Docs, Drive and Slack. | All 38 | 38 x 2.0 h/week searching (A3) = 76 h | Motion pages per program, linked to tasks; global search; AI assistant | The interface control document, the design-review record and the tasks it spawned live in one program space. | Slack threads not searchable; CAD and BOM stay outside. |
| 2 | Design-review and test-debrief decisions are not written down, so action items are lost or retyped. | 2 design reviews, 1 HW-FW sync, 1 debrief, 2 planning sessions, plus supplier and pilot calls (11 a week) | 11 x 25 min = 4.6 h/week | Meetings (browser recording or file upload), summary with decisions, approved task proposals | The host records the review in Meet, or uploads the Zoom recording. Decisions land in the summary; proposed tasks are assigned in the review drawer. | 19 h/month pool covers about 5 meetings a week. Part numbers and pin names need a human check in the transcript. |
| 3 | A connector or pin change reaches firmware late; engineers spend time confirming what changed. | ME, EE, firmware, systems, test (20 people) | 20 x 1 h/week = 20 h | Cross-space dependencies; change tasks linked to the design-review record; AI digest of changes | A hardware change is a task in the hardware space that blocks the affected firmware task; firmware sees it in its own board. | Not a formal ECO workflow; no BOM link; impact analysis is still human. |
| 4 | Test engineers write reports, then retype findings as Jira tickets. | 4 test engineers + test lead triage | 4 x 3 h + 2 h = 14 h/week | Motion report template with Drive-linked logs; debrief recording with task proposals | The debrief proposes tasks from the findings; the report page links the logs and the tasks. | Log files stay in Drive. No test-case management. |
| 5 | Supplier lead-time updates sit in three inboxes. | NPI manager, ME lead, EE lead | 3 x 2 h = 6 h/week | Mailbox (Gmail) linked to a CRM "Suppliers" database; follow-up tasks on the record | Supplier threads attach to the supplier record; follow-ups are tasks with due dates. | WhatsApp supplier chats stay outside; no PO or ERP. |
| 6 | Field issues arrive as WhatsApp photos and are collated weekly. | Hardware PM + 1 cloud engineer | 4 h/week | Form into a CRM "Field issues" database, linked tasks | Technicians submit site, unit serial, symptom and photos; the PM triages records into tasks. | Blocked on phones until the allowlist fix ships; until then technicians submit from the site laptop. |
| 7 | Monthly pilot and grant milestone reports built by hand. | PMs | Included in row 1 and 4 savings, not counted separately | AI assistant over tasks, test reports and meeting summaries; Motion report pages | PM asks for a draft of milestone progress and edits it. | Not modeled separately to avoid double counting. |
| 8 | BOM, ECOs, CAD revisions. | ME, EE, NPI | n/a | **Not solved.** | Stays in Onshape, Altium and the BOM sheet (or a future PLM). | KeilHQ links to them; it does not manage them. |

**Department coverage:** leadership (1, 7), product and programs (1, 2, 5, 6, 7), systems (1, 3), mechanical and electrical (2, 3, 5; CAD unaffected), firmware (3, 4), perception/ML (1, 6), cloud/apps (1, 6), test (4).

---

## Case study

### How a 38-person drone hardware and software team could win back 18 to 57 hours a week with KeilHQ (expected about 37) by keeping design decisions, test findings and field issues in one place

### Snapshot

| | |
|---|---|
| Company | Vyomik Robotics (fictional), inspection drones and analytics, Series A, 85 employees |
| Team in scope | 38 across product, systems, mechanical, electrical, firmware, perception, cloud and test |
| Stack before (replaceable) | Jira and Notion, $748.60 a month |
| Kept | Onshape, Altium 365, BOM sheet, GitHub, W&B, Google Workspace, Slack, Zoom, WhatsApp |
| KeilHQ modules | Spaces, tasks with dependencies, GitHub sync, Motion, Meetings, Mailbox, CRM custom databases, Forms, search, AI assistant |
| Rollout | 10 weeks, gate at week 6 |
| Modeled result | 18 / 37 / 57 hours a week (low / expected / high); tool spend up $201 to $570 a month |

### Situation

Vyomik builds inspection drones for solar farms and power lines. One airframe is in the field with 9 customers; the next is heading into DVT. Its 38-person product and development team covers six disciplines. Mechanical and electrical engineers live in Onshape and Altium. Firmware, perception and cloud engineers live in GitHub. Every week the team flies a test day, holds two design reviews, and talks to about 40 suppliers.

The team's tools fit each discipline. The friction is between disciplines. A connector change agreed in a Zoom design review reaches the firmware team when a board arrives on their bench. A test-day finding is written in a Google Doc, then typed again into Jira. A field technician's photo of a dock fault sits in a WhatsApp group until the hardware PM collects the week's issues on Friday.

### Challenge

**The firmware lead.** Arvind (illustrative) learns in bring-up that the dock controller's UART moved to a different header. The change was agreed in last Tuesday's design review. The only record is a line in a Slack thread. He loses a day and a half, and the next board spin waits on it. Microsoft's 2025 survey found 31% of hardware and software teams lack a shared system for requirements, tasks and test traceability; Vyomik is one of them.

**The test lead.** Farah (illustrative) spends Thursday afternoon writing the test report and Friday morning retyping its 12 findings as Jira tickets with links back to the logs. Across four test engineers that is about 14 hours a week.

**The NPI program manager.** Kiran (illustrative) tracks lead times for motors, batteries and PCB assembly. Updates arrive in his inbox and in the mechanical and electrical leads' inboxes. Before each build-readiness review he spends an afternoon reconciling them into the BOM sheet.

Across the team, the modeled cost of these handoffs is about 125 hours a week (Appendix A). The larger risk is not modeled: a late interface change that forces a board re-spin costs 5-7 weeks.

### Solution

**Spaces.** One space per program (current airframe, next airframe, cloud platform) rather than per discipline, so a hardware change and the firmware task it affects sit together. Discipline leads are space admins; engineers are managers so they create tasks directly.

**Decisions and changes.** Design reviews and hardware-firmware syncs held on Google Meet are recorded in the browser; supplier calls on Zoom are uploaded as files when they matter. The host approves proposed tasks in the review drawer. A hardware change becomes a task that blocks the affected firmware task. The systems engineer keeps the interface control document as a Motion page linked from every change task.

**Tests.** A Motion template for test reports, with links to the logs in Drive. The test-day debrief is recorded, and the proposed tasks become findings with owners.

**Suppliers.** The NPI manager and the two leads connect their Gmail inboxes. A CRM "Suppliers" database holds each supplier with part family, lead time and contact; supplier threads attach to the record and follow-ups are tasks.

**Field issues.** A form for technicians (site, unit serial, symptom, photos) writes into a "Field issues" database. The hardware PM triages records into tasks in the right program space.

**Code.** Firmware and cloud repos are linked to their program spaces; PRs that name the task move it.

**What does not change.** CAD, PCB design, the BOM sheet, W&B, Slack and WhatsApp stay. KeilHQ links to CAD and BOM files; it does not manage revisions.

### Rollout

| Week | Step | Owner |
|---|---|---|
| 0 | Baseline survey; list recurring meetings; agree gate criteria | CTO, NPI manager |
| 1 | Spaces, roles, GitHub links; security answer on hosting region for customers | Systems engineer |
| 1-2 | Move the interface control document, active PRDs and the last 10 test reports into Motion by hand; export the Notion archive as files; cancel Notion | PMs, systems engineer |
| 2 | Suppliers and Field issues databases, the field form; connect three Gmail inboxes | NPI manager, hardware PM |
| 2-6 | Record design reviews, HW-FW syncs, debriefs and planning (about 5 a week, inside the pool) | Discipline leads |
| 6 | **Gate:** (a) 70% weekly use of search or docs; (b) firmware and cloud accept due-date planning; (c) the phone-form fix is shipped or the laptop workaround is accepted | CTO, Head of Product |
| 6-10 | Move hardware boards first (they already plan by milestones), then firmware and cloud; open Jira issues copied by a token script; cancel Jira | NPI manager, firmware lead |

**Champions:** the NPI program manager and the test lead. **Resistance:** mechanical engineers, who see any tool outside CAD as overhead. The plan asks them for two things only: record the design review and own the change tasks it proposes.

### Results (modeled)

| Metric | Before | After (expected) | Range | Assumption |
|---|---|---|---|---|
| Context search | 76 h/week | 53.2 h/week | 41.8 to 64.6 | A3 |
| Review and debrief follow-ups | 4.6 h/week | 3.5 h/week | 2.0 to 3.8 | A4 |
| Confirming cross-discipline changes | 20 h/week | 15 h/week | 12 to 18 | A5 |
| Test reports to findings | 14 h/week | 9.8 h/week | 7.7 to 11.9 | A6 |
| Supplier follow-up reconciliation | 6 h/week | 3.9 h/week | 3.0 to 4.8 | A7 |
| Field issue collation | 4 h/week | 2.2 h/week | 1.6 to 3.2 | A8 |
| **Total recovered** | | **37 h/week** | **18 to 57** | Sum |
| Decision-to-task lag for recorded reviews | Days, if ever | Same day | | A9 |
| Tool spend (in scope) | $748.60/month | $950/month | $950 to $1,318.60 | A10 |

Thirty-seven hours a week is about one hour per person. At a loaded $28 an hour (A1) that is about $47,700 a year of capacity, against a net tool increase of about $2,400 a year and a one-time setup cost of about $5,600. At a US rate of $98 an hour the same hours are worth about $167,000. Payback in the expected case comes in about the fourth month, allowing for a six-week learning dip.

The number that matters more is not in the table. If one avoided late interface change saves one board re-spin a year, that is 5-7 weeks of schedule. The study does not count it because the link from a recorded decision to an avoided re-spin cannot be shown in advance.

**By role.** Firmware sees hardware changes as blockers on its own board. Test engineers stop retyping findings. The NPI manager reconciles lead times from supplier records. PMs draft milestone reports from linked work. Mechanical and electrical engineers spend most of their day in CAD, as before.

### What stays outside KeilHQ, and open gaps

- **CAD, PCB, BOM and change control** in Onshape, Altium and the BOM sheet. KeilHQ is not a PLM and has no ECO workflow.
- **WhatsApp** for suppliers and field chat; **Slack** for company chat.
- **Zoom desktop calls**, captured only by uploading the recording.
- **Large logs and datasets** in Drive, linked from Motion.
- **Gaps that matter here:** forms blocked on phones (a fix is a small route allowlist change), no native mobile app, GitHub only (no GitLab), Gmail and Zoho only (no Outlook mail), no sprint estimates, no SSO, database region undocumented.

### What they could use instead

| Option | Fit | Weakness |
|---|---|---|
| Status quo (Jira + Notion + Sheets) | No change cost | Every handoff above stays |
| Jira + Confluence + a PLM (BOM and ECO tool) | Formal change control and BOM history | PLM adds cost and seats; design-review decisions and field issues still need wiring |
| KeilHQ alongside CAD and the BOM sheet | Decisions, tests, suppliers, field issues and tasks in one program space | No BOM or ECO; phone access gap |

A team heading into regulated production (aerospace certification, defence qualification) needs a PLM with formal change control. KeilHQ can sit next to it as the coordination layer, but should not be sold as a replacement.

### Value proposition

**For deeptech teams that build hardware and software together, KeilHQ keeps design-review decisions, test findings, supplier follow-ups and field issues in the same program space as the firmware and cloud tasks they affect, so a change agreed on Tuesday reaches every discipline on Tuesday.**

- **Decisions that leave a trail.** Recorded reviews produce a written summary and approved tasks with owners.
- **Changes that block the right work.** A hardware change is a task that blocks the firmware task it affects.
- **Tests and field issues as work.** Findings and field reports become tasks linked to their evidence.
- **Suppliers tracked where the work is.** Supplier email threads attach to supplier records with follow-up tasks.

**Good fit:** 15-60 person hardware-plus-software teams on GitHub and Google Workspace, before they need a full PLM.
**Poor fit today:** teams on GitLab or Outlook, teams that need formal ECO and BOM control, teams whose field staff work only on phones (until the form fix and a mobile app ship).

---

## Appendix A: Assumptions and calculations

**A1. Rates.** Bengaluru hardware, firmware and ML engineers: average CTC about ₹34 LPA (Instahyre and HireStepX 2026 bands for product companies), loaded x1.25 = ₹42.5 lakh, at ₹88/$ = about $48,300, over 1,700 hours = **$28/hour**. US comparison: $98/hour (DORA 2026 ROI example, $176,000 fully loaded over 1,800 hours). 46 working weeks a year.

**A2. Cases.** Low = Phase 1 only (docs, meetings, suppliers, field form; Jira kept; phone fix not shipped). Expected = Phase 2 plus the phone fix. High = expected plus a raised meeting limit.

**A3. Search.** 38 x 2.0 h/week of internal-context search (Stack Overflow 2026: 75% spend 5+ hours searching; 2 hours assumed addressable). Reduction 15% / 30% / 45%. Saved: 11.4 / 22.8 / 34.2 h/week.

**A4. Follow-ups.** 11 meetings x 25 min = 4.6 h/week. Pool 38 x 30 min = 19 h/month, about 5 meetings of 50 minutes a week. Low: 5 x 25 x 40% = 0.8 h. Expected: 5 x 25 x 55% = 1.1 h. High: 9 x 25 x 70% = 2.6 h.

**A5. Change confirmation.** 20 engineers (5 ME, 4 EE, 6 firmware, 1 systems, 4 test) x 1 h/week. Reduction 10% / 25% / 40%. Saved: 2.0 / 5.0 / 8.0 h/week.

**A6. Test reports.** 4 x 3 h + 2 h triage = 14 h/week. Reduction 15% / 30% / 45%. Saved: 2.1 / 4.2 / 6.3 h/week.

**A7. Suppliers.** 3 x 2 h = 6 h/week. Reduction 20% / 35% / 50%. Saved: 1.2 / 2.1 / 3.0 h/week.

**A8. Field issues.** 4 h/week. Reduction 20% (laptop workaround) / 45% / 60%. Saved: 0.8 / 1.8 / 2.4 h/week.

**Totals:** 18.3 / 37.0 / 56.5 h/week; 842 / 1,702 / 2,599 hours a year. At $28: $23,580 / $47,660 / $72,770. At $98: $82,520 / $166,800 / $254,700. Baseline cost of the handoffs: 124.6 h/week.

**A9. Lag.** Before: decisions written down days later or not at all (assumed from the profile). After: summary and approved tasks the same day for recorded meetings.

**A10. Tool spend.** KeilHQ 38 x $25 = $950/month. Low: Notion cancelled (-$380), Jira kept: net +$570/month (+$6,840/year); in-scope spend $1,318.60. Expected and high: Jira also cancelled (-$368.60): net +$201.40/month (+$2,417/year); in-scope spend $950. Raised meeting limit: not priced, excluded.

**A11. One-time.** Low 120 h ($3,360); expected and high 200 h ($5,600), covering setup, document moves, training (38 x 2 h) and the Jira copy.

**A12. Net annual capacity value** (value minus net tool cost): $16,740 / $45,240 / $70,360. Payback: about month 4 (expected), month 5 (low), assuming a six-week dip.

## Appendix B: Feature sources

See the table in Phase 2 and the full truth sheet in `b2b-saas-product-engineering-team.md`. Additional paths checked for this study: `frontend/src/lib/device-detection.ts`, `frontend/src/components/MobileBlocker.tsx`, `frontend/src/App.tsx` (form routes inside `MobileBlocker`), `backend/src/config/index.ts`, `docs/integrations-and-storage/microsoft-office-365.mdx`, `frontend/src/components/motion/meeting/MotionMeetingPage.tsx`.

## Appendix C: Research sources (checked December 2026)

- Nasscom-Zinnov, India's Tech Start-up Report 2025 (published February 2026); Hindu BusinessLine coverage (25 Feb 2026); IBEF deeptech summary (20 Nov 2026).
- Mint, "Can NITI Aayog clear the bottlenecks holding back India's deep-tech startups?" (2 Sep 2026).
- Microsoft, Signals Report: The impact of AI on product design and engineering (July 2025; 120 respondents; vendor).
- Accuris / Fuld & Company, The Cost of Inaction (March 2026 survey of 439 professionals; vendor-commissioned).
- Tech-Clarity, PLM-MES Integration eBook (2026; vendor-sponsored).
- Tacton, State of Manufacturing 2026 (vendor).
- Atlassian, State of Developer Experience 2026; Stack Overflow Developer Survey 2026 (as cited in the B2B SaaS study).
- DORA, ROI of AI-assisted Software Development (2026) for the US rate.
- Instahyre (May 2026) and HireStepX (July 2026) salary reports.
- Jira, Notion and Slack list prices as cited in the B2B SaaS study.
