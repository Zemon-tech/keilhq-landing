# Case Study: The Product and Development Team at a B2B Agritech Company

> **Illustrative scenario.** "Mittisense" and every person in it are fictional. The profile is a composite built from 2025-2026 public reports on Indian agritech, field studies of digital agriculture services, and salary and pricing data (Appendix C). It is not a real KeilHQ customer, and no company or person named in the sources has used or endorsed KeilHQ. Hours and dollars are modeled from stated assumptions (Appendix A).
>
> Companion studies: `b2b-saas-product-engineering-team.md` (full KeilHQ product truth sheet), `deeptech-hardware-product-development-team.md`, `healthtech-product-development-team.md`, and `sector-comparison-saas-deeptech-agritech-healthtech.md`.

---

## 0. Working notes

### Phase 0: Scope

- **Team type:** the product and development team of a B2B agritech company. Chosen example: a field-force, crop-advisory and traceability platform sold to agri-input companies (seed and crop protection) and to food processors that run contract-farming programs. Farmers use it free through their buyer's program; the enterprise pays.
- **Purpose:** product validation and value proposition.
- **Path:** hypothetical, kept in `docs/plans/`.
- **Framing up front:** the field app, the farmer WhatsApp bot, the satellite models and the client support desk stay where they are. KeilHQ's fit is how the product team hears from the field (in several Indian languages), turns that into work, and gets a seasonal release out on time. The biggest limits are on phones: KeilHQ has no mobile app today, and its public forms currently show a desktop-only screen on phones.

### What these teams actually do (2025-2026 sources)

- **Funding is tight and buyers are enterprises.** Inc42 counted $202M raised by Indian agritech start-ups across 36 deals in 2025, down about 25% from 2024. The CII and Impact Investors Council AgTIVE 3.0 report (December 2026) puts disclosed funding at $323M in 2025, down 45% from 2023, with deals falling from 170 to 110. Investors quoted by Inc42 expect enterprises and governments, not farmers, to be the paying buyers. Teams are lean and cost-sensitive.
- **Reach is the hard part.** FICCI's December 2025 paper counts over 3,000 agtech ventures reaching under 15% of India's 146 million farmers. It finds "phygital" models (digital tools plus field agents, agri-retailers and FPOs) work best for last-mile adoption.
- **Field channels are WhatsApp, phone and field agents.** The Gates Foundation's AIEP technical paper (November 2025) found WhatsApp lowered adoption barriers, but phone lines were needed for women and older farmers. A CGIAR WhatsApp chatbot pilot in Odisha found 97.4% of farmers owned smartphones and 83.8% had mobile internet, yet few used voice notes. Digital Green moved its Farmer.Chat service from WhatsApp to its own app to control the experience and collect in-app feedback.
- **Language is a product risk.** The AIEP paper documents speech and translation errors on farm terms: Hindi "dhaan" (paddy) confused with "dhan" (money), and "mushroom" heard as "machchharon" (mosquitoes). Lower-resource languages such as Bhojpuri remain hard.
- **Connectivity is uneven.** Field researchers on the SAATHI project (2025) found sites with "good 4G on paper" timed out in practice. Farmers in the Farmer.Chat study asked for offline mode.
- **Seasons set the release calendar.** Kharif sowing starts with the monsoon in June; rabi in October-November. Advisory content, crop calendars and field-app changes must be in field officers' hands before sowing, so product teams work to two hard deadlines a year.
- **Farmer data is personal data.** India's DPDP Rules were notified on 13 November 2025; most obligations, including security safeguards and 72-hour breach reporting, apply from 13 May 2027.

### Phase 1: Team profile

**Company (assumed)**

