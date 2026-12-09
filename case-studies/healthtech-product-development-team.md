# Case Study: The Product and Development Team at a B2B Healthtech Company

> **Illustrative scenario.** "Nivaro Health" and every person in it are fictional. The profile is a composite built from 2025-2026 public sources on India's digital health infrastructure, health-insurance claims, data protection rules, and developer surveys (Appendix C). It is not a real KeilHQ customer, and no company or person named in the sources has used or endorsed KeilHQ. Hours and dollars are modeled from stated assumptions (Appendix A). This study is not legal or compliance advice.
>
> Companion studies: `b2b-saas-product-engineering-team.md` (full KeilHQ product truth sheet), `deeptech-hardware-product-development-team.md`, `agritech-product-development-team.md`, and `sector-comparison-saas-deeptech-agritech-healthtech.md`.

---

## 0. Working notes

### Phase 0: Scope

- **Team type:** the product and development team of a B2B healthtech company that sells software to hospitals. Chosen example: revenue-cycle and claims software for mid-size private hospitals in India (cashless pre-authorization, discharge approval, claim submission and denial management with insurers, TPAs, PM-JAY and NHCX).
- **Why this sub-segment:** it is pure software and B2B, it handles patient data at scale, and it is not a regulated medical device. A team building clinical decision software (software as a medical device) needs a validated quality system; KeilHQ is not one, and the study says so.
- **Path:** hypothetical, kept in `docs/plans/`.
- **Framing up front:** the hard rule is that **no patient data enters KeilHQ**. Tickets, recordings and documents that contain patient names, policy numbers or claim documents stay in the systems already under contract and audit. KeilHQ's fit is the product work around that data: payer-rule knowledge, hospital integration projects, design and planning, and code status.

### What these teams actually do (2025-2026 sources)

- **Claims rules drive the product.** IRDAI requires cashless pre-authorization within one hour and final discharge authorization within three hours (PIB, March 2026). Government data for August 2024-May 2025 showed 86.88% of pre-authorizations within an hour and 13.12% late; 96.69% of discharge approvals within three hours. The industry claims-paid ratio by number was 87.5% in FY2024-25, and deductions come from policy rules such as room-rent caps, proportionate charges, sub-limits and co-payments. One insurer's FY2025-26 transparency report shows 7.95% of health claims repudiated. Each insurer and TPA applies these rules differently, which is the domain knowledge a claims product encodes.
- **Digital rails exist but carry little traffic.** NHCX had about 450 hospitals and 34 insurers and TPAs onboarded by March 2025 (Moneycontrol, November 2025). By May 2026 it was live but "a functional pipe with low flow" (CNBC-TV18). Smaller hospitals face integration costs, limited IT and untrained staff. ICRIER's 2026 study notes more than 90% of linked ABDM health records come from government facilities, and health-tech partners report complex documentation and unstable sandbox APIs. Integration work is a large share of a hospital software team's effort.
- **Hospital IT varies widely.** ICRIER counts 129 HMIS products integrated with ABDM and 14,126 Indian health-tech companies (January 2026). Large chains have mature systems; smaller hospitals remain partly paper-based. Every go-live involves a different HIS, insurer portal mix and billing desk.
- **Data protection deadlines are close.** India's DPDP Rules were notified on 13 November 2025. Most obligations apply from 13 May 2027: reasonable security safeguards including access control, logging and monitoring, log retention of at least one year, contractual safeguards with data processors, and breach reporting to the Board within 72 hours. Deloitte's 2026 healthcare white paper notes cloud and IT providers act as processors with their own liabilities. Every tool a healthtech team adds that touches personal data becomes part of this scope.
- **General developer friction still applies.** Stack Overflow's 2026 survey found 61% of developers say important context lives in people's heads and 75% spend 5+ hours a week searching for answers. In claims software, that context is payer rules held by a few domain experts.

### Phase 1: Team profile

**Company (assumed)**

