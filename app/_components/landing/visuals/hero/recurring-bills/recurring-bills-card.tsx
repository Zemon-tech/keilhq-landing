import { Repeat } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { RBL_BILLS } from "./recurring-bills.data";

/* Listing card version: static and sparse. Three bills with their cost and next date. */
export function RecurringBillsCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 flex-col justify-center gap-3 px-8">
        {RBL_BILLS.slice(0, 3).map((b) => (
          <div key={b.name} className={`flex items-center gap-4 border border-border bg-card px-5 py-4 ${R.xl}`}>
            <span className={`grid size-9 shrink-0 place-items-center border border-sky-400/30 bg-sky-400/10 text-sky-600 dark:text-sky-300 ${R.md}`}>
              <Repeat className="size-4.5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0 flex-1">
              <div className={`truncate font-semibold ${C[16]}`}>{b.name}</div>
              <div className={`truncate text-muted-foreground ${C[12]}`}>{b.freq} &middot; next {b.due}</div>
            </div>
            <span className={`shrink-0 font-semibold ${C[16]}`}>{b.amount}</span>
          </div>
        ))}
      </div>
    </CardCanvas>
  );
}