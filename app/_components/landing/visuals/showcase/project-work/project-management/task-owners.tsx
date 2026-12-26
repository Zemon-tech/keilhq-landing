import {
  CalendarDays,
} from "lucide-react";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";

const OWNERS = {
  Saanvi: "/team/saanvi.png",
  Shivansh: "/team/shivansh.png",
  Harshit: "/team/harshit.jpg",
  Satyajit: "/team/satyajit.jpg",
} as const;

export function TaskOwners() {
  const rows: {
    title: string;
    due: string;
    owner: keyof typeof OWNERS;
    state: "done" | "doing" | "todo";
    soon?: boolean;
  }[] = [
    { title: "Build the project board", due: "Wed, 14 May", owner: "Saanvi", state: "doing", soon: true },
    { title: "Write the launch brief", due: "Fri, 16 May", owner: "Shivansh", state: "todo" },
    { title: "Review the pricing page", due: "Mon, 19 May", owner: "Harshit", state: "todo" },
    { title: "Share the weekly update", due: "Fri, 23 May", owner: "Satyajit", state: "todo" },
  ];
  return (
    <div className="mx-auto w-full max-w-[380px] rounded-2xl border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.3)] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <span className="font-display text-[14px] font-semibold text-foreground">
          Development
        </span>
        <span className="text-[11px] text-muted-foreground">4 open tasks</span>
      </div>
      {rows.map((r, i) => (
        <div
          key={r.title}
          className={`px-4 py-3 border-b border-border last:border-b-0 ${
            i === 0 ? "bg-muted/50" : ""
          }`}
        >
          <div className="flex items-center gap-2.5">
            <StatusIcon state={r.state} />
            <span className="truncate text-[13.5px] font-medium text-foreground">
              {r.title}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2 pl-[26px]">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] ${
                r.soon
                  ? "border-amber-500/40 text-amber-600 dark:text-amber-400"
                  : "border-border text-muted-foreground"
              }`}
            >
              <CalendarDays className="size-3" />
              {r.due}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background py-0.5 pl-0.5 pr-2.5 text-[11px] text-foreground">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={OWNERS[r.owner]}
                alt=""
                className="size-4 rounded-full object-cover"
              />
              {r.owner}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
