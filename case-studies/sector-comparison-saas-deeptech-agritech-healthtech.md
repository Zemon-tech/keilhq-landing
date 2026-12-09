# Sector Comparison: Product and Development Teams (B2B SaaS, Deeptech, Agritech, Healthtech)

> All four studies are **illustrative scenarios** with fictional companies and modeled numbers. See each file's appendix for assumptions and sources.

| | B2B SaaS | Deeptech (hardware) | Agritech | Healthtech |
|---|---|---|---|---|
| File | `b2b-saas-product-engineering-team.md` | `deeptech-hardware-product-development-team.md` | `agritech-product-development-team.md` | `healthtech-product-development-team.md` |
| Example | Cindral, data-pipeline monitoring, Series B | Vyomik Robotics, inspection drones, Series A | Mittisense, field-force and advisory platform, Series A | Nivaro Health, hospital revenue cycle, Series A |
| Team in scope (seats) | 44 | 38 | 28 | 36 (40 seats) |
| Main pain | Specs, decisions and status split across Notion, Confluence, JPD, Fireflies and Jira, across a two-hour time-zone overlap | Design-review decisions, test findings and field issues lost between disciplines | Field input arrives in regional languages through WhatsApp, calls and interviews | Payer rules held by three experts; go-live status built by hand; patient data must stay out |
| Lead KeilHQ modules | Motion, Meetings, GitHub sync, feature-request database, MCP | Meetings, cross-space dependencies, Motion test reports, Mailbox with a Suppliers database | Audio upload with Sarvam transcription, field-feedback form, release dependencies | Motion rule base, recorded internal reviews, Hospitals database with Mailbox |
| Hours recovered per week (low / expected / high) | 18 / 48 / 76 | 18 / 37 / 57 | 12 / 28 / 44 | 16 / 41 / 63 |
| Per person (expected) | 1.1 h | 1.0 h | 1.0 h | 1.1 h |
| Loaded rate used | $32/h | $28/h | $20/h | $25/h |
| Net tool spend change | +$138 to +$928/month | +$201 to +$570/month | +$428 to +$700/month | +$612 to +$1,000/month |
| Net annual capacity value (expected) | about $68,000 | about $45,000 | about $21,000 | about $40,000 |
| Low case | Pays back in about 6 months | Pays back in about 5 months | Roughly break-even in year one | Pays back in about a year |
| Biggest gap | No sprint objects or estimates; no SSO | No PLM or ECO; form links blocked on phones; GitHub and Gmail only | No mobile app; form links blocked on phones; transcripts not translated | No DPA, sub-processor list, certifications or SSO; no redaction |
| Fit today | Strong, if the team can plan without story points | Good as a coordination layer next to CAD and BOM tools | Unique language strength, weak field access | Conditional on security sign-off; not for medical-device or US patient data |

## What the four studies say together

- **KeilHQ does not lower the tool bill in any of the four.** It adds $138 to $1,000 a month. The return is recovered time, about one hour per person per week in the expected cases, worth more where salaries are higher.
- **The strongest differentiator differs by sector.** For SaaS it is one space for specs, meetings and code status. For deeptech it is decisions and changes that block the right work. For agritech it is transcription in Indian languages. For healthtech it is turning expert knowledge into searchable pages.
- **The same few product gaps limit every study.** Fixing them would move the low cases up the most.

## Product findings from the verification work

These came up while checking features against code. They are listed here so the product team can decide on them; none was changed.

1. **Public form and booking links are blocked on phones.** `frontend/src/App.tsx` mounts `/f/:token`, `/forms/...` and `/book/...` inside `MobileBlocker`, and `isPublicOrSharedRoute` in `frontend/src/lib/device-detection.ts` does not include them, so a phone sees the desktop-only screen. This affects the deeptech and agritech studies directly and any customer who shares a form or booking page.
2. **Story points and time estimates are accepted but not stored.** `backend/src/services/org-task.service.ts` (line 607) drops `story_points` and `time_estimate`, and the schema has no columns for them. The sprint capacity widget in `TaskListPane.tsx` therefore always reads zero. `docs/product/features/tasks/sprints-and-capacity.mdx` and `docs/product/features/analytics/velocity-and-dashboards.mdx` describe story points and velocity that do not exist.
3. **SSO is listed for the Teams plan but not implemented.** `PLAN_LIMITS` in `backend/src/types/billing.ts` sets `sso: true` for Teams and Enterprise; there is no SAML or SCIM code.
4. **The meeting quota is tight for every segment.** 30 minutes per seat per month, pooled, covers about 5-6 meetings a week for teams of 28-44. Extra minutes have no published price.
5. **No published security documentation.** No DPA, sub-processor list, SOC 2 report or ISO 27001 certificate in the docs; the database region is undocumented. This blocks healthtech and slows any buyer with a security review.
6. **MCP templates cover only Kiro and Antigravity**, while survey data shows Claude Code and Copilot lead coding-agent use.
7. **Chat messages are not in global search**, and **meeting transcripts are not translated** (`mode: "transcribe"`).
