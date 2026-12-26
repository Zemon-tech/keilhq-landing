import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { DayKind, DayRow } from "./_parts";

/* Outcome 1: today's plan, tasks between meetings */
export function DayAgenda() {
  const rows: { time: string; title: string; kind: DayKind }[] = [
    { time: "9:00", title: "Team standup", kind: "meeting" },
    { time: "9:30", title: "Fix the mobile header", kind: "task" },
    { time: "10:30", title: "Client call with Acme", kind: "meeting" },
    { time: "12:00", title: "Write the blog draft", kind: "task" },
    { time: "2:00", title: "Update the roadmap", kind: "task" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Today</span>
        <span className="text-[11.5px] text-muted-foreground">Tue 9 June</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <DayRow key={r.time} {...r} />
        ))}
      </div>
    </div>
  );
}
