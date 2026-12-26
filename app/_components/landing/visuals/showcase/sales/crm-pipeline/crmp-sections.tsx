import type { ReactNode } from "react";
import { ArrowRight, CalendarDays, Check, GripVertical, ListChecks, Plus, Search } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { PR_WRAP, PrHeader } from "@/_components/landing/visuals/showcase/sales/prospecting/_parts";
import { CRMP_DEALS, CRMP_STAGES, CRMP_TONE_DOT, CRMP_TONE_PILL, crmpInitials, type CrmpTone } from "./data";

const D = CRMP_DEALS;
const WIDE = "mx-auto max-w-[460px]";

function Pill({ children, tone = "muted" }: { children: ReactNode; tone?: CrmpTone | "muted" }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${CRMP_TONE_PILL[tone]}`}>{children}</span>
  );
}

function Tile({ name, className = "size-8" }: { name: string; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg border border-border bg-muted text-[11px] font-semibold text-muted-foreground ${className}`}>{crmpInitials(name)}</span>
  );
}

/* Highlight 1: deals that need attention */
export function CrmpHlAttention() {
  const rows: [keyof typeof CRMP_DEALS, string, CrmpTone][] = [
    ["northwind", "Moved today", "emerald"],
    ["lumen", "Waiting on reply", "sky"],
    ["orbit", "14 days in stage", "amber"],
    ["kite", "11 days in stage", "amber"],
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="Deals" meta="4 of 7" />
      <div className="divide-y divide-border">
        {rows.map(([k, label, tone]) => (
          <div key={k} className="flex items-center gap-3 px-4 py-3">
            <Tile name={D[k].name} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{D[k].name}</div>
              <div className="text-[11.5px] text-muted-foreground">{D[k].value}</div>
            </div>
            <Pill tone={tone}>{label}</Pill>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Highlight 2: one board per sales process */
export function CrmpHlBoards() {
  const boards = [
    { name: "New business", deals: 7, stages: ["Qualified", "Demo", "Proposal", "Won"], active: true },
    { name: "Agency retainers", deals: 4, stages: ["Lead", "Scoping", "Quote", "Signed"], active: false },
    { name: "Partnerships", deals: 3, stages: ["Intro", "Talks", "Terms", "Live"], active: false },
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="Sales boards" meta="3 boards" />
      <div className="space-y-2.5 p-4">
        {boards.map((b) => (
          <div key={b.name} className={`rounded-lg border px-3.5 py-3 ${b.active ? "border-border bg-muted/60" : "border-border bg-background/60"}`}>
            <div className="flex items-center gap-2">
              <span className="text-[13.5px] font-semibold text-foreground">{b.name}</span>
              <span className="ml-auto text-[11.5px] text-muted-foreground">{b.deals} deals</span>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5">
              {b.stages.map((s, i) => (
                <span key={s} className="flex items-center gap-1.5">
                  <span className="whitespace-nowrap rounded-full border border-border bg-card px-2 py-0.5 text-[10.5px] text-muted-foreground">{s}</span>
                  {i < b.stages.length - 1 ? <ArrowRight className="size-3 text-muted-foreground/60" /> : null}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Highlight 3: a clear next step on the deal */
export function CrmpHlTask() {
  const tasks = [
    { title: "Send revised proposal", who: "Shashi" as const, due: "Fri 14 Mar", tone: "amber" as const },
    { title: "Book follow-up call", who: "Satyajit" as const, due: "Mon 17 Mar", tone: "muted" as const },
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <Tile name={D.orbit.name} className="size-9" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-foreground">{D.orbit.name}</div>
          <div className="text-[11.5px] text-muted-foreground">{D.orbit.value} &middot; Proposal sent</div>
        </div>
      </div>
      <div className="space-y-2.5 p-4">
        <div className="text-[11px] font-medium text-muted-foreground">Next steps</div>
        {tasks.map((t) => (
          <div key={t.title} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
            <span className="size-4 shrink-0 rounded border border-border bg-card" />
            <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{t.title}</span>
            <Pill tone={t.tone}>{t.due}</Pill>
            <Face name={t.who} className="size-6" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* How it works 1: set up the stages */
export function CrmpStepStages() {
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <PrHeader title="New business board" meta="4 stages" />
      <div className="divide-y divide-border">
        {CRMP_STAGES.map((s) => (
          <div key={s.id} className="flex items-center gap-3 px-4 py-3">
            <GripVertical className="size-4 shrink-0 text-muted-foreground/60" strokeWidth={1.8} />
            <span className={`size-2.5 shrink-0 rounded-full ${CRMP_TONE_DOT[s.tone]}`} />
            <span className="flex-1 text-[13.5px] font-medium text-foreground">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-border px-4 py-3 text-[12.5px] text-muted-foreground">
        <Plus className="size-3.5" />
        Add a stage
      </div>
    </div>
  );
}

/* How it works 2: record an update and move the deal */
export function CrmpStepMove() {
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <Tile name={D.northwind.name} className="size-9" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-foreground">{D.northwind.name}</div>
          <div className="text-[11.5px] text-muted-foreground">{D.northwind.value}</div>
        </div>
        <Face name="Satyajit" className="size-7" />
      </div>
      <div className="space-y-4 p-4">
        <div>
          <div className="mb-2 text-[11px] font-medium text-muted-foreground">Stage</div>
          <div className="flex items-center gap-2">
            <Pill tone="violet">Demo scheduled</Pill>
            <ArrowRight className="size-3.5 text-muted-foreground" />
            <Pill tone="amber">Proposal sent</Pill>
          </div>
        </div>
        <div>
          <div className="mb-2 text-[11px] font-medium text-muted-foreground">Latest update</div>
          <div className="rounded-lg border border-border bg-background/60 px-3 py-2.5 text-[13px] text-foreground">{D.northwind.note}</div>
        </div>
      </div>
    </div>
  );
}

/* How it works 3: link a task */
export function CrmpStepTask() {
  const fields: [string, ReactNode][] = [
    ["Deal", <span key="d" className="text-[13px] text-foreground">{D.northwind.name}</span>],
    [
      "Owner",
      <span key="o" className="flex items-center gap-2 text-[13px] text-foreground">
        <Face name="Satyajit" className="size-5" />
        Satyajit
      </span>,
    ],
    [
      "Due",
      <span key="u" className="flex items-center gap-2 text-[13px] text-foreground">
        <CalendarDays className="size-3.5 text-muted-foreground" strokeWidth={1.8} />
        Fri 14 Mar
      </span>,
    ],
  ];
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <PrHeader title="New task" meta="Linked to deal" />
      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2.5 rounded-lg border border-border bg-background/60 px-3 py-2.5">
          <ListChecks className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
          <span className="text-[13.5px] font-medium text-foreground">Send proposal</span>
        </div>
        <div className="divide-y divide-border rounded-lg border border-border">
          {fields.map(([k, v]) => (
            <div key={k} className="flex items-center gap-3 px-3 py-2.5">
              <span className="w-12 shrink-0 text-[11.5px] text-muted-foreground">{k}</span>
              {v}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* How it works 4: review with a saved view */
export function CrmpStepReview() {
  const views: [string, number, boolean][] = [
    ["Due this week", 3, false],
    ["Stalled", 2, true],
    ["Waiting on reply", 2, false],
  ];
  const rows: [keyof typeof CRMP_DEALS, string][] = [
    ["orbit", "14 days in Proposal sent"],
    ["kite", "11 days in Qualified"],
  ];
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2.5">
        {views.map(([label, n, active]) => (
          <span
            key={label}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1 text-[12px] ${active ? "border-border bg-muted font-semibold text-foreground" : "border-transparent text-muted-foreground"}`}
          >
            {label}
            <span className="text-[11px] text-muted-foreground">{n}</span>
          </span>
        ))}
        <Search className="ml-auto size-3.5 shrink-0 text-muted-foreground" />
      </div>
      <div className="divide-y divide-border">
        {rows.map(([k, label]) => (
          <div key={k} className="flex items-center gap-3 px-4 py-3">
            <Tile name={D[k].name} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{D[k].name}</div>
              <div className="text-[11.5px] text-muted-foreground">{label}</div>
            </div>
            <Face name={D[k].owner} className="size-6" />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-border px-4 py-3 text-[12px] text-muted-foreground">
        <Check className="size-3.5" strokeWidth={2} />
        Saved view for the whole team
      </div>
    </div>
  );
}
