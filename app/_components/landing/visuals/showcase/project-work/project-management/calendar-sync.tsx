import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* 5. Calendar synced with Google Calendar */
export function CalendarSync() {
  const weeks: { d: number; today?: boolean; ev?: { t: string; time: string }[] }[][] = [
    [
      { d: 10, ev: [{ t: "Update brief", time: "12:00 am" }] },
      { d: 11, today: true, ev: [{ t: "Design system", time: "9:00 am" }, { t: "Site map", time: "9:00 am" }] },
      { d: 12 },
      { d: 13, ev: [{ t: "Build home page", time: "9:00 am" }] },
    ],
    [
      { d: 17, ev: [{ t: "Case studies", time: "9:00 am" }] },
      { d: 18, ev: [{ t: "Chatbot test", time: "9:00 am" }] },
      { d: 19 },
      { d: 20, ev: [{ t: "QA and demo", time: "9:00 am" }] },
    ],
  ];
  return (
    <div className={`${SC_CARD} w-[540px] max-w-none`}>
      <div className="grid grid-cols-4 border-b border-border text-center text-[10.5px] font-medium text-muted-foreground">
        {["THU", "FRI", "SAT", "SUN"].map((d) => (
          <span key={d} className="py-2">{d}</span>
        ))}
      </div>
      {weeks.map((w, wi) => (
        <div key={wi} className="grid grid-cols-4 border-b border-border last:border-b-0">
          {w.map((c) => (
            <div key={c.d} className="min-h-[96px] border-r border-border p-2 last:border-r-0">
              <span
                className={`mb-1.5 grid size-6 place-items-center rounded-full text-[12px] font-semibold ${
                  c.today ? "bg-indigo text-white" : "text-foreground"
                }`}
              >
                {c.d}
              </span>
              <div className="space-y-1">
                {c.ev?.map((e) => (
                  <div
                    key={e.t}
                    className="flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-1.5 py-1 text-[10.5px]"
                  >
                    <span className="size-2.5 shrink-0 rounded-full border border-indigo" />
                    <span className="truncate font-medium text-amber-600 dark:text-amber-400">{e.t}</span>
                    <span className="ml-auto shrink-0 text-muted-foreground">{e.time}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
