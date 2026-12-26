import { FolderKanban } from "lucide-react";
import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

/* What you get 2: approved tasks with their owners, in the project */
export function MeetOwners() {
  const rows: { title: string; who: Member; due: string }[] = [
    { title: "Test the site and fix the bugs", who: "Harshit", due: "Thu 11" },
    { title: "Build the hero motion", who: "Shivansh", due: "Thu 11" },
    { title: "Ship the first draft", who: "Satyajit", due: "Fri 12" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <FolderKanban className="size-3.5 text-muted-foreground" />
        <span className="text-[13.5px] font-semibold text-foreground">Development</span>
        <span className="ml-auto text-[11px] text-muted-foreground">From the kickoff</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <StatusIcon state="todo" />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.title}</span>
            <Face name={r.who} className="size-6" />
            <span className="w-11 shrink-0 text-right text-[11px] text-muted-foreground">{r.due}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
