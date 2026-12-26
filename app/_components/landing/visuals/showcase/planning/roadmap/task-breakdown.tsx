import { Flag } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";

/* Showcase 1: a roadmap goal broken into tasks */
export function TaskBreakdown() {
  const subs = ["Product grid with filters", "Case study template", "Write 3 case studies", "Link products to case studies"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <Flag className="size-3.5 text-sky-600 dark:text-sky-400" />
        <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-foreground">Products and case studies</span>
        <KeilAiTag label="4 tasks" />
      </div>
      <div className="ml-6 py-1.5">
        {subs.map((s) => (
          <div key={s} className="flex items-center gap-2.5 py-2 pl-4 pr-4">
            <StatusIcon state="todo" />
            <span className="truncate text-[13px] text-foreground">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