| Field | Value |
|---|---|
| Name | Mittisense (fictional), Pune |
| Product | Android field app (offline-first) for client field officers; farmer advisory over WhatsApp and IVR in Hindi, Marathi, Telugu, Kannada and Gujarati; satellite crop-health monitoring; traceability reports for buyers |
| Customers | 18 enterprises: 7 seed and crop-protection companies, 6 food processors with contract-farming programs, 5 FPO federations and agri-lenders |
| Scale | About 2.1 lakh farmers enrolled through client programs; about 1,500 client field officers on the app; 7 states |
| Stage | Series A, about ₹28 crore ARR (about $3.2M), 70 employees |
| Pressure | Ship kharif and rabi releases on time, renew clients after each season, prove yield and input-use outcomes, stay frugal |

**Company headcount (70):** product and development 28, field program managers and implementation 22, sales 8, advisory operations (agronomists answering farmer queries) 6, G&A 6.

**Product and development team (28)**

| Function | Roles | Headcount |
|---|---|---|
| Leadership | CPO (co-founder) | 1 |
| Product | 3 PMs (field app, farmer channels, data and insights) | 3 |
| Design and research | 1 product designer, 1 UX researcher | 2 |
| Product agronomy | 3 product agronomists (advisory logic, crop content, validation) | 3 |
| Android | 5 | 5 |
| Backend | 6 | 6 |
| Data and remote sensing | 4 | 4 |
| QA | 3 (device lab, field testing) | 3 |
| DevOps | 1 | 1 |
| **Total** | | **28** |

**Roles (summary)**

| Role | Daily work | Tools | Biggest friction | Attitude |
|---|---|---|---|---|
| PMs | Client requests, field feedback, specs, release plans | Jira, Google Docs, Sheets, Gmail, WhatsApp | Collating feedback from WhatsApp groups and calls | Positive |
| UX researcher | Farmer and field-officer interviews, usability tests in villages | Phone recorder, Google Docs | Translating and writing up interviews in Marathi, Telugu and Hindi | Champion |
| Product agronomists | Crop advisories, rule logic, validating model outputs | Sheets, Docs, KoboToolbox (field trials) | Same questions from engineers every season | Positive |
| Android engineers | Offline sync, low-end devices, releases | GitHub, Jira, Firebase Crashlytics | Bug reports with no app version or device | Neutral |
| Backend and data | APIs, WhatsApp bot, satellite pipelines | GitHub, Jira, cloud console | Spec changes arrive in WhatsApp forwards | Neutral |
| QA | Device matrix, field test rounds | Jira, Sheets | Chasing repro steps from field staff | Champion |

**Workload (assumed)**

- Two hard releases a year (kharif build frozen by mid-May, rabi build by mid-September) plus monthly minor releases.
- 7 interviews a week on average (10 in season, 4 off-season), about 40 minutes each, mostly in regional languages.
- 60-90 field feedback items a week in season from 22 field program managers and client teams, via WhatsApp groups and calls.
- About 25 client change requests a month across 18 clients, by email and WhatsApp.
- About 1,200 advisory content items per season across 5 languages, reviewed by agronomists.

**Operations (field to release)**

1. Field program managers and client field officers report issues and ideas in WhatsApp groups or by phone.
2. A PM collates them weekly into a Sheet, asks follow-up questions, and creates Jira tickets.
3. The UX researcher and agronomists run interviews; notes are written up in English by hand.
4. PMs write specs in Google Docs; agronomists write advisory rules and content in Sheets.
5. Engineers build in GitHub and Jira; QA tests on a device lab and in two field rounds before a seasonal release.
6. Client requests arrive by email and WhatsApp to CS, who forward them to PMs.
7. Release notes and training material go to field program managers, who train client field officers.

Handoffs where information is retyped or lost: WhatsApp to the Sheet to Jira, interview audio to English notes, client email to PM Sheet, Docs specs to Jira.

**Current tool stack (P&D-relevant, monthly list prices)**

