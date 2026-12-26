import React from "react";
import { Flag, Video } from "lucide-react";

export type DayKind = "meeting" | "task" | "urgent";

// Same pastel tones as the daily-scheduling hero.
export const DAY_TONE: Record<DayKind, string> = {
  meeting: "border-sky-300/20 bg-sky-300/[0.06]",
  task: "border-violet-300/20 bg-violet-300/[0.06]",
  urgent: "border-amber-300/35 bg-amber-300/[0.09]",
};

export const DAY_DOT: Record<DayKind, string> = {
  meeting: "bg-sky-300/70",
  task: "bg-violet-300/70",
  urgent: "bg-amber-300/80",
};

export function DayRow({ time, title, kind, note }: { time: string; title: string; kind: DayKind; note?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span className="w-11 shrink-0 text-[11.5px] text-muted-foreground">{time}</span>
      <span className={`h-5 w-1 shrink-0 rounded-full ${DAY_DOT[kind]}`} />
      <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate text-[13.5px] font-medium text-foreground">
        {kind === "meeting" && <Video className="size-3.5 shrink-0 text-sky-500/80 dark:text-sky-300/80" />}
        {kind === "urgent" && <Flag className="size-3.5 shrink-0 text-amber-500/90 dark:text-amber-300/90" />}
        <span className="truncate">{title}</span>
      </span>
      {note}
    </div>
  );
}

export function YouSaid({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-auto max-w-[88%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
      {children}
    </div>
  );
}
