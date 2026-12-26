import {
  GitMerge,
} from "lucide-react";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* Outcome 3: a list of what shipped, each task with the pull request that closed it */
export function ShippedList() {
  const rows = [
    { title: "Fix checkout timeout", pr: "#128", when: "Today" },
    { title: "Add the contact form", pr: "#42", when: "Mon" },
    { title: "Fix mobile header spacing", pr: "#41", when: "Mon" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Recently completed</span>
        <span className="text-[11.5px] text-muted-foreground">Development</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.pr} className="flex items-center gap-2.5 px-4 py-3">
            <StatusIcon state="done" />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-violet-600 dark:text-violet-400">
              <GitMerge className="size-3" />
              {r.pr}
            </span>
            <span className="w-9 shrink-0 text-right text-[11px] text-muted-foreground">{r.when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
