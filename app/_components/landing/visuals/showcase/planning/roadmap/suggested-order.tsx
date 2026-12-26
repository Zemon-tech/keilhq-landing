import { Flag } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";

const PRIORITY = {
  Urgent: "text-amber-600 dark:text-amber-400",
  High: "text-sky-600 dark:text-sky-400",
  Medium: "text-muted-foreground",
} as const;

/* Outcome card 1: the suggested order of work */
export function SuggestedOrder() {
  const rows: { title: string; p: keyof typeof PRIORITY; due: string }[] = [
    { title: "Wireframes for 5 pages", p: "Urgent", due: "Tue 9" },
    { title: "AI support chatbot", p: "High", due: "Mon 15" },
    { title: "Home and about pages", p: "High", due: "Mon 15" },
    { title: "Contact page", p: "Medium", due: "Wed 17" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Suggested order</span>
        <KeilAiTag />
      </div>
      <div className="divide-y divide-border">
        {rows.map((r, i) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <span className="w-3 shrink-0 font-mono text-[11.5px] text-muted-foreground">{i + 1}</span>
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <span className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-medium ${PRIORITY[r.p]}`}>
              <Flag className="size-3" />
              {r.p}
            </span>
            <span className="w-11 shrink-0 text-right text-[11px] text-muted-foreground">{r.due}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