| Field | Value |
|---|---|
| Name | Nivaro Health (fictional), Bengaluru |
| Product | Revenue-cycle software for hospitals: pre-authorization and discharge workflows, document AI for discharge summaries and bills, insurer and TPA portal integrations, an NHCX connector, PM-JAY claims, denial analytics |
| Customers | About 140 private hospitals (50-300 beds) in 9 states; about 6 go-lives running at any time |
| Stage | Series A, about ₹36 crore ARR (about $4.1M), 96 employees |
| Compliance | DPDP readiness program for May 2027; ISO 27001 certification in progress; hospital security questionnaires on every deal |
| Pressure | Shorten go-lives, cut hospitals' deduction and denial rates, prepare for DPDP, expand into PM-JAY-heavy states |

**Company headcount (96):** product and development 36, implementation and hospital success 30 (6 implementation leads, 24 on-site and remote specialists), claims operations and medical coding service desk 12, sales 10, G&A 8.

**Product and development team (36)**

| Function | Roles | Headcount |
|---|---|---|
| Leadership | CPO | 1 |
| Product | 4 PMs (pre-auth, claims and denials, integrations and NHCX, analytics), 1 product analyst | 5 |
| Domain | 1 clinical product specialist (MBBS), 2 RCM and medical-coding specialists | 3 |
| Design | 2 | 2 |
| Engineering management | 2 EMs | 2 |
| Backend | 8 | 8 |
| Frontend | 4 | 4 |
| Integration engineers | 4 (HIS connectors, insurer and TPA portals, NHCX FHIR) | 4 |
| ML and document AI | 3 | 3 |
| QA | 3 | 3 |
| DevSecOps | 1 | 1 |
| **Total** | | **36** |

Four implementation leads also work daily in the P&D tools, so the KeilHQ seat count is 40.

**Roles (summary)**

| Role | Daily work | Tools | Biggest friction | Attitude |
|---|---|---|---|---|
| PMs | Payer-rule changes, hospital feedback, specs, release plans | Jira, Confluence, Slack, Freshdesk (read), Gmail | Hospital issues arrive with patient screenshots that cannot be shared | Positive |
| Domain specialists | Explain insurer rules, review document-AI outputs, validate denial logic | Confluence, Slack, calls | Answer the same rule questions every week | Champion |
| Integration engineers | HIS connectors, portal scripts, NHCX payloads | GitHub, Postman, Jira, email with hospital IT | Status of 6 go-lives across email and WhatsApp | Positive |
| Implementation leads | Go-live plans, hospital training, escalations | Jira, Sheets, WhatsApp, Freshdesk | Weekly go-live status built by hand | Champion |
| Backend, frontend, ML engineers | Features, document AI, performance | GitHub, Jira, Sentry, Grafana | Finding which insurer rule applies and why | Neutral |
| QA | Test cases per insurer and scheme | Jira, Sheets | Test data must be synthetic; real cases cannot be copied | Neutral |
| DevSecOps | Access, logging, change records, audits | GitHub, cloud console, Confluence (ISMS) | Assembling change evidence for audits and questionnaires | Cautious |

**Workload (assumed)**

- About 25 insurers and TPAs with distinct rules; 3-5 rule or portal changes a month.
- About 6 concurrent hospital go-lives, each 6-10 weeks.
- Two-week sprints; about 50 PRs merged a week.
- Hospital tickets: about 120 a week in Freshdesk; about 15 a week escalate to engineering.
- Meetings with follow-ups: 14 a week (2 sprint plannings, 2 grooming, 2 design reviews, 2 payer-rule reviews, 6 hospital calls).
- Security questionnaires: 3-4 a month from hospital groups.

**Operations (rule change to go-live)**

1. A payer rule changes (insurer circular, TPA portal update, scheme package revision): a domain specialist hears first, usually from a hospital billing desk.
2. The PM writes a spec in Confluence; the domain specialist explains the rule in a call or Slack thread.
3. Engineers build; QA writes test cases with synthetic claims.
4. Hospital escalations arrive in Freshdesk with screenshots of claim forms; an engineer views them there.
5. Integration engineers and implementation leads run go-lives with hospital IT by email, calls and WhatsApp.
6. DevSecOps compiles change evidence from Jira and GitHub for ISO 27001 and questionnaires.

