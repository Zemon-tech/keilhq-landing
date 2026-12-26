import {
  ArrowDown,
  Sparkles,
} from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

/* Outcome 4 (wide): a short brief becomes a plan of tasks with owners */
export function BriefToPlan() {
  const tasks: { title: string; owner: Member; due: string }[] = [
    { title: "Design the home and about pages", owner: "Shashi", due: "Day 2" },
    { title: "Build the products page", owner: "Satyajit", due: "Day 5" },
    { title: "Train the support chatbot", owner: "Harshit", due: "Day 7" },
    { title: "Client demo and sign-off", owner: "Shivang", due: "Day 10" },
  ];
  return (
    <div className="w-full space-y-3">
      <div className="rounded-lg border border-border bg-card p-4 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
        <div className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Your brief
        </div>
        <p className="mt-1.5 text-[14px] leading-[1.5] text-foreground">
          A 2 week website for Acme with 5 pages and an AI chatbot for support.
        </p>
      </div>

      <div className="flex items-center gap-2 pl-1 text-[12px] text-muted-foreground">
        <ArrowDown className="size-3.5" />
        <Sparkles className="size-3.5 text-violet-500" />
        AI created 4 tasks and assigned them
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
        {tasks.map((t) => (
          <div
            key={t.title}
            className="flex items-center gap-3 border-b border-border px-4 py-3 last:border-b-0"
          >
            <span className="size-3.5 shrink-0 rounded-full border border-muted-foreground/50" />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">
              {t.title}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 py-0.5 pl-0.5 pr-2 text-[11.5px] text-foreground">
              <Face name={t.owner} className="size-4" />
              {t.owner}
            </span>
            <span className="w-11 text-right text-[11.5px] text-muted-foreground">{t.due}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
