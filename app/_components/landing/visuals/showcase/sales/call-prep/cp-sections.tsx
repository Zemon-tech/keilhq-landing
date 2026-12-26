import { Check, FileText, Globe, ListChecks, Mic, Sparkles, StickyNote } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PR_WRAP, PrAsk, PrHeader, PrPerson, PrPill, PrReplyTag, PrSource } from "@/_components/landing/visuals/showcase/sales/prospecting/_parts";
import { CP_LEAD, CP_OPEN, CP_POINTS, CP_SOURCES, CP_WHO } from "./data";

const WIDE = "mx-auto max-w-[460px]";

function LeadHead({ sub = CP_LEAD.when }: { sub?: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-3">
      <PrPerson name={CP_LEAD.person} className="size-9" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13.5px] font-semibold text-foreground">
          {CP_LEAD.person} <span className="font-normal text-muted-foreground">&middot; {CP_LEAD.company}</span>
        </div>
        <div className="text-[11.5px] text-muted-foreground">{sub}</div>
      </div>
    </div>
  );
}

/* Highlight 1: who you are meeting */
export function CpHlWho() {
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <LeadHead sub="Call brief" />
      <div className="space-y-3.5 p-4">
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">Company</div>
          <p className="mt-1 text-[12.5px] leading-snug text-foreground">{CP_WHO}</p>
        </div>
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">People on the call</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <PrPill>Ananya Rao, Founder</PrPill>
            <PrPill>Dev Malhotra, Marketing</PrPill>
          </div>
        </div>
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">Why you are talking</div>
          <p className="mt-1 text-[12.5px] text-foreground">Follow-up on the proposal for 10 seats</p>
        </div>
      </div>
    </div>
  );
}

