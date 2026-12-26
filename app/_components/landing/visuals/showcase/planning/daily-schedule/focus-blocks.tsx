import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { DAY_TONE } from "./_parts";

/* What you get 2: time set aside for focused work */
export function FocusBlocks() {
  const rows = [
    { time: "9:30 to 10:30", title: "Fix the mobile header", len: "1h" },
    { time: "1:00 to 2:30", title: "Review the Acme proposal", len: "1h 30m" },
    { time: "4:00 to 5:00", title: "Write the blog draft", len: "1h" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Focus time</span>
        <span className="text-[11.5px] text-muted-foreground">3h 30m today</span>
      </div>
      <div className="space-y-2.5 px-4 py-4">
        {rows.map((r) => (
          <div key={r.time} className={`rounded-lg border px-3.5 py-2.5 ${DAY_TONE.task}`}>
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>{r.time}</span>
              <span>{r.len}</span>
            </div>
            <div className="mt-0.5 truncate text-[13px] font-medium text-foreground">{r.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
