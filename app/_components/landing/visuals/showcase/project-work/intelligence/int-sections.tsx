import { ArrowUp, Check, FileText, Minus, Plus, Sparkles } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { INT_DETAILS, INT_FORMAT, INT_GUIDELINES, INT_PROCESSES, INT_PROMPT, INT_SKILL, INT_WHEN } from "./data";

const WRAP = "mx-auto max-w-[420px] min-h-[300px]";
const STEP_WRAP = "mx-auto max-w-[460px] min-h-[300px]";

const TAG = "rounded-md border border-sky-500/30 bg-sky-500/10 px-1.5 py-0.5 text-[11px] font-medium text-sky-600 dark:text-sky-300";

function Head({ title, sub, right }: { title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-md bg-rose-400/15 text-rose-600 dark:text-rose-300">
        <FileText className="size-4" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13.5px] font-semibold text-foreground">{title}</div>
        {sub ? <div className="text-[11.5px] text-muted-foreground">{sub}</div> : null}
      </div>
      {right}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-[11px] font-medium text-muted-foreground">{children}</div>;
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-1.5 space-y-1.5">
      {items.map((p) => (
        <li key={p} className="flex gap-2 text-[12.5px] text-foreground">
          <span className="mt-[7px] size-1 shrink-0 rounded-full bg-muted-foreground" />
          {p}
        </li>
      ))}
    </ul>
  );
}

