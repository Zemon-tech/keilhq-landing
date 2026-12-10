# Use Case 10: Turn Meetings Into Owned Work

## 1. Use case overview

**What it is.** You record a meeting (in the browser, no bot joining) or upload a recording. KeilHQ transcribes it, separates speakers, writes a summary with decisions, blockers and open questions, and proposes tasks and other updates. A person reviews each proposal and approves it; the approved items land on the right board or CRM record.

**Who owns it.** Whoever hosts the meeting approves its proposals. Team leads set the rule for which meetings are recorded. Admins manage recording quotas and consent wording.

**When you need it.** Decisions made in calls vanish, action items are retyped hours or days later, and some of your people speak in Hindi, Tamil, Marathi or a mix with English that English-first note-takers handle poorly.

## 2. The problem it solves

**In buyer language.**
- "Nobody wrote down what we decided."
- "The notes email goes unread."
- "Our calls switch between English and Hindi and the transcript is garbage."

**What it costs when unsolved.**
- Meeting load: Reclaim's 2025 analysis of 10,000+ Outlook users found product staff attend 13.0 meetings a week (they want 9.1) and engineers 10.5 (they want 7.2). Microsoft's 2025 telemetry found 57% of meetings are ad hoc calls with no invite and nearly a third span time zones.
- Follow-up writing: the SaaS case study models 17 recurring meetings a week at 20 minutes of follow-up each, about 5.7 hours.
- Lag: with a distributed team, a task from a morning call may appear the next working day.
- Lost decisions, which then get re-debated. Atlassian's 2026 survey lists meetings (50%) and finding information (51%) among the top friction points.

## 3. How it works in KeilHQ

**Modules.** Meetings (in-app recorder, Chrome extension, file upload), Motion (notes), Tasks, CRM, Finance, AI assistant. **Integrations.** Google Meet links through Calendar; Notion export; optional Recall.ai bot for Meet, Zoom and Teams (set up per organisation; aimed at CRM calls).

Constraints to state up front:
- The extension records browser tabs only (Chromium browsers); Zoom, Teams or Slack desktop apps are not captured. Upload their recordings instead.
- Transcription runs after you stop, not live. A click is required to start.
- Transcripts stay in the spoken language; they are not translated. The summary language is not set in code; test it on your languages.
- Speaker diarization is off on the free trial and on for paid plans.
- On Teams, recording is 30 minutes per seat per month, pooled across the org; Pro is 3 hours a month. No published price for more minutes.
- Proposal types the executor supports in code: create task, update task, update CRM contact, place a CRM record in a pipeline stage, create a finance transaction. The docs list five types that differ slightly.

| # | Phase | Step | What happens | Capture |
|---|---|---|---|---|
| 1 | Setup | Decide what to record | Planning, design review, discovery, kickoff, retro; not 1:1s or sensitive HR talks | A Motion page "What we record" |
| 2 | Setup | Add consent wording | One sentence in invites and at the start of calls | A calendar invite |
| 3 | Setup | Install the extension | Chrome extension for tab capture; sign in | Extension popup |
| 4 | Daily | Start and stop recording | In-app mic icon or the extension; name the meeting `<Team> - <Topic> - <date>` | Recorder panel with timer |
| 5 | Daily | Review the result | Transcript with speaker badges, click-to-seek playback, summary, decisions, blockers, open questions | Meeting detail page |
| 6 | Daily | Approve proposals | Each proposal shows evidence (quote, speaker, time) and flags unassigned owners; edit, approve or skip; "Approve all" creates the batch | Approval drawer |
| 7 | Daily | Save the notes | "Save to Motion" makes a page; link it from the task or CRM record | Motion page |
| 8 | Weekly | Search across meetings | Global search or the assistant: "What did we decide about pricing in June?" | Search results with source |
| 9 | Reporting | Track usage | Compare minutes used with the pool | Billing and usage settings |

Live check needed: step 3 (extension installation and sign-in), step 6 (wording of the proposal types), and the quota readout in step 9.

## 4. Best practices

**Set up correctly on day one**
- Record fewer meetings, well. Start with the three that create the most follow-up.
- Name every recording the same way so search finds it.
- Say names out loud when assigning ("Priya will send the draft by Friday"); owner suggestions depend on it.
- Approve proposals the same day, by the host. Unreviewed proposals are just a second inbox.

**Recommended configuration**

