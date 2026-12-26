import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BILLS } from "./_parts";

/* Outcome 2: the next due date of each bill */
export function RblDueDates() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[420px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Next payments</span>
        <span className="text-[11.5px] text-muted-foreground">By date</span>
      </div>
      <div className="divide-y divide-border">
        {BILLS.slice(0, 4).map((b) => (
          <div key={b.name} className="flex items-center gap-3 px-4 py-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-background/60 text-center leading-none">
              <span>
                <span className="block text-[9.5px] font-medium uppercase tracking-[0.06em] text-muted-foreground">{b.mon}</span>
                <span className="mt-0.5 block text-[15px] font-semibold text-foreground">{b.day}</span>
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{b.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">Next due {b.day} {b.mon}</div>
            </div>
            <span className="shrink-0 text-[13px] font-semibold text-foreground">{b.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}