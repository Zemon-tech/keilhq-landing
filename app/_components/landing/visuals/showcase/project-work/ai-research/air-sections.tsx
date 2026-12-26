import { Calendar, Check, FileText, Sparkles } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { PR_WRAP, PrAsk, PrHeader, PrPill, PrReplyTag } from "@/_components/landing/visuals/showcase/sales/prospecting/_parts";
import { AIR_ASK, AIR_DOC, AIR_DRAFT, AIR_GOAL, AIR_REPLY, AIR_TASKS } from "./data";

const STEP = "mx-auto w-full max-w-[460px] min-h-[300px]";

function DocTile() {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sky-400/15 text-sky-600 dark:text-sky-300">
      <FileText className="size-4" strokeWidth={1.7} />
    </span>
  );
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

function TaskRow({ i, flag }: { i: number; flag?: string }) {
  const t = AIR_TASKS[i];
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <Face name={t.owner} className="size-7" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold text-foreground">{t.title}</div>
        <div className="truncate text-[11.5px] text-muted-foreground">{t.owner}</div>
      </div>
      {flag ? <PrPill tone="amber">{flag}</PrPill> : <PrPill>{t.due}</PrPill>}
    </div>
  );
}

/* Highlight 1: put the plan in writing */
export function AirHlPlan() {
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <DocTile />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-foreground">{AIR_DOC.title}</div>
          <div className="text-[11.5px] text-muted-foreground">Motion document</div>
        </div>
      </div>
      <div className="space-y-3.5 p-4">
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">Goal</div>
          <p className="mt-1 text-[12.5px] leading-snug text-foreground">{AIR_DOC.goal}</p>
        </div>
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">Decisions</div>
          <Bullets items={AIR_DOC.decisions} />
        </div>
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">Next steps</div>
          <Bullets items={AIR_DOC.next} />
        </div>
      </div>
    </div>
  );
}

/* Highlight 2 and step 2 detail: a task with an owner and a date */
export function AirHlTask() {
  const t = AIR_TASKS[1];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="New task" meta="Referral launch" />
      <div className="space-y-4 p-4">
        <div>
          <div className="text-[14px] font-semibold text-foreground">{t.title}</div>
          <p className="mt-1.5 text-[12.5px] leading-snug text-muted-foreground">{t.desc}</p>
        </div>
        <div className="space-y-2.5 border-t border-border pt-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-muted-foreground">Assignee</span>
            <span className="flex items-center gap-2 text-[12.5px] text-foreground">
              <Face name={t.owner} className="size-5" />
              {t.owner}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-muted-foreground">Due date</span>
            <span className="flex items-center gap-1.5 text-[12.5px] text-foreground">
              <Calendar className="size-3.5 text-muted-foreground" strokeWidth={1.8} />
              {t.due}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-muted-foreground">Priority</span>
            <PrPill tone="amber">{t.priority}</PrPill>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Highlight 3 and step 3: check what goes into the project */
export function AirHlReview() {
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="Review changes" meta="4 items" />
      <div className="divide-y divide-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <DocTile />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-semibold text-foreground">{AIR_DOC.title}</div>
            <div className="text-[11.5px] text-muted-foreground">New document</div>
          </div>
          <PrPill tone="sky">Document</PrPill>
        </div>
        {AIR_TASKS.map((_, i) => (
          <TaskRow key={i} i={i} />
        ))}
      </div>
      <div className="flex justify-end gap-2 border-t border-border px-4 py-3">
        <span className="rounded-md border border-border px-3 py-1.5 text-[12px] text-muted-foreground">Discard</span>
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Approve</span>
      </div>
    </div>
  );
}

/* Step 1: explain what you want to get done */
export function AirStepGoal() {
  return (
    <div className={`${SC_CARD} ${STEP}`}>
      <PrHeader title="AI chat" meta="Referral program launch" />
      <div className="space-y-3.5 p-4">
        <PrAsk>{AIR_GOAL}</PrAsk>
        <div className="space-y-1.5">
          <PrReplyTag />
          <p className="max-w-[90%] text-[13px] leading-snug text-foreground">{AIR_REPLY}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          <PrPill tone="violet">Launch 28 Jun</PrPill>
          <PrPill>Saanvi</PrPill>
          <PrPill>Harshit</PrPill>
          <PrPill>Shivansh</PrPill>
        </div>
      </div>
    </div>
  );
}

/* Step 2: ask for a document and tasks */
export function AirStepRequest() {
  return (
    <div className={`${SC_CARD} ${STEP}`}>
      <PrHeader title="AI chat" meta="Referral program launch" />
      <div className="space-y-3.5 p-4">
        <PrAsk>{AIR_ASK}</PrAsk>
        <div className="space-y-2">
          <PrReplyTag />
          <p className="max-w-[90%] text-[13px] leading-snug text-foreground">{AIR_DRAFT}</p>
          <div className="flex flex-wrap gap-1.5">
            <PrPill tone="sky">1 document</PrPill>
            <PrPill tone="violet">3 tasks</PrPill>
          </div>
        </div>
      </div>
      <div className="mx-4 mb-4 flex items-center gap-2.5 rounded-xl border border-border bg-background/60 px-3.5 py-2.5">
        <Sparkles className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.8} />
        <span className="text-[12.5px] text-muted-foreground">Ask a follow-up&hellip;</span>
      </div>
    </div>
  );
}

/* Step 3: check the proposed details and fill in what is missing */
export function AirStepReview() {
  return (
    <div className={`${SC_CARD} ${STEP}`}>
      <PrHeader title="Review changes" meta="1 needs attention" />
      <div className="divide-y divide-border">
        <TaskRow i={0} />
        <TaskRow i={1} />
        <div className="flex items-center gap-3 bg-amber-400/5 px-4 py-3">
          <span className="grid size-7 shrink-0 place-items-center rounded-full border border-dashed border-border text-[11px] text-muted-foreground">?</span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-semibold text-foreground">{AIR_TASKS[2].title}</div>
            <div className="truncate text-[11.5px] text-muted-foreground">Choose an assignee</div>
          </div>
          <PrPill tone="amber">Missing owner</PrPill>
        </div>
      </div>
      <div className="flex justify-end gap-2 border-t border-border px-4 py-3">
        <span className="rounded-md border border-border px-3 py-1.5 text-[12px] text-muted-foreground">Edit</span>
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Approve</span>
      </div>
    </div>
  );
}

/* Step 4: the approved work is in the project */
export function AirStepSaved() {
  return (
    <div className={`${SC_CARD} ${STEP}`}>
      <div className="flex items-center gap-2 border-b border-border bg-emerald-400/10 px-4 py-3 text-[12.5px] font-medium text-emerald-600 dark:text-emerald-300">
        <Check className="size-4" strokeWidth={2.4} />
        Added to Referral launch
      </div>
      <div className="divide-y divide-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <DocTile />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-semibold text-foreground">{AIR_DOC.title}</div>
            <div className="text-[11.5px] text-muted-foreground">Document</div>
          </div>
          <span className="shrink-0 text-[12px] font-medium text-muted-foreground">Open</span>
        </div>
        {AIR_TASKS.map((t) => (
          <div key={t.id} className="flex items-center gap-3 px-4 py-3">
            <Face name={t.owner} className="size-7" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{t.title}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">
                {t.owner} &middot; due {t.due}
              </div>
            </div>
            <PrPill tone="sky">To do</PrPill>
          </div>
        ))}
      </div>
    </div>
  );
}