| Item | Setting |
|---|---|
| Who may approve | The host of the meeting; space managers for tasks that need approval |
| Notes location | Save to Motion in the space's `20 Meetings` folder |
| Retention | Decide how long to keep audio; delete sensitive audio after transcription if policy allows |
| Language | Run a pilot with your real calls before committing |
| Quota | At 30 minutes per seat, a 20-person team has 10 hours a month: about 13 hour-long calls |

**Common mistakes**

| Mistake | Fix |
|---|---|
| Recording everything | Prioritize; the pool is small |
| Skipping consent | Tell participants. The tool is bot-free, which does not remove consent duties in your jurisdiction |
| Trusting transcripts on technical terms | Skim names, numbers, part numbers and farm or product terms |
| Not approving proposals | Add "approve proposals" to the meeting checklist |
| Using Zoom desktop without a plan | Upload the file after the call, or use Meet in a browser tab |
| Putting sensitive discussions through the pipeline | Do not record meetings that discuss patient or other restricted data |

**Roll out.** Pilot with one team for four weeks. Compare follow-up time, lag and approved-proposal rate before and after.

**Governance.** Host approves; space manager audits; admin watches the pool. Review consent wording and retention each quarter.

**Habits of high performers.** Every meeting has a named owner for approvals; decisions get a Motion page; the assistant answers "what did we decide" questions with the source; recurring meetings produce a one-line "what changed".

**Maturity path**

| Level | Looks like |
|---|---|
| Basic | Record three meeting types; approve tasks |
| Intermediate | Standard titles, notes saved to Motion, CRM updates from sales calls, search across transcripts |
| Advanced | A `synthesize-interviews` skill and a Meeting Follow-up Agent; Recall bot for sales calls; quarterly review of unused recordings |

## 5. Metrics to track

| Metric | How to measure | What "good" looks like |
|---|---|---|
| Meeting-to-task lag | Meeting end time vs task creation time | Same day (the SaaS case study models next-day to same-day) |
| Proposals approved | Approved over proposed, per meeting | Track; high skip rates mean the meeting type or wording needs work |
| Follow-up writing time | Survey of hosts | The SaaS case study models a 40% to 70% cut for recorded meetings; treat as a hypothesis |
| Recording pool use | Minutes used vs 30 per seat | Under 100% with a buffer |
| Decisions found by search | Count questions answered from search vs asked in chat | Rising |
| Meetings per person per week | Calendar | Reclaim average is 10.6; yours should not rise |

## 6. Variations by team size or industry

| | Small | Mid | Large |
|---|---|---|---|
| Quota | Ample | Needs choosing | 30 minutes a seat will not cover a heavy-meeting company |

- **Agencies and services.** Record kickoffs and client reviews; save notes into the client space.
- **Product and engineering.** Record planning, design reviews and RFC reviews (about 6 a week in the SaaS case).
- **India and multilingual teams.** Strongest differentiator; test on your mix of languages and terms. The agritech case study applies it to farmer interviews.
- **Regulated work.** Do not record calls that contain restricted personal data (see the healthtech case study).

- **Create a meeting and invite people (draft goal).** Create the event in Calendar with guests and a Meet link; the invite email goes out ([UC03](uc03-client-management-and-collaboration.md)).
- **Follow-ups from the meeting (draft goal).** Approved proposals become tasks with due dates, which trigger the due-soon emails. Automatic follow-up emails to attendees are not built.
## 7. Getting started

**Prerequisites.** A Chromium browser, microphone permission, a paid plan if you need diarization, consent wording, a named approver per meeting.

**Playbooks.** [Naming rules](templates-and-playbooks.md), skills `synthesize-interviews` and `write-sop` ([templates](templates-and-playbooks.md)), [review cadence](templates-and-playbooks.md).

**Help docs.** [Meeting to tasks workflow](../../product/workflows/meeting-to-tasks.mdx), [Recording and transcription](../../product/features/meetings/recording-and-transcription.mdx), [Summaries and action proposals](../../product/features/meetings/summaries-and-action-proposals.mdx), [Browser meeting recorder](../../ai-intelligence/browser-meeting-recorder.mdx).

## 8. See how teams use this

- [B2B SaaS product and engineering](../case-studies/b2b-saas-product-engineering-team.md): planning and review meetings for a team across two time zones.
- [Agritech](../case-studies/agritech-product-development-team.md): interviews in Marathi, Telugu and Hindi; the 14-hour pool limit.
- [Deeptech](../case-studies/deeptech-hardware-product-development-team.md): design reviews and test-day debriefs.
- [Healthtech](../case-studies/healthtech-product-development-team.md): internal rule reviews only; no patient calls.
