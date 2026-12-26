import { ChevronDown, ChevronRight } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FBK_CATS, FBK_TXNS, FbkHead, FbkTxnRow } from "./_parts";

/* How it works 3: open a category to see its transactions */
export function FbkStepReview() {
  const marketing = FBK_TXNS.filter((t) => t.cat === "Marketing");
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <FbkHead title="Expenses by category" right="April 2026" />
      {FBK_CATS.slice(0, 2).map((c, i) => {
        const open = i === 0;
        return (
          <div key={c.name} className="border-b border-border last:border-b-0">
            <div className={`flex items-center gap-2.5 px-4 py-3 ${open ? "bg-muted/50" : ""}`}>
              {open ? <ChevronDown className="size-4 text-muted-foreground" /> : <ChevronRight className="size-4 text-muted-foreground" />}
              <span className="flex-1 text-[13.5px] font-semibold text-foreground">{c.name}</span>
              <span className="text-[13px] font-semibold text-foreground">
                {"\u20b9"}
                {c.amount}
              </span>
            </div>
            {open && (
              <div className="divide-y divide-border border-t border-border">
                {marketing.map((t) => (
                  <FbkTxnRow key={t.name} txn={t} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
