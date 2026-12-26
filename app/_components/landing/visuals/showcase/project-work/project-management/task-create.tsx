import {
  CalendarDays,
  CircleDashed,
  Flag,
  Paperclip,
  Repeat,
  Users,
} from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import React from "react";

function Chip({
  icon,
  children,
  tone = "default",
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  tone?: "default" | "amber" | "muted";
}) {
  const tones = {
    default: "text-foreground",
    amber: "text-amber-600 dark:text-amber-400",
    muted: "text-muted-foreground",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 text-[12px] font-medium ${tones[tone]}`}
    >
      {icon}
      {children}
    </span>
  );
}

/* 1. Task: simple by default, detailed when needed */
export function TaskCreate() {
  return (
    <div className={`${SC_CARD} max-w-[460px]`}>
      <div className="flex items-center gap-1.5 border-b border-border px-5 py-3 text-[12px] text-muted-foreground">
        <span className="font-medium text-foreground">KeilHQ</span>
        <span>/</span>
        <span className="font-medium text-foreground">Development</span>
        <span>/</span>
        <span>New task</span>
      </div>
      <div className="px-5 pt-4">
        <div className="font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">
          Write the launch brief
        </div>
        <p className="mt-2 min-h-[44px] text-[13.5px] leading-[1.5] text-muted-foreground">
          Add the goal, the pages we need and the date the client wants to see
          the first draft.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 px-5 pb-4 pt-3">
        <Chip icon={<CircleDashed className="size-3.5 text-red-400" />}>Backlog</Chip>
        <Chip tone="amber" icon={<Flag className="size-3.5" />}>Medium</Chip>
        <Chip icon={<CalendarDays className="size-3.5" />}>Fri, 16 May</Chip>
        <Chip tone="muted" icon={<Users className="size-3.5" />}>Assignee</Chip>
        <Chip tone="muted" icon={<Paperclip className="size-3.5" />}>Attachment</Chip>
        <Chip icon={<Repeat className="size-3.5" />}>Does not repeat</Chip>
      </div>
      <div className="flex justify-end border-t border-border px-5 py-3">
        <span className="rounded-md bg-primary px-3.5 py-1.5 text-[13px] font-medium text-primary-foreground">
          Create task
        </span>
      </div>
    </div>
  );
}
