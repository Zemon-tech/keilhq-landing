import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

/* How it works 3: pick the next payment date (May 2026 starts on a Friday) */
export function RblStepDate() {
  const cells: (number | null)[] = [...Array(4).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Next payment</span>
        <span className="rounded-md border border-border bg-background/60 px-2 py-0.5 text-[12px] text-foreground">5 May 2026</span>
      </div>
      <div className="p-5">
        <div className="mb-2 text-center text-[12.5px] font-medium text-foreground">May 2026</div>
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {DAYS.map((d) => (
            <span key={d} className="text-[10.5px] text-muted-foreground">{d}</span>
          ))}
          {cells.map((n, i) =>
            n === null ? (
              <span key={`e${i}`} />
            ) : (
              <span
                key={n}
                className={`mx-auto grid size-7 place-items-center rounded-full text-[12px] ${n === 5 ? "bg-foreground font-semibold text-background" : "text-foreground"}`}
              >
                {n}
              </span>
            ),
          )}
        </div>
      </div>
    </div>
  );
}