| Tool | Use | Users | Monthly cost | Fate |
|---|---|---|---|---|
| Jira Software Standard | Backlog, releases, bugs | 28 | 28 x $9.70 = $271.60 | Replaced in Phase 2 |
| Google Workspace (Docs, Sheets, Meet, Gmail, Chat) | Specs, content, email, internal chat | 70 | Not modeled | Kept |
| WhatsApp groups | Field and client communication | Everyone | Free | Kept |
| KoboToolbox | Field trial surveys | Agronomy | Free tier | Kept |
| Freshdesk | Client support tickets | CS | Not modeled | Kept |
| GitHub, Firebase Crashlytics, Figma | Engineering and design | Engineers, design | Not modeled | Kept |

No meeting recorder is in use: the English-first notetakers the team tried handled Marathi and Telugu poorly (assumed). Replaceable spend: $271.60 a month. KeilHQ will add cost.

**Constraints:** small tool budget; farmer names, phone numbers and land details are personal data under DPDP; field staff work mostly on phones; connectivity in villages is unreliable.

### Phase 2: Product truth sheet (segment-specific rows; shared rows are in the B2B SaaS study)

| Feature | What it does | Source | Limits for this team |
|---|---|---|---|
| Transcription in Indian languages | Sarvam Saaras v3 batch transcription with diarization; language detection and code-switching across English and 22 Indian languages | `backend/src/services/transcription/sarvam.provider.ts` (`mode: "transcribe"`); `docs/product/features/meetings/recording-and-transcription.mdx` | The transcript is in the spoken language; it is not translated (`mode: "transcribe"`). The language of the AI summary is not specified in code; check in a pilot. Farm terms need human review. |
| Audio and video upload | Upload a recording to Meetings for transcription, summary and task proposals | `frontend/src/components/motion/meeting/MotionMeetingPage.tsx` (`accept="audio/*,video/*"`) | Upload from a laptop; the web app blocks phones. |
| Meeting quota | Teams plan: 30 recording minutes per seat per month, pooled (28 seats = 14 h/month) | `backend/src/types/billing.ts` | 7 interviews a week need about 20 h a month. |
| Forms into CRM databases | Public-link forms writing into a custom database | `docs/core-features/crm/forms.mdx` | **On phones, form links currently show the desktop-only screen**: `/f/` and `/forms/` routes sit inside `MobileBlocker` and are not in `isPublicOrSharedRoute` (`frontend/src/App.tsx`, `frontend/src/lib/device-detection.ts`). No offline submission. |
| Mobile | No native app; spec only | `frontend/src/components/MobileBlocker.tsx`; `docs/mobile-app/mobile-app-spec.mdx` | Field staff cannot use KeilHQ on phones today. |
| WhatsApp Business Cloud API (CRM) | Inbound messages to a business number create or update CRM leads and threads | `docs/integrations-and-storage/crm-integrations.mdx` | Built for leads. Does not read WhatsApp groups. Voice-note transcription from WhatsApp is not documented. |
| Mailbox | Gmail and Zoho accounts linked to CRM records | `docs/product/features/mailbox/overview.mdx` | |
| CRM custom databases | "Field feedback" and "Client programs" databases, record Tasks tab | `docs/core-features/crm/overview.mdx`, `record-detail.mdx` | No Freshdesk or KoboToolbox integration. |
| Tasks, dependencies, approvals | Release space with dependencies; member-created tasks go to approval | `docs/core-features/projects/rbac.mdx`; schema `task_dependencies` | No sprint estimates; no Gantt. |
| GitHub sync, Motion, search, AI assistant | As in the B2B SaaS study | See `b2b-saas-product-engineering-team.md` | Chat messages are not in global search. |

### Phase 3: Pain-to-feature mapping

