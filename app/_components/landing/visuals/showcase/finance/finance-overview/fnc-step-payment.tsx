import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FncField, FncHead, FncTag } from "./_parts";

/* Step 3: record a payment against the invoice */
export function FncStepPayment() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <FncHead left="Record payment" right="INV-0042" />
      <div className="space-y-3 px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          <FncField label="Amount received" value={"\u20b940,000"} />
          <FncField label="Date" value="9 May 2026" />
        </div>
        <div className="rounded-lg border border-border bg-background/60 px-3 py-3">
          <div className="flex items-center justify-between text-[12.5px]">
            <span className="text-muted-foreground">Invoice total</span>
            <span className="font-medium text-foreground">{"\u20b9"}1,20,000</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-1/3 rounded-full bg-amber-400/70" />
          </div>
          <div className="mt-2 flex items-center justify-between text-[12.5px]">
            <FncTag tone="partly">Partly paid</FncTag>
            <span className="font-semibold text-foreground">{"\u20b9"}80,000 left</span>
          </div>
        </div>
      </div>
    </div>
  );
}