/* Highlight 2: pick up where you left off */
export function CpHlHistory() {
  const past = [
    { icon: Mic, text: "Intro call", when: "12 Mar" },
    { icon: StickyNote, text: "Note: wants WhatsApp support", when: "13 Mar" },
    { icon: FileText, text: "Proposal v2 sent", when: "20 Mar" },
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="Since the last call" />
      <div className="divide-y divide-border">
        {past.map((p) => (
          <div key={p.text} className="flex items-center gap-3 px-4 py-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
              <p.icon className="size-3.5" strokeWidth={1.8} />
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{p.text}</span>
            <span className="text-[11px] text-muted-foreground">{p.when}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-border bg-amber-400/[0.05] px-4 py-3">
        <div className="mb-2 text-[11px] font-medium text-muted-foreground">Still open</div>
        {CP_OPEN.map((o) => (
          <div key={o} className="flex items-center gap-2.5 py-1 text-[12.5px] text-foreground">
            <span className="size-3.5 shrink-0 rounded border border-border" />
            {o}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Highlight 3: go in with an agenda */
export function CpHlAgenda() {
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="Agenda for 3 pm" />
      <div className="space-y-2.5 p-4">
        {CP_POINTS.map((p, i) => (
          <div key={p} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-muted text-[10.5px] font-semibold text-muted-foreground">{i + 1}</span>
            <span className="text-[13px] text-foreground">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* How it works 1: open the record */
export function CpStepRecord() {
  const tabs = ["Overview", "Notes", "Meetings", "Documents", "Tasks"];
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <PrPerson name={CP_LEAD.person} className="size-10" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-semibold text-foreground">{CP_LEAD.company}</div>
          <div className="text-[11.5px] text-muted-foreground">{CP_LEAD.person}, {CP_LEAD.role}</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-[11.5px] font-semibold text-background">
          <Sparkles className="size-3.5" />
          Prepare for call
        </span>
      </div>
      <div className="flex gap-4 border-b border-border px-4 text-[12px]">
        {tabs.map((t, i) => (
          <span key={t} className={`py-2.5 ${i === 0 ? "border-b-2 border-foreground font-medium text-foreground" : "text-muted-foreground"}`}>
            {t}
          </span>
        ))}
      </div>
      <div className="space-y-2 p-4 text-[12.5px] text-muted-foreground">
        <div className="flex justify-between"><span>Stage</span><span className="text-foreground">Proposal sent</span></div>
        <div className="flex justify-between"><span>Owner</span><span className="text-foreground">Saanvi</span></div>
      </div>
    </div>
  );
}

/* How it works 2: ask AI for a brief */
export function CpStepAsk() {
  const chips = ["First call", "Demo", "Proposal review"];
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <PrHeader title={CP_LEAD.company} />
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap gap-1.5">
          {chips.map((c, i) => (
            <span key={c} className={`rounded-full border px-2.5 py-1 text-[11.5px] ${i === 2 ? "border-foreground/40 bg-background text-foreground" : "border-border text-muted-foreground"}`}>
              {c}
            </span>
          ))}
        </div>
        <PrAsk>Prepare me for a proposal review with Ananya</PrAsk>
        <PrReplyTag />
        <div className="text-[12.5px] text-foreground">Here is your brief. I used the call transcript, 3 notes, Proposal v2 and 2 open tasks.</div>
      </div>
    </div>
  );
}

/* How it works 3: review what it found */
export function CpStepReview() {
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <PrHeader title="What the brief used" meta="5 sources" />
      <div className="divide-y divide-border">
        {CP_SOURCES.map((s) => (
          <div key={s.key} className="flex items-center gap-3 px-4 py-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
              <s.icon className="size-3.5" strokeWidth={1.8} />
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{s.label}</span>
            <span className="text-[11.5px] text-muted-foreground">{s.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* How it works 4: choose what to discuss */
export function CpStepAgenda() {
  const picked = [true, true, false, true];
  const qs = ["Is the 10-seat price still right?", "Who signs off on the trial?", "Do they need the security document?", "When can the trial start?"];
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <PrHeader title="Pick what to discuss" meta="Goal: agree on a trial" />
      <div className="divide-y divide-border">
        {qs.map((q, i) => (
          <div key={q} className="flex items-center gap-3 px-4 py-3">
            <span className={`grid size-5 shrink-0 place-items-center rounded-md border ${picked[i] ? "border-foreground bg-foreground text-background" : "border-border"}`}>
              {picked[i] ? <Check className="size-3.5" strokeWidth={3} /> : null}
            </span>
            <span className="text-[13px] text-foreground">{q}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Showcase 1: a brief from what is already in the CRM */
export function CpScBrief() {
  const rows = [
    { icon: Mic, label: "Meeting transcripts", n: "2" },
    { icon: StickyNote, label: "Notes", n: "5" },
    { icon: FileText, label: "Documents", n: "3" },
    { icon: ListChecks, label: "Tasks", n: "4" },
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="Read from the record" meta={CP_LEAD.company} />
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-3 px-4 py-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
              <r.icon className="size-3.5" strokeWidth={1.8} />
            </span>
            <span className="flex-1 text-[13px] text-foreground">{r.label}</span>
            <span className="text-[12px] text-muted-foreground">{r.n}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-border px-4 py-3 text-[12.5px] font-medium text-foreground">
        <Sparkles className="size-3.5" />
        Brief ready
      </div>
    </div>
  );
}

/* Showcase 2: research for a lead you have not spoken to yet */
export function CpScResearch() {
  const rows = [
    { k: "What they do", v: "Billing software for small retailers", src: "lumenledger.in" },
    { k: "Team size", v: "45 people", src: "lumenledger.in/team" },
    { k: "Recent news", v: "Hiring 3 sales roles", src: "lumenledger.in/careers" },
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <Globe className="size-4 text-muted-foreground" strokeWidth={1.8} />
        <span className="text-[13.5px] font-semibold text-foreground">New lead research</span>
        <PrPill tone="sky">Web</PrPill>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.k} className="px-4 py-3">
            <div className="text-[10.5px] text-muted-foreground">{r.k}</div>
            <div className="text-[13px] text-foreground">{r.v}</div>
            <div className="mt-1">
              <PrSource>{r.src}</PrSource>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Showcase 3: suggested questions tied to open items */
export function CpScPoints() {
  const rows = [
    { tag: "Pricing", text: "Confirm the 10-seat price you quoted" },
    { tag: "Open item", text: "Ask if the revised proposal reached them" },
    { tag: "Their ask", text: "Show how WhatsApp leads reach the CRM" },
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="space-y-3 p-4">
        <PrAsk>What should I raise on the call?</PrAsk>
        <PrReplyTag />
        <div className="space-y-2">
          {rows.map((r) => (
            <div key={r.text} className="rounded-xl border border-border bg-background/60 px-3 py-2.5">
              <PrPill>{r.tag}</PrPill>
              <div className="mt-1.5 text-[12.5px] text-foreground">{r.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