| # | Pain | Where | Cost (profile) | KeilHQ feature | How the flow changes | Residual gap |
|---|---|---|---|---|---|---|
| 1 | Interviews in Marathi, Telugu and Hindi are written up in English by hand. | UX researcher, agronomists, PMs | 7 x 1.5 h = 10.5 h/week | Audio upload, Sarvam transcription with diarization, AI summary, Motion research pages | The researcher uploads the phone recording; the transcript and summary appear; she corrects farm terms, adds an English synthesis and links it to the feature it informs. | No translation; farm-term errors; the 14 h/month pool covers about 5 interviews a week. |
| 2 | Field feedback arrives in WhatsApp groups and calls; PMs collate it weekly and QA chases repro steps. | 3 PMs, QA | 3 x 3 h + 3 h = 12 h/week | Form with required fields (client, district, app version, device, crop, screenshot) into a "Field feedback" database; triage board; linked tasks | Field program managers submit a form instead of a WhatsApp message; the weekly goalie triages records into tasks. | Phones blocked until the allowlist fix; no offline; WhatsApp groups stay for conversation. |
| 3 | Seasonal release coordination across app, backend, content and client configuration is run in meetings and Sheets. | CPO, PMs, QA lead, agronomy lead | 6 h/week (average; peaks April-May) | Release space with dependencies and due-date windows; content review tasks with approval; AI digest | Each client configuration and content batch is a task with dependencies to app and backend work; the digest shows what blocks the release. | No Gantt; no estimates. |
| 4 | Client change requests arrive by email and WhatsApp, are forwarded to PMs and tracked in a Sheet. | 3 PMs | 3 x 2 h = 6 h/week | Mailbox (Gmail) linked to a "Client programs" database; requests as records with linked tasks | Client threads attach to the client record; PMs see open requests per client before renewal calls. | WhatsApp requests still retyped. |
| 5 | Specs, advisory rules and past decisions are spread across Docs, Sheets and WhatsApp. | All 28 | 28 x 1.5 h = 42 h/week | Motion pages per product area, linked to tasks; search; AI assistant | Engineers find the advisory rule and the agronomist's note behind it from the task. | Sheets with content stay in Drive (linked); chat not searchable. |
| 6 | Engineers update Jira and paste PR links by hand. | 19 engineers, QA, DevOps | 19 x 0.75 h = 14.25 h/week | GitHub sync | PRs that name the task move it. | GitHub only. |
| 7 | Farmer personal data in feedback and recordings. | Everyone | Risk | **Policy, not a feature.** | Forms ask for a farmer ID, never name or phone; interview consent covers recording. | No automatic redaction in KeilHQ. |
| 8 | Field officers' app training and support. | Field program managers | n/a | Unaffected. | Stays in WhatsApp, Freshdesk and in-person training. | |

**Department coverage:** CPO and PMs (2, 3, 4, 5), design and research (1, 5), product agronomy (1, 3, 5), Android, backend, data (5, 6), QA (2, 3, 6), DevOps (6). Field program managers submit feedback (2) and are otherwise unaffected.

---

## Case study

### How a 28-person agritech product team could win back 12 to 44 hours a week with KeilHQ (expected about 28) by hearing the field in its own languages

### Snapshot

| | |
|---|---|
| Company | Mittisense (fictional), field-force and advisory platform, Series A, 70 employees |
| Team in scope | 28: CPO, 3 PMs, designer, UX researcher, 3 product agronomists, 19 engineers and QA |
| Stack before (replaceable) | Jira, $271.60 a month |
| Kept | Google Workspace, WhatsApp, KoboToolbox, Freshdesk, GitHub, Crashlytics, Figma |
| KeilHQ modules | Meetings (upload and transcription), Motion, Forms and CRM databases, Mailbox, tasks with dependencies, GitHub sync, search, AI assistant |
| Rollout | 8 weeks, timed for the off-season (October-December or July-August) |
| Modeled result | 12 / 28 / 44 hours a week (low / expected / high); tool spend up $428 to $700 a month |

### Situation

Mittisense runs advisory and field-force programs for 18 agribusinesses across 7 states. About 1,500 client field officers use its Android app, and 2.1 lakh farmers receive advice over WhatsApp and IVR in five languages. The 28-person product team ships two releases a year that cannot slip: the kharif build must be on field officers' phones before the monsoon, the rabi build before the October sowing.

