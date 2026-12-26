import {
  FolderKanban,
} from "lucide-react";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { ViaTag } from "./_parts";

/* Outcome 4 (wide panel, no chrome): task statuses that moved on their own, with the source */
export function AutoStatusList() {
  const rows: {
    title: string;
    state: "done" | "doing" | "todo";
    pill: string;
    tone: "done" | "review" | "progress" | "todo";
    via: "GitHub" | "agent";
    time: string;
  }[] = [
    { title: "Fix checkout timeout on slow networks", state: "done", pill: "Done", tone: "done", via: "GitHub", time: "2m" },
    { title: "Add tests for the checkout timeout", state: "doing", pill: "In Review", tone: "review", via: "GitHub", time: "1h" },
    { title: "Add OAuth login", state: "doing", pill: "In Progress", tone: "progress", via: "agent", time: "3h" },
    { title: "Move docs search to the new index", state: "doing", pill: "In Progress", tone: "progress", via: "agent", time: "5h" },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <FolderKanban className="size-4 text-muted-foreground" />
        <span className="font-display text-[15px] font-semibold text-foreground">Development</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Updated from GitHub and agents</span>
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-2.5 px-4 py-3">
            <StatusIcon state={r.state} />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <ViaTag via={r.via} />
            <StatusPill label={r.pill} tone={r.tone} />
            <span className="w-6 shrink-0 text-right text-[11px] text-muted-foreground">{r.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
