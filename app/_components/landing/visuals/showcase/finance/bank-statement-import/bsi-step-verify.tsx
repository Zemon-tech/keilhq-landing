import { Check } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BSI_LINES, BsiHeader } from "./_parts";

/* How it works 4: compare each entry with the statement and mark it verified */
export function BsiStepVerify() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <BsiHeader title="Verify entries" note="4 of 5 verified" />
      <div className="grid grid-cols-[1fr_1fr_28px] gap-3 border-b border-border px-5 py-2 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
        <span>Statement</span>
        <span>In your book</span>
        <span />
      </div>
      <div className="divide-y divide-border">
        {BSI_LINES.map((l, i) => (
          <div key={l.ref} className="grid grid-cols-[1fr_1fr_28px] items-center gap-3 px-5 py-2.5">
            <div className="min-w-0">
              <div className="truncate text-[12.5px] text-muted-foreground">{l.ref}</div>
              <div className="text-[12.5px] text-muted-foreground">{l.amount}</div>
            </div>
            <div className="min-w-0">
              <div className="truncate text-[13px] font-medium text-foreground">{l.desc}</div>
              <div className="text-[12.5px] text-foreground">{l.amount}</div>
            </div>
            {i === 2 ? (
              <span className="size-5 rounded-full border border-amber-400/50 bg-amber-400/15" />
            ) : (
              <span className="grid size-5 place-items-center rounded-full bg-emerald-400/20 text-emerald-600 dark:text-emerald-300">
                <Check className="size-3" strokeWidth={3} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
