# Use Case 7: Enrich and Research Leads

## 1. Use case overview

**What it is.** From a CRM record, you ask the AI to research the company or person on the live web, fill empty fields, attach an evidence-backed summary, and draft outreach based on what it found. When you explicitly ask for a work email or phone number, it looks them up through a paid contact-data provider.

**Who owns it.** An SDR, a founder doing their own sales, or RevOps. Account executives use the output to prepare calls.

**When you need it.** Records arrive with a name and an email domain and nothing else, and prospecting research takes more time than selling.

## 2. The problem it solves

**In buyer language.**
- "I spend my mornings opening LinkedIn and company sites to find out who this is."
- "Our records have blank industry and size fields."
- "The first email is generic because nobody had time to look."

**What it costs when unsolved.**
- Rep time: Salesforce's State of Sales 2026 (vendor survey of 4,050) says reps spend nearly a full day each week prospecting, and sellers who expect agents to take over research anticipate a 34% cut in research time. That is an expectation reported by sellers, not a measured result.
- Weak personalization, and low response.
- Dirty data. 74% of sales professionals in the same survey say they are cleaning data to get value from AI.

## 3. How it works in KeilHQ

**Modules.** CRM record drawer and research action, CRM agent in the AI assistant, bulk tools, field management. **Providers.** Web research through Exa; contact lookup through a paid contact database (Fiber.ai) attached by the backend.

Behavior set in the tool definitions:
- Contact lookups run only when you explicitly ask for an email or phone number. The tool is built not to fire during normal research, because each lookup is paid.
- If a target cannot be matched, the tool returns nothing rather than guess.
- Bulk lookups take up to 10 records per call and write only into empty email and phone fields.
- It is not known from the repo how lookups are metered or billed to the customer. Confirm before running a large batch.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Add fields the research can fill | Industry, size band, website, LinkedIn URL, funding stage, key people; keep them empty at first | Field list |
| 2 | Setup | Write a research brief | In Motion: what you want to know and what "good fit" means; mention it to the assistant | Motion page |
| 3 | Daily | Run research on one record | In the record drawer, run company research; it searches web sources, extracts facts, fills empty fields and adds a dated summary with sources | Record drawer, research result |
| 4 | Daily | Ask for contact details | In the assistant: "Find the work email and phone for the head of operations at acme.com." You can paste a LinkedIn URL | AI response with provenance |
| 5 | Daily | Draft the first message | Ask for outreach "grounded in the research"; edit and send from the record | Draft email in composer |
| 6 | Weekly | Batch the best leads | Select up to 10 records; ask for bulk contact lookup; review before outreach | Bulk action result |
| 7 | Weekly | Clean fields | The AI consolidate and deduplicate-property dialogs help merge near-identical select options | Property consolidation dialog |
| 8 | Reporting | Check coverage | A saved view: records with an empty industry or size, and an empty email | Filtered view |

Live check needed: step 3 (the record-level research button and how long it runs), the metering question above, and the exact result format before screenshots.

## 4. Best practices

**Set up correctly on day one**
- Decide in writing which fields the research may fill and which are protected. The tool fills empty fields only, so protect verified data by leaving no blanks to overwrite.
- Decide who may run contact lookups. They cost money; one or two people should hold that permission in practice (agree it, since KeilHQ roles do not separate this action).
- Keep the source link and date in the summary; a number with no source is a rumor.

**Recommended configuration**

| Item | Setting |
|---|---|
| Fields | Website, Industry, Size band, LinkedIn, Source of data (text), Enriched on (date) |
| Research trigger | Qualified leads and deals only; not every raw lead |
| Contact lookups | Explicit requests only; batches of 5 to 10; spot-check bounces |
| Review | A person reads every research summary before it is used in outreach |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Enriching every lead on arrival | Enrich after a lead passes basic qualification |
| Using AI summaries as facts in contracts or proposals | Verify names, titles and figures against the source |
| No consent thinking | Public business contact data is still personal data. India's DPDP Rules (notified 13 November 2025) bring most duties into force from 13 May 2027; EU and UK rules already apply to their residents. Get legal advice on cold outreach |
| Mass lookups with no budget | Set a monthly cap before the first batch |
| Ignoring wrong matches | If a person is not found or matches the wrong company, correct by hand and note it |