Handoffs where knowledge is lost: rule explanations in calls and Slack threads, go-live status in email and WhatsApp, change evidence assembled by hand.

**Current tool stack (P&D-relevant, monthly list prices)**

| Tool | Use | Users | Monthly cost | Fate |
|---|---|---|---|---|
| Jira Software Standard | Sprints, bugs, go-live tasks | 40 | 40 x $9.70 = $388 | Replaced in Phase 2 |
| Confluence Standard | Specs, payer rules, ISMS policies | 60 (P&D plus implementation) | 60 x $7.15 = $429 | Kept for ISMS policies and audit; no saving counted |
| Slack Pro | Company chat | 96 | 96 x $8.75 = $840 | Kept |
| Freshdesk | Hospital tickets (contains patient data) | Support and engineers | Not modeled | Kept; remains the system for anything with patient data |
| Google Workspace, Zoom, WhatsApp | Email, files, hospital calls | Everyone | Not modeled | Kept |
| GitHub, Sentry, Grafana, Postman | Engineering | Engineers | Not modeled | Kept |

Replaceable spend: $388 a month (Jira). KeilHQ will add cost.

**Constraints:** no patient data outside contracted, audited systems; ISO 27001 auditors and hospital questionnaires ask about access control, SSO, logging and sub-processors for every tool; DPDP obligations from May 2027.

### Phase 2: Product truth sheet (segment-specific rows; shared rows are in the B2B SaaS study)

| Topic | What KeilHQ offers | Source | Limits for this team |
|---|---|---|---|
| Patient-data suitability | No documented HIPAA BAA, published DPA, sub-processor list, SOC 2 report or ISO 27001 certificate in the repo or docs | Searched `docs/` and `frontend/src/pages/` | The data-export page mentions "HIPAA and SOC 2 audit readiness" for exports (`docs/product/features/platform/data-export.mdx`), which is not a certification. **Treat KeilHQ as unsuitable for patient data** until these exist. |
| Sign-in and access | Email/password, Google sign-in, TOTP two-factor; space roles | `docs/database-and-security/authentication.mdx`; `docs/core-features/projects/rbac.mdx` | No SAML SSO or SCIM; offboarding is manual. |
| Audit trail | Task History tab (system audit log); approvals stamp `approved_by` and `approved_at` | `docs/integrations-and-storage/mcp-tools.mdx`; `docs/core-features/projects/rbac.mdx` | Not an org-wide audit log; no e-signatures; not a validated quality system. |
| Data export | Org-wide CSV/JSON export with a manifest (timestamp, requester, counts, checksums) | `docs/product/features/platform/data-export.mdx` | Useful as audit evidence of what was stored. |
| Hosting | File storage defaults to AWS `ap-south-1` (Mumbai) | `backend/src/config/index.ts` | Database region not documented. |
| Meetings | Browser recording or file upload, Sarvam transcription with English-Hindi code-switching, summaries, approved task proposals | `docs/ai-intelligence/browser-meeting-recorder.mdx`; `frontend/src/components/motion/meeting/MotionMeetingPage.tsx` | Hospital calls that discuss specific patients must not be recorded. Pool: 40 seats x 30 min = 20 h/month. |
| Motion | Docs per space, comments, sharing, public links | `docs/core-features/motion/overview.mdx` | Public links must be off for anything sensitive. No automatic redaction. |
| CRM custom databases + Mailbox | "Hospitals" database for go-lives, Gmail threads on the record, linked tasks | `docs/core-features/crm/overview.mdx`; `docs/product/features/mailbox/overview.mdx` | Hospital IT emails may contain patient data; connect only inboxes that do not. |
| Tasks, GitHub sync, search, AI assistant | As in the B2B SaaS study | `b2b-saas-product-engineering-team.md` | No sprint estimates; chat not searchable. |
| Not available | Freshdesk integration, DLP or redaction, Outlook mail | | |

### Phase 3: Pain-to-feature mapping

