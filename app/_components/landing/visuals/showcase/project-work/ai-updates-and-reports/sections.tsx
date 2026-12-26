import type { ReactNode } from "react";
import { ArrowRight, Check, CheckSquare, FileText, Handshake, Landmark, Pencil, Share2, Sparkles, StickyNote } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

const WRAP = "mx-auto w-full max-w-[420px] min-h-[300px]";
const WIDE = "mx-auto w-full max-w-[460px] min-h-[300px]";

type Tone = "muted" | "sky" | "emerald" | "amber" | "violet";
const TONES: Record<Tone, string> = {
  muted: "border-border bg-muted text-muted-foreground",
  sky: "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300",
  emerald: "border-emerald-400/30 bg-emerald-400/15 text-emerald-600 dark:text-emerald-300",
  amber: "border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300",
  violet: "border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300",
};

function Pill({ children, tone = "muted" }: { children: ReactNode; tone?: Tone }) {
  return <span className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${TONES[tone]}`}>{children}</span>;
}

function Head({ title, meta }: { title: string; meta?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
      <span className="truncate text-[13.5px] font-semibold text-foreground">{title}</span>
      {meta ? <span className="shrink-0 text-[11.5px] text-muted-foreground">{meta}</span> : null}
    </div>
  );
}

function Tile({ icon: I, tone }: { icon: typeof FileText; tone: Tone }) {
  return (
    <span className={`grid size-8 shrink-0 place-items-center rounded-lg border ${TONES[tone]}`}>
      <I className="size-4" strokeWidth={1.8} />
    </span>
  );
}

function Group({ title, tone, count, items }: { title: string; tone: Tone; count: number; items: string[] }) {
  return (
    <div className="px-4 py-3">
      <div className="flex items-center gap-2">
        <Pill tone={tone}>{title}</Pill>
        <span className="text-[11px] text-muted-foreground">{count}</span>
      </div>
      <ul className="mt-2 space-y-1.5">
        {items.map((t) => (
          <li key={t} className="flex gap-2 text-[12.5px] text-foreground">
            <span className="mt-[7px] size-1 shrink-0 rounded-full bg-muted-foreground" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Ask({ children }: { children: ReactNode }) {
  return <div className="ml-auto max-w-[85%] rounded-xl rounded-br-sm border border-border bg-muted px-3.5 py-2.5 text-[13px] text-foreground">{children}</div>;
}

function AiTag() {
  return (
    <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
      <Sparkles className="size-3.5" strokeWidth={1.8} />
      KeilHQ AI
    </div>
  );
}

/* Highlight 1: catch up on the work that matters */
export function AurHl1() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head title="Since Monday" meta="Website relaunch" />
      <div className="divide-y divide-border">
        <Group title="Moved" tone="emerald" count={3} items={["Pricing page shipped", "Checkout copy approved"]} />
        <Group title="Due this week" tone="amber" count={2} items={["Launch checklist, 24 May", "QA plan review"]} />
        <Group title="Still open" tone="sky" count={2} items={["Legal review of the terms", "Payment test"]} />
      </div>
    </div>
  );
}

const SRC = [
  { icon: CheckSquare, tone: "sky" as Tone, label: "Tasks", sub: "Website relaunch", n: "24" },
  { icon: StickyNote, tone: "amber" as Tone, label: "Notes", sub: "Weekly sync notes", n: "6" },
  { icon: Handshake, tone: "violet" as Tone, label: "CRM deals", sub: "Q2 pipeline", n: "11" },
  { icon: Landmark, tone: "emerald" as Tone, label: "Finance book", sub: "May entries", n: "9" },
];

/* Highlight 2: build a report from existing work */
export function AurHl2() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head title="Report sources" meta="Last 7 days" />
      <div className="space-y-2 p-4">
        {SRC.map((s) => (
          <div key={s.label} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
            <Tile icon={s.icon} tone={s.tone} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] font-semibold text-foreground">{s.label}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{s.sub}</div>
            </div>
            <span className="text-[12px] font-semibold text-foreground">{s.n}</span>
          </div>
        ))}
        <div className="flex items-center justify-center gap-2 pt-1 text-[11.5px] text-muted-foreground">
          <ArrowRight className="size-3.5" strokeWidth={1.8} />
          One report
        </div>
      </div>
    </div>
  );
}

function Doc({ children }: { children?: ReactNode }) {
  return (
    <div className="space-y-3.5 p-4">
      <div>
        <Pill tone="emerald">Progress</Pill>
        <p className="mt-1.5 text-[12.5px] text-foreground">Pricing page shipped. 9 of 12 design tasks done.</p>
      </div>
      <div>
        <Pill tone="amber">Blockers</Pill>
        <p className="mt-1.5 text-[12.5px] text-foreground">Legal review of the terms is pending.</p>
      </div>
      <div>
        <Pill tone="sky">Next steps</Pill>
        <p className="mt-1.5 text-[12.5px] text-foreground">QA pass starts Monday. Checklist due 24 May.</p>
      </div>
      {children}
    </div>
  );
}

/* Highlight 3: share an update others can read */
export function AurHl3() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <Tile icon={FileText} tone="sky" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-foreground">Weekly update</div>
          <div className="text-[11.5px] text-muted-foreground">Motion document</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1 text-[11.5px] font-medium text-background">
          <Share2 className="size-3" strokeWidth={2} />
          Share
        </span>
      </div>
      <Doc />
    </div>
  );
}

/* Step 1: choose a scope */
export function AurStep1() {
  const scopes = [
    { label: "Project", sel: true },
    { label: "Pipeline", sel: false },
    { label: "Finance book", sel: false },
  ];
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <Head title="New update" />
      <div className="space-y-4 p-4">
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">What to review</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {scopes.map((s) => (
              <span key={s.label} className={`rounded-full border px-2.5 py-1 text-[11.5px] font-medium ${s.sel ? "border-foreground/30 bg-muted text-foreground" : "border-border text-muted-foreground"}`}>
                {s.label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">Project</div>
          <div className="mt-1.5 flex items-center gap-2.5 rounded-lg border border-border bg-background/60 px-3 py-2.5">
            <Tile icon={CheckSquare} tone="sky" />
            <span className="text-[12.5px] font-semibold text-foreground">Website relaunch</span>
          </div>
        </div>
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">Period</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <Pill tone="sky">12 to 18 May</Pill>
            <Pill>Last 30 days</Pill>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Step 2: get an update */
export function AurStep2() {
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <div className="space-y-3 p-4">
        <Ask>What changed in Website relaunch this week?</Ask>
        <AiTag />
        <div className="rounded-lg border border-border bg-background/60">
          <div className="divide-y divide-border">
            <Group title="Moved" tone="emerald" count={3} items={["Pricing page shipped", "Checkout copy approved"]} />
            <Group title="Coming up" tone="amber" count={2} items={["Launch checklist, 24 May"]} />
            <Group title="Needs follow-up" tone="sky" count={2} items={["Legal review of the terms"]} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Step 3: draft a report */
export function AurStep3() {
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <div className="space-y-3 p-4">
        <Ask>Write a weekly project update for the leadership team</Ask>
        <div className="flex flex-wrap gap-1.5">
          <Pill tone="violet">Audience: leadership</Pill>
          <Pill tone="sky">Weekly update</Pill>
        </div>
        <AiTag />
        <div className="rounded-lg border border-border bg-background/60 p-3.5">
          <div className="flex items-center gap-2.5">
            <Tile icon={FileText} tone="sky" />
            <div className="min-w-0">
              <div className="truncate text-[12.5px] font-semibold text-foreground">Website relaunch: weekly update</div>
              <div className="text-[11.5px] text-muted-foreground">Draft in Motion</div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Pill tone="emerald">Progress</Pill>
            <Pill tone="amber">Blockers</Pill>
            <Pill tone="sky">Next steps</Pill>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Step 4: review and share */
export function AurStep4() {
  const recs = ["Pricing page task", "Weekly sync note", "Terms review task"];
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <div className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-foreground">Weekly update</div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-[11.5px] font-medium text-muted-foreground">
          <Pencil className="size-3" strokeWidth={2} />
          Edit
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1 text-[11.5px] font-medium text-background">
          <Share2 className="size-3" strokeWidth={2} />
          Share
        </span>
      </div>
      <div className="space-y-3 p-4">
        <p className="text-[12.5px] text-foreground">Pricing page shipped. 9 of 12 design tasks done.</p>
        <div className="text-[11px] font-medium text-muted-foreground">Source records</div>
        <div className="space-y-1.5">
          {recs.map((r) => (
            <div key={r} className="flex items-center gap-2.5 rounded-lg border border-border bg-background/60 px-3 py-2">
              <Check className="size-3.5 shrink-0 text-emerald-500" strokeWidth={2.6} />
              <span className="truncate text-[12.5px] text-foreground">{r}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
