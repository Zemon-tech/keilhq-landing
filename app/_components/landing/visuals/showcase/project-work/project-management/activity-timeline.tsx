import {
  CheckSquare,
  Sparkles,
} from "lucide-react";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";

export function ActivityTimeline() {
  const children = [
    { title: "Build the project board", change: "Todo \u2192 In Progress", pill: "In Progress", tone: "progress" as const },
    { title: "Review the pricing page", change: "In Progress \u2192 In Review", pill: "In Review", tone: "review" as const },
  ];
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-2xl border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.3)] overflow-hidden">
      {/* AI daily briefing */}
      <div className="m-3 rounded-xl border border-border bg-background/60 p-3.5">
        <div className="flex items-center gap-2">
          <span className="font-display text-[13px] font-semibold text-foreground">
            Daily Briefing
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10px] font-medium text-violet-600 dark:text-violet-400">
            <Sparkles className="size-2.5" />
            AI Summary
          </span>
          <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <CheckSquare className="size-3" />3
          </span>
        </div>
        <p className="mt-2 text-[12px] leading-[1.5] text-muted-foreground">
          The team completed the launch brief. Work is under way on the project
          board, and no tasks moved to the backlog.
        </p>
      </div>

      {/* Event with child updates */}
      <div className="px-4 pb-4 pt-1">
        <div className="flex items-start gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/team/satyajit.jpg"
            alt=""
            className="size-8 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <div className="text-[13px] text-foreground">
              <span className="font-semibold">Satyajit</span>
              <span className="text-muted-foreground"> &middot; Organized 2 tasks</span>
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              Development &middot; 7:21 pm
            </div>
          </div>
        </div>

        <div className="ml-4 mt-2 border-l border-border pl-4 space-y-2.5">
          {children.map((ch) => (
            <div key={ch.title} className="flex items-center gap-2.5">
              <span className="grid size-6 shrink-0 place-items-center rounded-md border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <CheckSquare className="size-3" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12.5px] font-medium text-foreground">
                  {ch.title}
                </div>
                <div className="truncate text-[11px] text-muted-foreground">
                  {ch.change}
                </div>
              </div>
              <StatusPill label={ch.pill} tone={ch.tone} />
            </div>
          ))}
        </div>

        {/* Next event peeks in below */}
        <div className="mt-5 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/team/saanvi.png"
            alt=""
            className="size-8 shrink-0 rounded-full object-cover"
          />
          <div className="text-[13px] text-foreground">
            <span className="font-semibold">Saanvi</span>
            <span className="text-muted-foreground"> &middot; Completed 1 task</span>
          </div>
        </div>
      </div>
    </div>
  );
}
