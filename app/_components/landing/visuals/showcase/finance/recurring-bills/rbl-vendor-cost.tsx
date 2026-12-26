import { CalendarDays } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BILLS, Field, FreqPill, IconTile } from "./_parts";

/* Outcome 3: one vendor's amount and frequency */
export function RblVendorCost() {
  const b = BILLS[3];
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[420px]`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <IconTile bill={b} className="size-10" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px] font-semibold text-foreground">{b.name}</div>
          <div className="truncate text-[12px] text-muted-foreground">{b.vendor}</div>
        </div>
        <FreqPill freq={b.freq} />
      </div>
      <div className="px-5 py-4">
        <div className="text-[11px] text-muted-foreground">Amount</div>
        <div className="mt-0.5 text-[26px] font-semibold leading-none text-foreground">{b.amount}</div>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <Field label="Repeats">Every month</Field>
          <Field label="Next payment">
            <CalendarDays className="size-3.5 text-muted-foreground" />
            20 May 2026
          </Field>
        </div>
      </div>
    </div>
  );
}