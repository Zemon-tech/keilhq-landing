import { FolderKanban } from "lucide-react";
import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

/* Outcome card 3: the agreed plan, every task with an owner and a date */
export function AgreedPlan() {
  const rows: { title: string; who: Member; due: string }[] = [
    { title: "Visual design", who: "Shashi", due: "Thu 11" },
    { title: "AI support chatbot", who: "Satyajit", due: "Mon 15" },
    { title: "Products and case studies", who: "Harshit", due: "Tue 16" },
    { title: "Page copy", who: "Shivang", due: "Wed 10" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <FolderKanban className="size-3.5 text-muted-foreground" />
        <span className="text-[13.5px] font-semibold text-foreground">Acme website</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Go-live Fri 19</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <StatusIcon state="todo" />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <Face name={r.who} className="size-6" />
            <span className="w-12 shrink-0 rounded-full border border-border bg-muted/60 py-0.5 text-center text-[10.5px] text-muted-foreground">
              {r.due}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