| # | Pain | Where | Cost (profile) | KeilHQ feature | How the flow changes | Residual gap |
|---|---|---|---|---|---|---|
| 1 | Three domain specialists answer the same payer-rule questions every week. | Domain specialists | 3 x 6 h = 18 h/week | Motion "Payer rules" pages per insurer and scheme; recorded rule walkthroughs; AI assistant that answers from those pages | Each rule review is recorded and summarized into the insurer's page; engineers ask the assistant first and get the page as the source. | Rules must be written with synthetic examples only. The specialists still own correctness. |
| 2 | Specs, rule notes and decisions are spread across Confluence, Slack and calls. | All 36 | 36 x 2.0 h = 72 h/week | Motion, search, AI assistant, tasks linked to specs | The spec, the rule page and the review recording are linked from the task. | Slack not searchable; ISMS stays in Confluence. |
| 3 | Go-live status for 6 hospitals is built by hand from email, WhatsApp and Jira. | 4 integration engineers, 4 implementation leads, PM | 8 x 1.5 h + 2 h = 14 h/week | "Hospitals" database with go-live stage, linked tasks per go-live, Mailbox threads on the record, AI digest | Each hospital record shows its stage, open tasks and the latest email thread; the weekly status is a digest the implementation head edits. | WhatsApp with hospital IT stays outside; inboxes with patient data are not connected. |
| 4 | Meeting follow-ups retyped. | 14 meetings a week | 14 x 20 min = 4.7 h/week | Meetings with approved task proposals | Internal meetings without patient data (planning, grooming, design reviews, rule reviews: about 6 a week) are recorded. | Hospital calls are not recorded. |
| 5 | Change evidence for ISO 27001 and questionnaires is assembled by hand. | 2 EMs, DevSecOps | 3 x 1.5 h = 4.5 h/week | PR-linked tasks, task History, approval stamps, data export manifest | Evidence for a change is the task: its PR, its approval and its history. | Auditors may not accept it as a change-management record; it is not a QMS. |
| 6 | Engineers update Jira and paste PR links by hand. | 25 engineers, QA, DevSecOps | 25 x 1 h = 25 h/week | GitHub sync | PRs that name the task move it. | |
| 7 | Hospital escalations contain patient screenshots. | Engineers, support | Risk | **Not solved, by design.** | The escalation stays in Freshdesk. The KeilHQ task holds the Freshdesk ticket ID and a de-identified description. | No DLP; the rule depends on people. |
| 8 | SSO and processor obligations. | DevSecOps, security | Risk | **Not solved.** | Google sign-in with enforced 2FA; KeilHQ listed as a tool with no patient data. | No SSO or SCIM; DPA and sub-processor list must be requested from KeilHQ before purchase. |

**Department coverage:** CPO and PMs (1-4), domain specialists (1, 4), design (2, 4), EMs (4, 5, 6), backend, frontend, ML (2, 6), integration engineers (3, 6), QA (2, 6), DevSecOps (5, 8). Implementation leads (3). Claims operations unaffected.

---

## Case study

### How a 36-person healthtech product team could win back 16 to 63 hours a week with KeilHQ (expected about 41) while keeping patient data out of it

### Snapshot

| | |
|---|---|
| Company | Nivaro Health (fictional), hospital revenue-cycle software, Series A, 96 employees |
| Team in scope | 36 P&D plus 4 implementation leads (40 seats) |
| Stack before (replaceable) | Jira, $388 a month |
| Kept | Confluence (ISMS), Freshdesk, Slack, Google Workspace, Zoom, WhatsApp, GitHub, Sentry, Grafana |
| KeilHQ modules | Motion payer-rule knowledge base, Meetings (internal only), Hospitals database with Mailbox, tasks with GitHub sync, search, AI assistant |
| Rollout | 10 weeks, security gate before any data moves |
| Modeled result | 16 / 41 / 63 hours a week; tool spend up $612 to $1,000 a month |

### Situation

Nivaro's software sits between about 140 private hospitals and roughly 25 insurers and TPAs. When a patient is admitted under a cashless policy, the hospital has an hour to get pre-authorization and three hours for discharge approval. Nivaro's product decides which documents to send, flags likely deductions and tracks denials. Every insurer applies room-rent caps, sub-limits and co-payments its own way, and those rules change a few times a month.

