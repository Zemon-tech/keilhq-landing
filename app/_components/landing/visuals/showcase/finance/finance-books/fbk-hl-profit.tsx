import { TrendingUp } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FBK_PROFIT_TILE, FBK_TOTALS, FbkHead } from "./_parts";

/* Highlight 3: what is left after expenses */
export function FbkHlProfit() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <FbkHead title="Profit" right={FBK_TOTALS.period} />
      <div className="flex items-center gap-3 px-4 pb-4 pt-5">
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${FBK_PROFIT_TILE}`}>
          <TrendingUp className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[11.5px] text-muted-foreground">Left after expenses</div>
          <div className="font-display text-[26px] font-semibold tracking-tight text-foreground">
            {"\u20b9"}
            {FBK_TOTALS.profit}
          </div>
        </div>
        <span className="whitespace-nowrap rounded-full border border-sky-400/30 bg-sky-400/15 px-2.5 py-0.5 text-[11.5px] font-medium text-sky-600 dark:text-sky-300">
          {FBK_TOTALS.kept} kept
        </span>
      </div>
      <div className="px-4 pb-5">
        <div className="flex h-3 overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-amber-400/70" style={{ width: "43%" }} />
          <div className="h-full bg-sky-400/70" style={{ width: "57%" }} />
        </div>
        <div className="mt-4 space-y-2.5 text-[12.5px]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className="size-2 rounded-full bg-amber-400/70" />
              Expenses
            </span>
            <span className="font-medium text-foreground">{"\u20b9"}{FBK_TOTALS.expenses}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className="size-2 rounded-full bg-sky-400/70" />
              Kept
            </span>
            <span className="font-medium text-foreground">{"\u20b9"}{FBK_TOTALS.profit}</span>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-2.5">
            <span className="text-muted-foreground">Income</span>
            <span className="font-semibold text-foreground">{"\u20b9"}{FBK_TOTALS.income}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
