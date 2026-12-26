import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FBK_CATS, FBK_TOTALS, FbkHead } from "./_parts";

/* Highlight 2: where the money went */
export function FbkHlSpending() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <FbkHead title="Spending by category" right={FBK_TOTALS.period} />
      <div className="space-y-5 px-4 py-5">
        {FBK_CATS.map((c) => (
          <div key={c.name}>
            <div className="flex items-baseline justify-between">
              <span className="text-[13px] font-medium text-foreground">{c.name}</span>
              <span className="text-[12.5px] text-muted-foreground">
                {"\u20b9"}
                {c.amount}
                <span className="ml-2 text-[11.5px]">{c.share}</span>
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-muted">
              <div className="h-full rounded-full bg-amber-400/70" style={{ width: `${c.w}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