The rules live in the heads of three domain specialists: a doctor and two medical-coding experts. The integration work lives with four integration engineers and four implementation leads running about six hospital go-lives at once. Everything with a patient's name on it lives in Freshdesk, where it is under contract and audit.

### Challenge

**The domain specialist.** Dr. Ananya (illustrative) spends about six hours a week explaining insurer rules to engineers and PMs: why one TPA applies proportionate deductions on ICU charges, why a PM-JAY package code changed. The explanations happen in calls and Slack threads and are not written down. When she is on leave, rule questions wait.

**The implementation lead.** Suresh (illustrative) runs two go-lives. Hospital IT replies by email, the billing manager on WhatsApp, and the integration engineer updates Jira. Every Friday he spends 90 minutes writing go-live status for the CPO and the hospital's CFO.

**DevSecOps.** Imran (illustrative) answers 3-4 hospital security questionnaires a month and prepares change evidence for the ISO 27001 audit by pulling Jira tickets and PRs into a spreadsheet. With DPDP obligations starting in May 2027, every new tool he approves needs a data-processing answer.

Across the team, the modeled cost of these handoffs is about 138 hours a week (Appendix A). The business risk is concentration: three people hold the rules that the product depends on.

### Solution

**Security first.** Before any setup, the security lead writes the rule: no patient names, policy numbers, claim documents or screenshots in KeilHQ. Hospital calls that discuss patients are not recorded. Inboxes that receive claim documents are not connected. Public links on Motion pages are off. Nivaro requests a data processing agreement and sub-processor list from KeilHQ and confirms the database region. KeilHQ is registered in the ISMS as a tool that holds no patient data.

**Payer-rule knowledge base.** A "Payer rules" space with a Motion page per insurer, TPA and scheme, written with synthetic examples. Weekly rule reviews (internal, no patient data) are recorded; Sarvam handles the English-Hindi mix, and the specialist turns the summary into the page update. Engineers ask the AI assistant first; it answers from those pages.

**Go-lives.** A "Hospitals" database with go-live stage, HIS type, insurers in use and go-live date. Each hospital record has linked tasks and the implementation lead's email threads with hospital IT (from an inbox that does not receive claim documents). The implementation head asks for a weekly digest.

**Engineering.** Squad spaces, GitHub linked; PRs that name the task move it. Hospital escalations stay in Freshdesk; the KeilHQ task carries the ticket ID and a de-identified description.

**Change evidence.** For each release, DevSecOps exports the tasks with their PRs, approvals and history.

**What does not change.** Freshdesk for anything with patient data; Confluence for ISMS policies; Slack; Zoom and WhatsApp for hospital contact.

### Rollout

| Week | Step | Owner |
|---|---|---|
| 0 | Security review: patient-data rule, DPA and sub-processor request, region confirmation, sign-in policy | DevSecOps, CPO |
| 1 | **Gate 1:** security sign-off or stop | Security lead |
| 1-2 | Spaces and roles; GitHub links; Hospitals database | PM (integrations) |
| 2-4 | Domain specialists draft pages for the top 10 insurers and TPAs; record weekly rule reviews | Domain specialists |
| 2-6 | Record internal planning, grooming and design reviews (about 6 a week, inside the 20 h pool) | EMs, PMs |
| 3 | Implementation leads move go-live tracking to the Hospitals database | Implementation head |
| 6 | **Gate 2:** (a) engineers use the rule pages before asking; (b) squads accept due-date planning; (c) auditor's view on task-based change evidence | CPO, EMs, DevSecOps |
| 6-10 | Move the Jira backlog with a token script (de-identified fields only); cancel Jira | EMs |

**Champions:** the domain specialists and implementation leads. **Resistance:** DevSecOps, for good reasons. The plan gives security a veto at week 1 and limits KeilHQ to data that would be safe in a public repo's issue tracker.

### Results (modeled)

