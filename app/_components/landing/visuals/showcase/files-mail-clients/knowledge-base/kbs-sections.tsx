import { ArrowUp, Check, FileText, FolderKanban, Sparkles } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KBS_ANSWER, KBS_FOLLOW, KBS_NEXT, KBS_OPEN, KBS_QUESTION, KBS_SOURCES } from "./data";

const WRAP = "mx-auto max-w-[420px] min-h-[300px]";
const STEP_WRAP = "mx-auto max-w-[460px] min-h-[300px]";

type Src = (typeof KBS_SOURCES)[number];

function Chip({ s }: { s: Src }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11.5px] ${s.tone}`}>
      <s.icon className="size-3" strokeWidth={1.8} />
      {s.label}
    </span>
  );
}

function Tile({ s }: { s: Src }) {
  return (
    <span className={`grid size-8 shrink-0 place-items-center rounded-md border ${s.tone}`}>
      <s.icon className="size-4" strokeWidth={1.7} />
    </span>
  );
}

function Ask({ text, placeholder }: { text?: string; placeholder?: string }) {
  return (
    <div className="m-3 flex items-center gap-2.5 rounded-lg border border-border bg-background/60 px-3 py-2.5">
      <Sparkles className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
      <span className={`min-w-0 flex-1 truncate text-[13px] ${text ? "text-foreground" : "text-muted-foreground"}`}>{text ?? placeholder}</span>
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-foreground text-background">
        <ArrowUp className="size-3.5" strokeWidth={2.4} />
      </span>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-[11px] font-medium text-muted-foreground">{children}</div>;
}

/* Highlight 1: find a decision you missed */
export function KbsHl1() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Ask text="What did we agree on pricing?" />
      <div className="space-y-3 px-4 pb-4">
        <span className="inline-flex rounded-md border border-emerald-400/30 bg-emerald-400/15 px-2 py-0.5 text-[11.5px] font-medium text-emerald-600 dark:text-emerald-300">Decision</span>
        <p className="text-[13.5px] font-medium leading-snug text-foreground">Move to per-seat pricing from the next quarter.</p>
        <div>
          <Label>Discussed in</Label>
          <div className="mt-1.5 space-y-2">
            {KBS_SOURCES.slice(0, 2).map((s) => (
              <div key={s.key} className="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2">
                <Tile s={s} />
                <div className="min-w-0">
                  <div className="truncate text-[12.5px] font-semibold text-foreground">{s.label}</div>
                  <div className="truncate text-[11.5px] text-muted-foreground">{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Highlight 2: start with context you already have */
export function KbsHl2() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Ask text="Where are we with the pricing page?" />
      <div className="space-y-2.5 px-4 pb-4">
        <Label>Pulled in from your workspace</Label>
        {KBS_SOURCES.map((s) => (
          <div key={s.key} className="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2">
            <Tile s={s} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] font-semibold text-foreground">{s.label}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{s.sub}</div>
            </div>
            <Check className="size-4 shrink-0 text-emerald-500" strokeWidth={2.4} />
          </div>
        ))}
        <p className="pt-1 text-[11.5px] text-muted-foreground">No copying notes or links into the chat.</p>
      </div>
    </div>
  );
}

/* Highlight 3: check where the answer came from */
export function KbsHl3() {
  const s = KBS_SOURCES[1];
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <div className="space-y-3 p-4">
        <p className="text-[13px] leading-snug text-foreground">
          {KBS_ANSWER[0]} <span className="rounded bg-muted px-1 text-[11px] font-semibold text-muted-foreground">1</span>
        </p>
        <div className="rounded-lg border border-border">
          <div className="flex items-center gap-2.5 border-b border-border px-3 py-2.5">
            <Tile s={s} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] font-semibold text-foreground">{s.label}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{s.sub}</div>
            </div>
            <span className="rounded-md border border-border px-2 py-0.5 text-[11.5px] text-muted-foreground">Open</span>
          </div>
          <div className="space-y-1.5 px-3 py-3">
            <Label>Exact wording</Label>
            <p className="text-[12.5px] leading-snug text-foreground">&ldquo;Flat plans no longer fit. We will price per seat and keep a free tier for up to 3 people.&rdquo;</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {KBS_SOURCES.map((x) => (
            <Chip key={x.key} s={x} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Step 1: ask */
export function KbsStep1() {
  const ideas = ["Why did we change the pricing model?", "What did Acme ask for last month?", "Who owns the launch checklist?"];
  return (
    <div className={`${SC_CARD} ${STEP_WRAP}`}>
      <Ask text={KBS_QUESTION} />
      <div className="space-y-2 px-4 pb-4">
        <Label>Try asking</Label>
        {ideas.map((q) => (
          <div key={q} className="flex items-center gap-2.5 rounded-lg border border-border px-3 py-2 text-[12.5px] text-foreground">
            <Sparkles className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.8} />
            <span className="truncate">{q}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Step 2: narrow it down */
export function KbsStep2() {
  const items = [
    { name: "Pricing relaunch", sub: "Project, 14 tasks", on: true },
    { name: "Pricing page redesign", sub: "Project, 6 tasks", on: false },
  ];
  return (
    <div className={`${SC_CARD} ${STEP_WRAP}`}>
      <div className="m-3 flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2.5 text-[13px]">
        <Sparkles className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
        <span className="shrink-0 text-foreground">Why did we change pricing in</span>
        <span className="truncate rounded-md border border-sky-400/30 bg-sky-400/15 px-1.5 py-0.5 text-[12px] text-sky-600 dark:text-sky-300">Pricing relaunch</span>
      </div>
      <div className="space-y-2 px-4 pb-4">
        <Label>Projects that match</Label>
        {items.map((p) => (
          <div key={p.name} className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 ${p.on ? "border-foreground/30 bg-muted/60" : "border-border"}`}>
            <span className="grid size-8 shrink-0 place-items-center rounded-md border border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300">
              <FolderKanban className="size-4" strokeWidth={1.7} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] font-semibold text-foreground">{p.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{p.sub}</div>
            </div>
            {p.on && <Check className="size-4 shrink-0 text-emerald-500" strokeWidth={2.4} />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Step 3: read the answer and its sources */
export function KbsStep3() {
  return (
    <div className={`${SC_CARD} ${STEP_WRAP}`}>
      <div className="space-y-3 p-4">
        <p className="text-[13.5px] font-medium leading-snug text-foreground">{KBS_ANSWER[0]}</p>
        <p className="text-[12.5px] leading-snug text-muted-foreground">{KBS_ANSWER[1]}</p>
        <div className="space-y-2 border-t border-border pt-3">
          <Label>Sources</Label>
          {KBS_SOURCES.map((s, i) => (
            <div key={s.key} className="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2">
              <span className="w-3 text-center text-[11px] font-semibold text-muted-foreground">{i + 1}</span>
              <Tile s={s} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12.5px] font-semibold text-foreground">{s.label}</div>
                <div className="truncate text-[11.5px] text-muted-foreground">{s.sub}</div>
              </div>
              <FileText className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.7} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Step 4: follow up */
export function KbsStep4() {
  return (
    <div className={`${SC_CARD} ${STEP_WRAP}`}>
      <div className="space-y-3 p-4">
        <p className="rounded-lg bg-muted/60 px-3 py-2 text-[12.5px] text-muted-foreground">{KBS_QUESTION}</p>
        <div className="flex justify-end">
          <span className="rounded-lg border border-border bg-background/60 px-3 py-2 text-[12.5px] text-foreground">{KBS_FOLLOW}</span>
        </div>
        <p className="text-[12.5px] leading-snug text-foreground">{KBS_NEXT}</p>
        <div>
          <Label>Still open</Label>
          <div className="mt-1.5 space-y-1.5">
            {KBS_OPEN.map((o) => (
              <div key={o} className="flex items-center gap-2 text-[12.5px] text-foreground">
                <span className="size-3.5 shrink-0 rounded-full border border-dashed border-muted-foreground/70" />
                {o}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Ask placeholder="Ask for more detail" />
    </div>
  );
}