/* Highlight 1 / step 2 source: the same instructions, saved once */
export function IntHlSave() {
  const old = ["Write it like our last proposal, short summary first", "Use our proposal format, include scope and pricing", "Same format as before, keep the summary short"];
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <div className="border-b border-border px-4 py-3 text-[13.5px] font-semibold text-foreground">Instructions typed again and again</div>
      <div className="space-y-2 p-4">
        {old.map((o) => (
          <div key={o} className="rounded-md border border-border bg-muted/50 px-3 py-2 text-[12.5px] text-muted-foreground line-through decoration-muted-foreground/40">
            {o}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 border-t border-border bg-rose-400/[0.06] px-4 py-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-md bg-rose-400/15 text-rose-600 dark:text-rose-300">
          <FileText className="size-4" strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold text-foreground">{INT_SKILL}</div>
          <div className="text-[11.5px] text-muted-foreground">Saved once as a skill</div>
        </div>
        <Check className="size-4 text-emerald-500" strokeWidth={2.4} />
      </div>
    </div>
  );
}

/* Highlight 2: shared with teammates */
export function IntHlShare() {
  const people = [
    { name: "Shashi" as const, label: "Shashi", note: "Used in a chat today" },
    { name: "Harshit" as const, label: "Harshit", note: "Used in a chat yesterday" },
    { name: "Saanvi" as const, label: "Saanvi", note: "Has access" },
  ];
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head title={INT_SKILL} sub="Shared skill" right={<span className={TAG}>Team</span>} />
      <div className="px-4 pt-3 text-[11px] font-medium text-muted-foreground">Who can use it</div>
      <div className="divide-y divide-border">
        {people.map((p) => (
          <div key={p.label} className="flex items-center gap-3 px-4 py-2.5">
            <Face name={p.name} className="size-7" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-foreground">{p.label}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{p.note}</div>
            </div>
            <span className="shrink-0 rounded-full border border-border bg-muted px-2 py-0.5 text-[10.5px] font-medium text-muted-foreground">Can use</span>
          </div>
        ))}
      </div>
      <div className="border-t border-border px-4 py-3 text-[12px] text-muted-foreground">Everyone starts from the same instructions.</div>
    </div>
  );
}

/* Highlight 3: standards kept with the work */
export function IntHlStandards() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head title={INT_SKILL} sub="Guidelines and example" />
      <div className="space-y-3.5 p-4">
        <div>
          <Label>Guidelines</Label>
          <ul className="mt-1.5 space-y-1.5">
            {INT_GUIDELINES.map((g) => (
              <li key={g} className="flex items-start gap-2 text-[12.5px] text-foreground">
                <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-500" strokeWidth={2.4} />
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Label>Example of a good result</Label>
          <div className="mt-1.5 rounded-md border border-border bg-muted/50 px-3 py-2.5 text-[12.5px] leading-snug text-foreground">
            <span className="font-semibold">Summary.</span> Three-month rollout for Acme Foods, in two phases. Out of scope: custom integrations.
          </div>
        </div>
      </div>
    </div>
  );
}

/* Step 1: pick a process */
export function IntStepPick() {
  return (
    <div className={`${SC_CARD} ${STEP_WRAP}`}>
      <div className="border-b border-border px-4 py-3 text-[13.5px] font-semibold text-foreground">Work your team repeats</div>
      <div className="divide-y divide-border">
        {INT_PROCESSES.map((p, i) => (
          <div key={p.name} className={`flex items-center gap-3 px-4 py-3 ${i === 0 ? "bg-rose-400/[0.06]" : ""}`}>
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
              <FileText className="size-4" strokeWidth={1.7} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-foreground">{p.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{p.sub}</div>
            </div>
            {i === 0 ? <span className="shrink-0 rounded-full border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-[10.5px] font-medium text-rose-600 dark:text-rose-300">Start here</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Step 2: write a skill */
export function IntStepWrite() {
  return (
    <div className={`${SC_CARD} ${STEP_WRAP}`}>
      <Head title={INT_SKILL} sub="Skill page" />
      <div className="space-y-3.5 p-4">
        <div>
          <Label>When to use</Label>
          <p className="mt-1 text-[12.5px] leading-snug text-foreground">{INT_WHEN}</p>
        </div>
        <div>
          <Label>Details it needs</Label>
          <Bullets items={INT_DETAILS} />
        </div>
        <div>
          <Label>How the result is organized</Label>
          <Bullets items={INT_FORMAT} />
        </div>
      </div>
    </div>
  );
}

/* Step 3: use in chat */
export function IntStepChat() {
  return (
    <div className={`${SC_CARD} ${STEP_WRAP}`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3 text-[13.5px] font-semibold text-foreground">
        <Sparkles className="size-4 text-muted-foreground" strokeWidth={1.8} />
        KeilHQ AI
      </div>
      <div className="px-4 pt-4">
        <div className="rounded-lg border border-border bg-background">
          <div className="flex items-center gap-2 px-3 py-2.5">
            <span className="min-w-0 flex-1 truncate text-[12.5px] text-foreground">{INT_PROMPT}</span>
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-foreground text-background">
              <ArrowUp className="size-3.5" strokeWidth={2.4} />
            </span>
          </div>
        </div>
        <div className="mt-2 rounded-lg border border-border bg-card shadow-[0_8px_24px_rgba(0,0,0,0.15)]">
          <div className="px-3 pt-2 text-[11px] font-medium text-muted-foreground">Skills</div>
          {[INT_SKILL, "Document review", "Weekly update"].map((s, i) => (
            <div key={s} className={`flex items-center gap-2 px-3 py-2 text-[12.5px] ${i === 0 ? "bg-muted font-medium text-foreground" : "text-muted-foreground"}`}>
              <span className="text-muted-foreground">@</span>
              {s}
            </div>
          ))}
        </div>
      </div>
      <div className="h-4" />
    </div>
  );
}

/* Step 4: refine */
export function IntStepRefine() {
  return (
    <div className={`${SC_CARD} ${STEP_WRAP}`}>
      <Head title={INT_SKILL} sub="Instructions updated" right={<span className={TAG}>Shared</span>} />
      <div className="p-4">
        <Label>How the result is organized</Label>
        <div className="mt-2 overflow-hidden rounded-md border border-border font-mono text-[12px]">
          <div className="flex items-center gap-2 px-3 py-1.5 text-muted-foreground">
            <span className="w-3" />
            {INT_FORMAT[0]}
          </div>
          <div className="flex items-center gap-2 bg-rose-500/10 px-3 py-1.5 text-rose-700 dark:text-rose-300">
            <Minus className="size-3 shrink-0" />
            Timeline by week
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1.5 text-emerald-700 dark:text-emerald-300">
            <Plus className="size-3 shrink-0" />
            Timeline by phase, with owners
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 text-muted-foreground">
            <span className="w-3" />
            {INT_FORMAT[3]}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2.5 text-[12px] text-muted-foreground">
          <span className="flex -space-x-1.5">
            <Face name="Shashi" className="size-5 ring-2 ring-card" />
            <Face name="Harshit" className="size-5 ring-2 ring-card" />
            <Face name="Saanvi" className="size-5 ring-2 ring-card" />
          </span>
          The team uses the new version next time.
        </div>
      </div>
    </div>
  );
}
