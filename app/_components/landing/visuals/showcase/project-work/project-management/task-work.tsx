import {
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";
import { STEP_CARD } from "./_parts";

/* Step 3: do the work with the task, context and activity at hand */
export function TaskWork() {
  const faces: Member[] = ["Shashi", "Satyajit", "Harshit"];
  const log: { who: Member; text: string; time: string }[] = [
    { who: "Satyajit", text: "changed the status to In Progress", time: "now" },
    { who: "Shashi", text: "added the design system link", time: "5m" },
  ];
  return (
    <div className={`${STEP_CARD} max-w-[540px]`}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <span className="truncate text-[13px] text-muted-foreground">
          Tasks <span className="px-1">/</span>
          <span className="font-medium text-foreground">Website build</span>
        </span>
        <StatusPill label="In Progress" tone="progress" />
      </div>

      <div className="grid grid-cols-[1fr_170px]">
        <div className="px-4 py-4">
          <div className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            Description
          </div>
          <div className="mt-2 font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">
            Objective
          </div>
          <p className="mt-1.5 text-[13px] leading-[1.5] text-muted-foreground">
            Ship all 5 pages at production quality on a staging URL.
          </p>
          <ul className="mt-3 space-y-1.5 text-[13px] text-foreground">
            {["Each page matches the wireframe", "Works on mobile and desktop"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="size-3.5 shrink-0 text-copper" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3.5 border-l border-border px-4 py-4 text-[12px]">
          <div className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            Properties
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Assignees</span>
            <span className="flex -space-x-1.5">
              {faces.map((f) => (
                <Face key={f} name={f} className="size-5 border border-card" />
              ))}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Deadline</span>
            <span className="font-medium text-foreground">Wed, 17 Dec</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Priority</span>
            <span className="rounded-md border border-amber-500/40 px-2 py-0.5 text-[11px] text-amber-600 dark:text-amber-400">
              High
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-border px-4 py-3.5">
        {log.map((l) => (
          <div key={l.text} className="flex items-center gap-2.5 text-[12.5px]">
            <Face name={l.who} className="size-5" />
            <span className="truncate text-muted-foreground">
              <span className="text-foreground">{l.who}</span> {l.text}
            </span>
            <span className="ml-auto text-[11px] text-muted-foreground">{l.time}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-border bg-background/40 px-4 py-3 text-[13px] text-muted-foreground">
        <Sparkles className="size-3.5 text-violet-500" />
        Ask AI about this task...
      </div>
    </div>
  );
}
