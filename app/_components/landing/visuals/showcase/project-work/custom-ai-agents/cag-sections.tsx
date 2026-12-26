import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { CAG_DESCRIBE, CAG_FORMAT, CAG_INSTRUCTIONS, CAG_NAME, CAG_NOTES, CAG_REQUEST, CAG_ROLE, CAG_ROWS } from "@/_components/landing/visuals/hero/custom-agents/custom-agents.data";
import { Check, ArrowUp } from "lucide-react";
import { CAG_WRAP, CAG_WRAP_STEP, CagAiTag, CagBullets, CagHead, CagIcon, CagLabel, CagToolRows } from "./_parts";

/* Highlight 1: one clear responsibility */
export function CagHl1() {
  return (
    <div className={`${SC_CARD} ${CAG_WRAP}`}>
      <CagHead sub="Personal agent" />
      <div className="space-y-3.5 p-4">
        <div>
          <CagLabel>Job</CagLabel>
          <p className="mt-1 text-[12.5px] leading-snug text-foreground">{CAG_ROLE}</p>
        </div>
        <div>
          <CagLabel>Instructions</CagLabel>
          <CagBullets items={CAG_INSTRUCTIONS} />
        </div>
        <div>
          <CagLabel>A good result looks like</CagLabel>
          <p className="mt-1 text-[12.5px] leading-snug text-foreground">{CAG_FORMAT}</p>
        </div>
      </div>
    </div>
  );
}

/* Highlight 2: tools */
export function CagHl2() {
  return (
    <div className={`${SC_CARD} ${CAG_WRAP}`}>
      <CagHead sub="Tools" />
      <div className="space-y-3 p-4">
        <CagLabel>Choose what it can use</CagLabel>
        <CagToolRows />
        <p className="text-[11.5px] text-muted-foreground">Web search lets the agent read public pricing pages and cite them.</p>
      </div>
    </div>
  );
}

function Result() {
  return (
    <div className="space-y-3 p-4">
      <div className="flex items-center gap-2">
        <CagIcon className="size-6" />
        <span className="text-[12.5px] font-semibold text-foreground">{CAG_NAME}</span>
        <span className="text-[11.5px] text-muted-foreground">Pricing comparison</span>
      </div>
      <div className="overflow-hidden rounded-md border border-border bg-background/60">
        {CAG_ROWS.map((r, i) => (
          <div key={r.name} className={`flex items-center gap-2 px-3 py-2 ${i > 0 ? "border-t border-border" : ""}`}>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] font-semibold text-foreground">{r.name}</div>
              <div className="truncate text-[11px] text-sky-600 dark:text-sky-300">{r.src}</div>
            </div>
            <span className="text-[12.5px] font-medium text-foreground">{r.price}</span>
          </div>
        ))}
      </div>
      <ul className="space-y-1">
        {CAG_NOTES.map((n) => (
          <li key={n} className="text-[12px] leading-snug text-muted-foreground">{n}</li>
        ))}
      </ul>
    </div>
  );
}

function Ask() {
  return (
    <div className="flex items-center gap-2 border-t border-border px-4 py-3">
      <Face name="Satyajit" className="size-6" />
      <div className="flex min-w-0 flex-1 items-center gap-1.5 text-[12.5px] text-foreground">
        <span className="shrink-0 rounded-md bg-sky-400/15 px-1.5 py-0.5 text-sky-600 dark:text-sky-300">@{CAG_NAME}</span>
        <span className="truncate">{CAG_REQUEST}</span>
      </div>
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-foreground text-background">
        <ArrowUp className="size-3.5" strokeWidth={2.4} />
      </span>
    </div>
  );
}

/* Highlight 3: call on it in chat */
export function CagHl3() {
  return (
    <div className={`${SC_CARD} ${CAG_WRAP}`}>
      <Result />
      <Ask />
    </div>
  );
}

/* Step 1: describe */
export function CagStep1() {
  return (
    <div className={`${SC_CARD} ${CAG_WRAP_STEP}`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">New agent</span>
        <CagAiTag />
      </div>
      <div className="space-y-3 p-4">
        <div className="rounded-md border border-border bg-background/60 px-3 py-2.5 text-[12.5px] leading-snug text-foreground">
          {CAG_DESCRIBE}
        </div>
        <div className="flex items-start gap-2.5">
          <CagIcon className="size-7" />
          <div className="min-w-0 flex-1 rounded-md border border-border bg-muted/50 px-3 py-2.5">
            <div className="text-[12.5px] font-semibold text-foreground">Draft: {CAG_NAME}</div>
            <p className="mt-1 text-[12px] leading-snug text-muted-foreground">{CAG_ROLE}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Step 2: review instructions and tools */
export function CagStep2() {
  return (
    <div className={`${SC_CARD} ${CAG_WRAP_STEP}`}>
      <CagHead sub="Review the draft" />
      <div className="space-y-3 p-4">
        <div>
          <CagLabel>Instructions</CagLabel>
          <div className="mt-1.5 space-y-1.5 rounded-md border border-border bg-background/60 p-3">
            {CAG_INSTRUCTIONS.map((t, i) => (
              <div key={t} className="flex gap-2 text-[12.5px] leading-snug text-foreground">
                <span className="text-muted-foreground">{i + 1}.</span>
                {t}
              </div>
            ))}
          </div>
        </div>
        <div>
          <CagLabel>Tools</CagLabel>
          <div className="mt-1.5">
            <CagToolRows />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Step 3: save */
export function CagStep3() {
  return (
    <div className={`${SC_CARD} ${CAG_WRAP_STEP}`}>
      <CagHead sub="Ready to create" />
      <div className="space-y-3 p-4">
        <div>
          <CagLabel>Job</CagLabel>
          <p className="mt-1 text-[12.5px] leading-snug text-foreground">{CAG_ROLE}</p>
        </div>
        <div>
          <CagLabel>Tools</CagLabel>
          <div className="mt-1.5">
            <CagToolRows onlyOn />
          </div>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="inline-flex items-center gap-1.5 text-[12px] text-emerald-600 dark:text-emerald-400">
            <Check className="size-3.5" strokeWidth={2.6} />
            Agent saved
          </span>
          <span className="rounded-md bg-foreground px-3 py-1.5 text-[12.5px] font-medium text-background">Create agent</span>
        </div>
      </div>
    </div>
  );
}

/* Step 4: run from chat */
export function CagStep4() {
  return (
    <div className={`${SC_CARD} ${CAG_WRAP_STEP}`}>
      <Result />
      <Ask />
    </div>
  );
}
