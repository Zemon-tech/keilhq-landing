import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BsiHeader } from "./_parts";

const MAP = [
  { field: "Date", col: "Txn Date", sample: "03/03/2026" },
  { field: "Description", col: "Narration", sample: "UPI / 4821 Cloud hosting" },
  { field: "Amount", col: "Amount", sample: "4200.00" },
];

/* How it works 2: check which statement column feeds each field */
export function BsiStepMap() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <BsiHeader title="Statement fields" note="3 of 3 found" />
      <div className="divide-y divide-border">
        {MAP.map((m) => (
          <div key={m.field} className="flex items-center gap-3 px-5 py-3.5">
            <div className="w-[88px] shrink-0 text-[13px] font-medium text-foreground">{m.field}</div>
            <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between rounded-lg border border-border bg-background/60 px-3 py-1.5 text-[13px] text-foreground">
                {m.col}
                <ChevronDown className="size-3.5 text-muted-foreground" />
              </div>
              <div className="mt-1 truncate text-[11px] text-muted-foreground">e.g. {m.sample}</div>
            </div>
            <Check className="size-4 shrink-0 text-emerald-500" strokeWidth={2.4} />
          </div>
        ))}
      </div>
    </div>
  );
}