Most of what the team needs to know comes from the field, and most of the field speaks Marathi, Telugu, Hindi, Kannada or Gujarati. It arrives as WhatsApp messages, voice calls and interview recordings. The team's tools are English-first and desktop-first.

### Challenge

**The UX researcher.** Pooja (illustrative) runs about seven farmer and field-officer interviews a week in season. Each 40-minute Marathi or Telugu recording takes her about 90 minutes to listen to, translate in her head and write up in English. Insights reach PMs a week after the field visit.

**The field-app PM.** Rahul (illustrative) spends Monday morning in four WhatsApp groups, copying 60-90 messages into a Sheet, then calling field program managers to ask which app version and phone model they meant. QA gets bug tickets without repro steps and asks again.

**The CPO in April.** Release readiness for kharif lives in a Sheet, a Jira board and two weekly meetings. Content from the agronomists, client configuration for 18 programs and app changes depend on each other, and the dependencies live in people's heads.

Across the team, the modeled cost of these handoffs is about 91 hours a week (Appendix A). The business cost of a slipped kharif release is a season of weaker results for a client deciding whether to renew.

### Solution

**Hearing the field.** The researcher and agronomists upload interview recordings from their laptops to KeilHQ Meetings. Sarvam transcribes them in the spoken language, separates speakers and handles code-switching between English and the regional language. The AI summary and the transcript sit on a Motion research page that the researcher corrects (farm terms first) and links to the features it informs. Interviews are recorded only with consent, and farmers are identified by program ID, not by name.

**Field feedback as records.** A "Field feedback" form requires client, district, app version, device, crop and a screenshot, and writes into a CRM database with a triage board. The weekly product goalie turns records into tasks in the right space. Field program managers use it from laptops until form links work on phones (the fix is to add the form routes to the mobile allowlist).

**Seasonal release.** A "Kharif 2027" space holds app, backend, content and client-configuration tasks with dependencies. Agronomists create content-batch tasks as members; they go to a PM for approval, which doubles as the content sign-off. The CPO asks the AI assistant for a weekly "what blocks the release" digest.

**Clients.** PMs connect their Gmail inboxes. A "Client programs" database holds each client with crops, states and renewal month; email threads attach to the record and open requests show before each renewal call.

**Code.** Repos linked to spaces; PRs that name the task move it.

**What does not change.** WhatsApp stays the way the field talks. KoboToolbox stays for field trials, Freshdesk for client tickets, Google Workspace for content Sheets.

### Rollout

| Week | Step | Owner |
|---|---|---|
| 0 | Pick the off-season window; baseline survey; consent wording for recorded interviews; DPDP rule for KeilHQ (no farmer names or phone numbers) | CPO, UX researcher |
| 1 | Spaces, roles, GitHub links; Field feedback and Client programs databases; form | Field-app PM |
| 1-2 | Move active specs and advisory-rule notes into Motion; link content Sheets | PMs, agronomists |
| 2-6 | Upload interviews (about 5 a week, inside the 14 h pool); field program managers trial the form from laptops | UX researcher, field PMs |
| 6 | **Gate:** (a) transcription quality on farm terms is acceptable after correction; (b) phone-form fix shipped or laptop flow accepted; (c) engineers accept due-date planning | CPO |
| 6-8 | Move the backlog from Jira (token script); set up the next seasonal release space; cancel Jira | QA lead, backend lead |

**Champions:** the UX researcher and the QA lead. **Resistance:** field program managers, who live in WhatsApp and see the form as extra work. The plan keeps WhatsApp for conversation and asks for the form only for bugs and feature requests, with a promise that form submissions get an answer within the week.

### Results (modeled)

