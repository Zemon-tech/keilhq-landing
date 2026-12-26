import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

/* Highlight 2: an amount allocated to a teammate for a defined use */
export function PtbHlPerson() {
  const rows = [
    { who: "Saanvi", use: "Travel", amount: "\u20b940,000", tone: "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300" },
    { who: "Shivansh", use: "Software", amount: "\u20b925,000", tone: "border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300" },
    { who: "Harshit", use: "Marketing", amount: "\u20b930,000", tone: "border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300" },
  ] as const;
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Team budgets</span>
        <span className="text-[11.5px] text-muted-foreground">3 teammates</span>
      </div>
      <div className="space-y-2.5 p-4">
        {rows.map((r) => (
          <div key={r.who} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-3">
            <Face name={r.who} className="size-9" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-medium text-foreground">{r.who}</div>
              <span className={`mt-1 inline-block whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${r.tone}`}>{r.use}</span>
            </div>
            <div className="shrink-0 text-[14px] font-semibold text-foreground">{r.amount}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
