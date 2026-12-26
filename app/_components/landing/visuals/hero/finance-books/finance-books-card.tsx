import type React from "react";
import { ArrowDownLeft, ArrowUpRight, TrendingUp } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { FBK_TOTALS } from "./finance-books.data";

/* Listing card version: static and sparse. Income and expenses add up to profit. */
function Line({ label, value, icon, tone }: { label: string; value: string; icon: React.ReactNode; tone: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className={`grid size-9 shrink-0 place-items-center ${R.lg} ${tone}`}>{icon}</span>
      <span className={`flex-1 text-muted-foreground ${C[14]}`}>{label}</span>
      <span className={`font-semibold ${C[16]}`}>{value}</span>
    </div>
  );
}

export function FinanceBooksCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center px-8">
        <div className={`w-full border border-border bg-card px-6 py-6 ${R.xl}`}>
          <div className="space-y-4">
            <Line
              label="Income"
              value={`\u20b9${FBK_TOTALS.income}`}
              icon={<ArrowDownLeft className="size-4.5" strokeWidth={1.8} />}
              tone="bg-emerald-400/15 text-emerald-600 dark:text-emerald-300"
            />
            <Line
              label="Expenses"
              value={`\u2013 \u20b9${FBK_TOTALS.expenses}`}
              icon={<ArrowUpRight className="size-4.5" strokeWidth={1.8} />}
              tone="bg-amber-400/15 text-amber-600 dark:text-amber-300"
            />
          </div>
          <div className="my-5 border-t border-border" />
          <div className="flex items-center gap-4">
            <span className={`grid size-9 shrink-0 place-items-center ${R.lg} bg-sky-400/15 text-sky-600 dark:text-sky-300`}>
              <TrendingUp className="size-4.5" strokeWidth={1.8} />
            </span>
            <div className="flex-1">
              <div className={`text-muted-foreground ${C[14]}`}>Profit</div>
              <div className={`font-semibold ${C[18]}`}>{"\u20b9"}{FBK_TOTALS.profit}</div>
            </div>
            <span className={`whitespace-nowrap border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 font-medium text-sky-600 dark:text-sky-300 ${R.md} ${C[12]}`}>
              {FBK_TOTALS.kept} kept
            </span>
          </div>
        </div>
      </div>
    </CardCanvas>
  );
}
