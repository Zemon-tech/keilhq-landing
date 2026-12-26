import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BILLS, FreqPill } from "./_parts";

/* How it works 4: review vendors, amounts and upcoming dates */
export function RblStepReview() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
        <span className="min-w-0 flex-1">Vendor</span>
        <span className="w-[76px] shrink-0">Repeats</span>
        <span className="w-[52px] shrink-0">Next</span>
        <span className="w-[64px] shrink-0 text-right">Amount</span>
      </div>
      <div className="divide-y divide-border">
        {BILLS.map((b) => (
          <div key={b.name} className="flex items-center gap-3 px-4 py-3">
            <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">{b.vendor}</span>
            <span className="w-[76px] shrink-0">
              <FreqPill freq={b.freq} />
            </span>
            <span className="w-[52px] shrink-0 whitespace-nowrap text-[12px] text-muted-foreground">{b.day} {b.mon}</span>
            <span className="w-[64px] shrink-0 text-right text-[13px] font-semibold text-foreground">{b.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}