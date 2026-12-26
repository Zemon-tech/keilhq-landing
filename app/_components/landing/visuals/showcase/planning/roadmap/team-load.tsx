import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

/* Outcome card 2: each person's load for the week, with one person over */
export function TeamLoad() {
  const rows: { who: Member; tasks: number; pct: number; over?: boolean }[] = [
    { who: "Satyajit", tasks: 4, pct: 100, over: true },
    { who: "Harshit", tasks: 2, pct: 55 },
    { who: "Shashi", tasks: 2, pct: 50 },
    { who: "Shivang", tasks: 1, pct: 25 },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">This week</span>
        <span className="text-[11.5px] text-muted-foreground">Mon 8 to Fri 12</span>
      </div>
      <div className="space-y-3.5 px-4 py-4">
        {rows.map((r) => (
          <div key={r.who} className="flex items-center gap-3">
            <Face name={r.who} className="size-7" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="font-medium text-foreground">{r.who}</span>
                <span className={r.over ? "font-medium text-amber-600 dark:text-amber-400" : "text-muted-foreground"}>
                  {r.over ? "Over capacity" : `${r.tasks} tasks`}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className={`h-full rounded-full ${r.over ? "bg-amber-500" : "bg-sky-500/70"}`} style={{ width: `${r.pct}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
