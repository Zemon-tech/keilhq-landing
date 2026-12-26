import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FBK_IN_TILE, FbkHead } from "./_parts";

/* How it works 2: record a transaction and mark it as income or expense */
const FIELDS = [
  { label: "Payee", value: "Search ads" },
  { label: "Category", value: "Marketing" },
  { label: "Date", value: "Apr 10, 2026" },
];

export function FbkStepRecord() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <FbkHead title="Record a transaction" right="Main Ledger" />
      <div className="space-y-4 p-4">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1 text-center text-[12.5px] font-medium">
          <span className={`rounded-md py-1.5 ${FBK_IN_TILE} opacity-60`}>Income</span>
          <span className="rounded-md border border-border bg-card py-1.5 text-foreground">Expense</span>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
          {FIELDS.map((f) => (
            <div key={f.label}>
              <div className="text-[10.5px] text-muted-foreground">{f.label}</div>
              <div className="mt-0.5 border-b border-border pb-1.5 text-[13.5px] font-medium text-foreground">{f.value}</div>
            </div>
          ))}
          <div>
            <div className="text-[10.5px] text-muted-foreground">Amount</div>
            <div className="mt-0.5 border-b border-border pb-1.5 text-[13.5px] font-semibold text-foreground">
              {"\u2013 \u20b9"}26,000
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <span className="rounded-md bg-foreground px-3.5 py-1.5 text-[12.5px] font-semibold text-background">Record</span>
        </div>
      </div>
    </div>
  );
}
