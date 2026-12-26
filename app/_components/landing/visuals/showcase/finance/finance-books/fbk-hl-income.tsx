import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FBK_INCOME_TXNS, FBK_TOTALS, FbkHead, FbkTxnRow } from "./_parts";

/* Highlight 1: what came in */
export function FbkHlIncome() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <FbkHead title="Income" right={FBK_TOTALS.period} />
      <div className="px-4 pb-4 pt-5">
        <div className="text-[11.5px] text-muted-foreground">Recorded income</div>
        <div className="mt-1 font-display text-[28px] font-semibold tracking-tight text-foreground">
          {"\u20b9"}
          {FBK_TOTALS.income}
        </div>
      </div>
      <div className="divide-y divide-border border-t border-border">
        {FBK_INCOME_TXNS.map((t) => (
          <FbkTxnRow key={t.name} txn={t} />
        ))}
      </div>
    </div>
  );
}
