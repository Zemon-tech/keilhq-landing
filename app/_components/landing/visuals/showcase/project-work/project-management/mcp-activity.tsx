import {
  CheckSquare,
} from "lucide-react";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

/* 4. Activity that logs itself from the IDE through a coding agent */
export function McpActivity() {
  const entries: {
    who: Member;
    time: string;
    lines: string[];
    task?: { title: string; pill: string; tone: "progress" | "todo" | "done" };
  }[] = [
    {
      who: "Shivang",
      time: "2m ago",
      lines: ["Added token auth to the API", "Left: OAuth login"],
      task: { title: "Add OAuth login", pill: "In Progress", tone: "progress" },
    },
    {
      who: "Harshit",
      time: "1h ago",
      lines: ["Fixed the contact form emails"],
      task: { title: "Contact form emails", pill: "Done", tone: "done" },
    },
    { who: "Satyajit", time: "3h ago", lines: ["Started the chatbot page"] },
  ];
  return (
    <div className={`${SC_CARD} max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="font-display text-[14px] font-semibold text-foreground">Activity</span>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-copper" />
          Coding agent connected
        </span>
      </div>
      <div className="divide-y divide-border">
        {entries.map((e) => (
          <div key={e.who} className="flex gap-3 px-5 py-3.5">
            <Face name={e.who} className="size-8" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[13px]">
                <span className="font-semibold text-foreground">{e.who}</span>
                <span className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
                  via agent
                </span>
                <span className="text-[11.5px] text-muted-foreground">{e.time}</span>
              </div>
              {e.lines.map((l) => (
                <div key={l} className="mt-1 text-[13.5px] leading-[1.45] text-foreground">
                  {l}
                </div>
              ))}
              {e.task && (
                <div className="mt-2.5 flex items-center gap-2.5 border-l border-border pl-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <CheckSquare className="size-3" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-foreground">
                    {e.task.title}
                  </span>
                  <StatusPill label={e.task.pill} tone={e.task.tone} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