| Metric | Before | After (expected) | Range | Assumption |
|---|---|---|---|---|
| Domain specialists' repeat explanations | 18 h/week | 12.6 h/week | 9.9 to 15.3 | A3 |
| Context search | 72 h/week | 50.4 h/week | 39.6 to 61.2 | A4 |
| Go-live status | 14 h/week | 9.8 h/week | 7.7 to 12.6 | A5 |
| Meeting follow-ups | 4.7 h/week | 3.6 h/week | 2.8 to 3.9 | A6 |
| Change evidence | 4.5 h/week | 3.4 h/week | 2.7 to 4.05 | A7 |
| Ticket upkeep | 25 h/week | 17.5 h/week | 12.5 to 25 | A8 |
| **Total recovered** | | **41 h/week** | **16 to 63** | Sum |
| Rule questions answered without a specialist | Few | About a third (expected) | 15-45% | A3 |
| Tool spend (in scope) | $388/month | $1,000/month | $1,000 to $1,388 | A9 |

Forty-one hours a week is about one hour per person. At a loaded $25 an hour (A1), that is about $47,000 a year of capacity against a net tool increase of about $7,300 a year and about $5,500 of setup. Payback in the expected case is around the fifth month; in the low case, about a year.

The larger benefit is not an hour count. Moving payer rules from three people's heads into written, searchable pages reduces the risk that a specialist's absence or departure stalls rule changes. The study does not price that risk.

**By role.** Domain specialists explain a rule once and update its page. Engineers start from the page. Implementation leads edit a digest instead of writing status. DevSecOps exports change evidence. Claims operations see no change.

### What stays outside KeilHQ, and open gaps

- **All patient data**: Freshdesk, the product itself, and contracted cloud systems.
- **ISMS policies** in Confluence; **hospital conversations** in Zoom and WhatsApp.
- **Gaps that decide the purchase:** no documented DPA, sub-processor list, SOC 2 report, ISO 27001 certificate or HIPAA BAA; no SSO or SCIM; no DLP or redaction; database region undocumented; no e-signatures or validated quality system.
- **Not for:** teams building software as a medical device (they need a validated QMS with design controls and traceability), or teams storing US patient data (they need a BAA).

### What they could use instead

| Option | Fit | Weakness |
|---|---|---|
| Status quo (Jira, Confluence, Slack) | Already in the ISMS | Rules stay in people's heads; go-live status by hand |
| Confluence payer-rule space plus Jira dashboards | Same vendor, already approved; SSO on higher tiers | Rule reviews still unrecorded; go-live email still outside |
| A validated QMS (for device makers) | Design controls, e-signatures | Expensive; overkill for non-device RCM software |
| KeilHQ for non-patient work | Recorded rule reviews, rule pages, go-live records and code status in one place | Security evidence gaps; adds cost |

For Nivaro today, Confluence plus discipline may be the lower-risk choice. KeilHQ becomes the stronger option once it can show a DPA, a sub-processor list and SSO.

### Value proposition

**For healthtech product teams whose product depends on domain rules held by a few experts, KeilHQ turns rule reviews into written, searchable knowledge and keeps integration projects and code status in one place, while patient data stays in the systems built and contracted for it.**

- **Rules out of heads.** Recorded rule reviews become pages engineers can query before asking.
- **Go-lives on one record.** Stage, tasks and hospital IT email on each hospital.
- **Evidence from the work.** Tasks carry their PR, approval and history for audits.
- **A clear boundary.** KeilHQ holds product work, never patient data.

**Good fit:** 20-60 person teams building non-device healthcare software (revenue cycle, scheduling, hospital operations, patient engagement back-office) in India, willing to keep patient data out.
**Poor fit today:** software-as-a-medical-device teams, teams storing US patient data, and any buyer whose security policy requires SSO, a published sub-processor list or SOC 2 / ISO 27001 reports from every vendor.

---

## Appendix A: Assumptions and calculations

