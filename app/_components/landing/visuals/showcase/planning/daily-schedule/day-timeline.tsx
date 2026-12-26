import { DayKind, DAY_TONE, DAY_DOT } from "./_parts";

/* What you get 1 (wide panel, no chrome): the whole day, meetings and tasks together */
export function DayTimeline() {
  const hours = ["9", "10", "11", "12", "1", "2", "3"];
  const blocks: { title: string; time: string; top: number; len: number; kind: DayKind }[] = [
    { title: "Team standup", time: "9:00", top: 0, len: 0.5, kind: "meeting" },
    { title: "Fix the mobile header", time: "9:30 to 10:30", top: 0.5, len: 1, kind: "task" },
    { title: "Client call with Acme", time: "10:30 to 12:00", top: 1.5, len: 1.5, kind: "meeting" },
    { title: "Write the blog draft", time: "12:00 to 1:00", top: 3, len: 1, kind: "task" },
    { title: "Update the roadmap", time: "2:00 to 3:00", top: 5, len: 1, kind: "task" },
    { title: "Design review", time: "3:00", top: 6, len: 0.5, kind: "meeting" },
  ];
  const H = 46; // px per hour
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <span className="font-display text-[15px] font-semibold text-foreground">Tue 9 June</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">3 meetings &middot; 3 tasks</span>
      </div>
      <div className="relative rounded-xl border border-border bg-card" style={{ height: H * 7 + 8 }}>
        {hours.map((h, i) => (
          <div key={h} className="absolute inset-x-0 flex items-center" style={{ top: 4 + i * H }}>
            <span className="w-10 shrink-0 pr-2 text-right text-[10.5px] text-muted-foreground">{h}</span>
            <span className="h-px flex-1 bg-border/70" />
          </div>
        ))}
        <div className="absolute inset-y-0 left-11 right-3">
          {blocks.map((b) => (
            <div
              key={b.title}
              className={`absolute inset-x-0 flex items-center gap-2 overflow-hidden rounded-md border px-2.5 ${DAY_TONE[b.kind]}`}
              style={{ top: 4 + b.top * H + 2, height: b.len * H - 4 }}
            >
              <span className={`h-3/5 w-1 shrink-0 rounded-full ${DAY_DOT[b.kind]}`} />
              <span className="truncate text-[12.5px] font-medium text-foreground">{b.title}</span>
              <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">{b.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
