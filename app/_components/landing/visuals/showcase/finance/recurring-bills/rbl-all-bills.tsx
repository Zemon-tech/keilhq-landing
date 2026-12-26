import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BILLS, FreqPill, IconTile } from "./_parts";

/* Outcome 1: recurring costs together in one list */
export function RblAllBills() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[420px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Recurring bills</span>
        <span className="text-[11.5px] text-muted-foreground">5 bills</span>
      </div>
      <div className="divide-y divide-border">
        {BILLS.slice(0, 4).map((b) => (
          <div key={b.name} className="flex items-center gap-3 px-4 py-3">
            <IconTile bill={b} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{b.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{b.vendor}</div>
            </div>
            <FreqPill freq={b.freq} />
            <span className="w-[68px] shrink-0 text-right text-[13px] font-semibold text-foreground">{b.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}