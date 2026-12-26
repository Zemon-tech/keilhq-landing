import { Flag } from "lucide-react";
import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

/* How it works 3: review the suggestions, change one, then assign */
export function RoadmapReview() {
  const rows: { title: string; who: Member; was?: Member; due: string; moved?: boolean }[] = [
    { title: "Visual design", who: "Shashi", due: "Thu 11" },
    { title: "AI support chatbot", who: "Harshit", was: "Satyajit", due: "Tue 16", moved: true },
    { title: "Page copy", who: "Shashi", was: "Shivang", due: "Wed 10" },
    { title: "Testing and revisions", who: "Harshit", due: "Thu 18" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Review the plan</span>
        <KeilAiTag label="Suggested" />
      </div>
      {/* Why the plan changed: a new high-priority task for Satyajit */}
      <div className="flex items-start gap-2.5 border-b border-border bg-amber-500/5 px-5 py-3">
        <Face name="Satyajit" className="size-6" />
        <p className="min-w-0 flex-1 text-[12.5px] leading-[1.5] text-muted-foreground">
          <span className="font-medium text-foreground">Satyajit</span> got a new task:{" "}
          <span className="font-medium text-foreground">Fix the payment bug</span>.{" "}
          Keil AI moved the chatbot to Harshit.
        </p>
        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-amber-600 dark:text-amber-400">
          <Flag className="size-3" />
          Urgent
        </span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className={`flex items-center gap-3 px-5 py-3 ${r.moved ? "bg-amber-500/5" : ""}`}>
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            {r.was && (
              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground line-through">
                {r.was}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-[12px] text-foreground">
              <Face name={r.who} className="size-5" />
              {r.who}
            </span>
            <span className="w-12 shrink-0 text-right text-[11px] text-muted-foreground">{r.due}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-border px-5 py-3">
        <span className="text-[11.5px] text-muted-foreground">1 change by you &middot; 1 rescheduled</span>
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Assign 4 tasks</span>
      </div>
    </div>
  );
}
