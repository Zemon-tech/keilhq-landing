import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FBK_TOTALS, FbkHead } from "./_parts";

/* How it works 4: profit and loss for the period */
const ROWS = [
  { label: "Income", value: FBK_TOTALS.income, sign: "" },
  { label: "Expenses", value: FBK_TOTALS.expenses, sign: "\u2013 " },
];

export function FbkStepProfit() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <FbkHead title="Profit and loss" right={FBK_TOTALS.period} />
      <div className="px-4 py-2">
        {ROWS.map((r) => (
          <div key={r.label} className="flex items-center justify-between border-b border-border py-3.5">
            <span className="text-[13.5px] text-muted-foreground">{r.label}</span>
            <span className="text-[14px] font-semibold text-foreground">
              {r.sign}
              {"\u20b9"}
              {r.value}
            </span>
          </div>
        ))}
        <div className="flex items-center justify-between py-4">
          <span className="text-[14px] font-semibold text-foreground">Profit</span>
          <span className="flex items-center gap-2.5">
            <span className="whitespace-nowrap rounded-full border border-sky-400/30 bg-sky-400/15 px-2.5 py-0.5 text-[11.5px] font-medium text-sky-600 dark:text-sky-300">
              {FBK_TOTALS.kept} kept
            </span>
            <span className="font-display text-[20px] font-semibold text-foreground">
              {"\u20b9"}
              {FBK_TOTALS.profit}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