| Metric | Before | After (expected) | Range | Assumption |
|---|---|---|---|---|
| Interview write-up | 10.5 h/week | 7.5 h/week | 4.7 to 8.6 | A3 |
| Field feedback collation and repro chasing | 12 h/week | 7.8 h/week | 6.0 to 10.2 | A4 |
| Release coordination | 6 h/week | 4.2 h/week | 3.3 to 5.4 | A5 |
| Client request tracking | 6 h/week | 3.9 h/week | 3.0 to 4.8 | A6 |
| Context search | 42 h/week | 29.4 h/week | 23.1 to 35.7 | A7 |
| Ticket upkeep | 14.25 h/week | 9.95 h/week | 7.15 to 14.25 | A8 |
| **Total recovered** | | **28 h/week** | **12 to 44** | Sum |
| Interview-to-insight lag | About a week | 1-2 days | | A9 |
| Field reports with app version and device | About 40% | 85-95% | | A10 |
| Tool spend (in scope) | $271.60/month | $700/month | $700 to $971.60 | A11 |

Twenty-eight hours a week is about one hour per person. At a loaded $20 an hour (A1), that is about $25,800 a year of capacity against a net tool increase of about $5,100 a year and about $3,200 of setup. Payback in the expected case is around the fifth month. **In the low case the return is close to zero** (about $2,500 a year of net capacity, roughly the setup cost), because Pune salaries are lower, the replaced tool is cheap, and phone access limits the field side. The break-even rate for the low case is about $15.50 an hour.

The case for KeilHQ here rests less on hours than on two things the table shows as lags: interview insights reach PMs in a day or two instead of a week, and field bugs arrive with the data QA needs. Both matter most in the six weeks before a seasonal freeze.

**By role.** The researcher corrects a transcript instead of writing from audio. PMs triage records instead of copying WhatsApp messages. QA gets repro data up front. Agronomists sign off content as task approvals. Engineers find the advisory rule behind a task. Field program managers fill one form for bugs and keep WhatsApp for everything else.

### What stays outside KeilHQ, and open gaps

- **WhatsApp** for field and client conversation; KeilHQ does not read groups.
- **KoboToolbox, Freshdesk, Google Sheets** for trials, client tickets and content.
- **Phones:** no native app, and form links currently blocked on phones. This is the biggest gap for an agritech team.
- **Translation:** transcripts are not translated; summary language needs checking.
- **Quota:** 14 recording hours a month for 28 seats; a raised limit has no published price.
- **No offline mode, no estimates, no SSO.**

### What they could use instead

| Option | Fit | Weakness |
|---|---|---|
| Status quo (Jira, Docs, WhatsApp) | Cheapest | Manual translation and collation stay |
| Jira plus a general notetaker | Familiar | English-first notetakers struggle with Marathi and Telugu; feedback intake unchanged |
| Linear or Jira with a WhatsApp-to-ticket bot | Faster intake from the field | No interview transcription; adds a bot to maintain |
| KeilHQ | Indian-language transcription, feedback records, release dependencies and code status in one place | No phone access today; adds cost |

### Value proposition

**For agritech product teams whose users speak Marathi, Telugu, Hindi and other Indian languages, KeilHQ turns field interviews and field reports into searchable, linked work, so what a farmer said in a village reaches the backlog in days, not weeks, and the seasonal release ships with its dependencies visible.**

- **Hear the field in its language.** Upload an interview; get a diarized transcript in the spoken language and a summary to correct.
- **Field reports with the facts QA needs.** Required fields for client, version, device and crop.
- **Seasonal releases with visible dependencies.** Content, configuration and code tasks linked in one release space.
- **Client requests next to the client.** Email threads and open requests on the client record before renewal.

**Good fit:** 15-40 person agritech product teams that do regular field research in Indian languages and sell to enterprises.
**Poor fit today:** teams whose product feedback must be captured on phones in the field or offline, or that need translation into English as part of the tool.

---

## Appendix A: Assumptions and calculations

**A1. Rate.** Pune product-company CTC averaging about ₹24 LPA across this mix (Instahyre 2026 mid-tier product bands; agritech pays below SaaS, assumed), loaded x1.25 = ₹30 lakh, at ₹88/$ = about $34,100, over 1,700 hours = **$20/hour**. 46 working weeks.