**A1. Rate.** Bengaluru healthtech CTC averaging about ₹30 LPA across this mix (Instahyre and HireStepX 2026 bands; domain specialists at similar levels, assumed), loaded x1.25 = ₹37.5 lakh, at ₹88/$ = about $42,600, over 1,700 hours = **$25/hour**. 46 working weeks.

**A2. Cases.** Low = Phase 1 (rule pages, meetings, Hospitals database; Jira kept). Expected = Phase 2. High = expected plus a raised recording limit and full rule coverage.

**A3. Specialists.** 3 x 6 h = 18 h/week. Reduction 15% / 30% / 45%. Saved: 2.7 / 5.4 / 8.1.

**A4. Search.** 36 x 2.0 h/week addressable. Reduction 15% / 30% / 45%. Saved: 10.8 / 21.6 / 32.4. Engineers' time asking specialists is inside this figure, not in A3.

**A5. Go-live status.** 8 x 1.5 h + 2 h = 14 h/week. Reduction 10% / 30% / 45%. Saved: 1.4 / 4.2 / 6.3.

**A6. Follow-ups.** 14 x 20 min = 4.7 h/week. Pool 40 x 30 min = 20 h/month, about 6 internal meetings of 45 minutes a week. Low: 6 x 20 x 40% = 0.8 h. Expected: 6 x 20 x 55% = 1.1 h. High: 8 internal meetings x 20 x 70% = 1.9 h (hospital calls are never recorded).

**A7. Change evidence.** 3 x 1.5 h = 4.5 h/week. Reduction 10% / 25% / 40%. Saved: 0.45 / 1.1 / 1.8.

**A8. Ticket upkeep.** 25 x 1 h = 25 h/week. Reduction 0% / 30% / 50%. Saved: 0 / 7.5 / 12.5.

**Totals:** 16.2 / 40.9 / 63.0 h/week; 743 / 1,881 / 2,898 hours a year; at $25: $18,580 / $47,040 / $72,450. Baseline: 138.2 h/week.

**A9. Tool spend.** KeilHQ 40 x $25 = $1,000/month. Low: Jira kept, net +$1,000/month (+$12,000/year), in-scope spend $1,388. Expected and high: Jira cancelled, net +$612/month (+$7,344/year), in-scope spend $1,000. Confluence kept in all cases.

**A10. Net annual capacity value:** $6,580 / $39,700 / $65,110. One-time: low 130 h ($3,250); expected and high 220 h ($5,500), including the security review. Payback about month 5 (expected), about a year (low).

## Appendix B: Feature sources

See Phase 2 and `b2b-saas-product-engineering-team.md`. Additional checks for this study: searched `docs/`, `backend/src` and `frontend/src/pages` for HIPAA, BAA, DPA, sub-processor, SOC 2 and ISO 27001 (only the data-export page mentions HIPAA/SOC 2, as audit readiness of exports); `backend/src/config/index.ts` (S3 region default); `docs/product/features/platform/data-export.mdx`.

## Appendix C: Research sources (checked December 2026)

- Press Information Bureau, IRDAI cashless timelines and claims-paid ratios (26 Mar 2026).
- Juris Hour, "Delayed Cashless Claim Settlements Under Scrutiny" (2 Dec 2025), citing Lok Sabha data.
- Go Digit General Insurance, Transparency Report 14.0, FY2025-26 (insurer's own report).
- Moneycontrol, "Limited uptake hobbles ambition for India's National Health Claims Exchange" (21 Nov 2025).
- CNBC-TV18, "India's National Health Claims Exchange is live, but yet to scale" (5 May 2026).
- ICRIER, Economics of DPI in Healthcare (2026).
- National Health Authority, NHCX Implementation Guide for Payers (2026).
- MeitY, Digital Personal Data Protection Rules 2025 (notified 13 Nov 2025; enforcement timeline); Baker Botts summary (20 Nov 2025); Deloitte India, DPDP healthcare white paper (2026).
- Stack Overflow Developer Survey 2026; Atlassian State of Developer Experience 2026 (as cited in the B2B SaaS study).
- Instahyre (May 2026) and HireStepX (July 2026) salary reports.
- Jira, Confluence and Slack list prices as cited in the B2B SaaS study.