**Roll out.** Pilot on 50 records for two weeks and compare your hand research on ten of them with the AI's. Expand only if the error rate is acceptable to you.

**Governance.** Owner: RevOps or the head of sales. Keep a short log of lookup batches and costs. Quarterly: delete contact data for leads that are disqualified for more than 12 months, unless you have a reason to keep it.

**Habits of high performers.** Research before the first call, not before the first email to everyone; one personal line in every message that comes from a real finding; weekly spot check of 10 enriched records.

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Manual research button on key deals |
| Intermediate | Standard research brief, contact lookups for top accounts, grounded drafts |
| Advanced | A `prep-discovery-call` skill that starts from the dossier; a Pipeline Agent that flags records missing facts; quarterly data hygiene |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Records with required fields filled | Saved view of empty industry, size or email | Rising over four weeks |
| Research minutes per qualified lead | Time a sample before and after | Your baseline minus a third (suggested) |
| Contact lookup hit rate | Count records with email after a batch | Track; no universal benchmark |
| Email bounce rate on enriched contacts | From your sending tool | Set a threshold with your email provider and stop a batch that exceeds it |
| Cost per usable contact | Lookup charges divided by usable contacts | Compare with Apollo's list: a verified email is 1 credit and a phone number is 8; on the Basic annual plan ($49 a seat a month, 30,000 credits a year) that is roughly $0.02 and $0.16 per lookup (derived) |
| Reply rate on grounded drafts | From your sending tool | Compare against your template baseline |

## 6. Variations by team size or industry

| | Solo or small | Growing | Larger |
|---|---|---|---|
| Approach | Manual research on a few deals; no bulk lookups | A monthly credit budget and a named approver | Compare cost with Apollo or Clay; KeilHQ has a smaller database and no sequencing |

- **B2B SaaS.** Fill tech stack and funding fields from public sources.
- **Services and consulting.** Research the buyer's recent news and hiring.
- **Regulated or personal-data-heavy markets.** Do not enrich consumer data; confirm legal basis and records of consent.

- **Find and enrich leads; waterfall enrichment (draft goal).** The CRM agent's instructions describe a waterfall order (cheaper sources first, paid lookup after) with web search, `find_contact_info` and `research_crm_record`. Test the order on your own data and check cost per lookup.
- **ICP match and custom formulas (draft goal).** The agent can find leads that match an ICP you describe. A stored ICP score or formula field is not built.
- **Inbound lead enrichment (draft goal).** Enrichment runs when you or the agent trigger it; there is no automatic enrich-on-arrival rule.
- **Brief before the next call (draft goal).** Ask the assistant to summarise a record, its touches and recent meetings, then enrich missing fields.
## 7. Getting started

**Prerequisites.** A CRM database with the fields above, an approver for lookups, a decision on consent and data handling, and a monthly budget.

**Playbooks.** [Leads and Companies fields](templates-and-playbooks.md), skill `prep-discovery-call` ([template](templates-and-playbooks.md)).

**Help docs.** [Lead capture and enrichment section](../../product/features/crm/lead-capture-and-touch-ledger.mdx), [What the AI can do](../../product/ai/what-the-ai-can-do.mdx), [The 7 specialist agents](../../product/features/ai-assistant/the-7-specialist-agents.mdx).

## 8. See how teams use this

- [In-house growth and GTM team](../case-studies/product-led-growth-gtm-team.md): enrichment on hand-raisers and signal-flagged accounts.
- [Growth agency](../case-studies/growth-agency-consulting-automation.md): the agency's own research and outreach (sourcing tools stay outside).
- [Solo indie builder](../case-studies/solo-indie-builder-build-in-public.md): one person researching a small number of leads.
