import { CheckCircle2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RcpTag, RcpTxn } from "./_parts";

/* How it works 4: the expense is logged, with the image attached */
export function RcpStepSave() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[500px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Transactions</span>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-copper">
          <CheckCircle2 className="size-3.5" />
          Expense saved
        </span>
      </div>
      <div className="px-5 pt-3 text-[11px] font-bold tracking-[0.08em] text-foreground">APRIL 9, 2026</div>
      <div className="m-3 rounded-xl border border-sky-400/40 bg-card">
        <RcpTxn />
        <div className="flex gap-1.5 px-4 pb-3">
          {["EXPENSE", "OFFICE", "PAID"].map((t) => (
            <RcpTag key={t}>{t}</RcpTag>
          ))}
        </div>
      </div>
    </div>
  );
}