**A2. Cases.** Low = Phase 1 (interviews, docs, forms from laptops; Jira kept). Expected = Phase 2 plus the phone-form fix. High = expected plus a raised recording limit.

**A3. Interviews.** Baseline 7 x 1.5 h = 10.5 h/week. Pool 28 x 30 min = 14 h/month, about 5 interviews of 40 minutes a week. Low: 5 x 1.5 x 25% = 1.9 h. Expected: 5 x 1.5 x 40% = 3.0 h. High: 7 x 1.5 x 55% = 5.8 h.

**A4. Field feedback.** 3 PMs x 3 h + QA 3 h = 12 h/week. Reduction 15% / 35% / 50%. Saved: 1.8 / 4.2 / 6.0 h/week.

**A5. Release coordination.** 6 h/week. Reduction 10% / 30% / 45%. Saved: 0.6 / 1.8 / 2.7.

**A6. Client requests.** 6 h/week. Reduction 20% / 35% / 50%. Saved: 1.2 / 2.1 / 3.0.

**A7. Search.** 28 x 1.5 h/week addressable. Reduction 15% / 30% / 45%. Saved: 6.3 / 12.6 / 18.9.

**A8. Ticket upkeep.** 19 x 0.75 h = 14.25 h/week. Reduction 0% / 30% / 50%. Saved: 0 / 4.3 / 7.1.

**Totals:** 11.8 / 28.0 / 43.5 h/week; 543 / 1,288 / 2,001 hours a year; at $20: $10,860 / $25,760 / $40,020. Baseline: 90.75 h/week.

**A9. Interview lag.** Before: write-up the week after the field visit (assumed). After: transcript the same day; correction in 1-2 days.

**A10. Field report completeness.** Before: about 40% of WhatsApp reports carry app version and device (assumed). After: required fields; 85-95% allows for reports still taken by phone.

**A11. Tool spend.** KeilHQ 28 x $25 = $700/month. Low: Jira kept, net +$700/month (+$8,400/year), in-scope spend $971.60. Expected and high: Jira cancelled, net +$428.40/month (+$5,141/year), in-scope spend $700.

**A12. Net annual capacity value:** $2,460 / $20,620 / $34,880. One-time: low 100 h ($2,000), expected and high 160 h ($3,200). Payback about month 5 (expected); about one year (low).

## Appendix B: Feature sources

See Phase 2 and `b2b-saas-product-engineering-team.md`. Additional paths checked: `backend/src/services/transcription/sarvam.provider.ts`, `frontend/src/components/motion/meeting/MotionMeetingPage.tsx`, `frontend/src/App.tsx`, `frontend/src/lib/device-detection.ts`, `frontend/src/components/MobileBlocker.tsx`, `docs/integrations-and-storage/crm-integrations.mdx`, `docs/mobile-app/mobile-app-spec.mdx`.

## Appendix C: Research sources (checked December 2026)

- Inc42, "Funding Winter Continues For Indian Agritech Startups" (22 Jan 2026) and Indian Agritech Market Landscape Report 2025 (December 2025).
- CII and Impact Investors Council, AgTIVE 3.0, as reported by Business Standard and Moneycontrol (2 Dec 2026).
- FICCI, "Bridging the farm-tech divide: Lessons from AgTech diffusion in India" (December 2025).
- Gates Foundation et al., "Building AI-based advisory services for smallholder farmers: Technical learnings from the AIEP Initiative" (arXiv, November 2025).
- Digital Green, 2025 Annual Report; Farmer.Chat paper (arXiv, 2024).
- CGIAR / IRRI, Report on PaddyMitra Chatbot Pilot Testing (Odisha).
- Jain and Urs, "Making of SAATHI: Lessons from the Field (Part 3)", Gates Open Research (May 2025).
- MeitY, Digital Personal Data Protection Rules 2025 (notified 13 Nov 2025) and enforcement timeline.
- Instahyre, Software Engineer Salary in India 2026.
- Jira list price as cited in the B2B SaaS study.
