import { ArrowRight, Paperclip } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { RC_RECEIPT, RC_NEW_TXN } from "./receipt.data";

/* Listing card version: static and sparse. A receipt becomes an expense. */
export function ReceiptCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className="-rotate-3 bg-[#F4F1EA] px-6 py-6 text-[#2B2A27] shadow-[0_12px_28px_rgba(0,0,0,0.4)] w-[calc(var(--spacing)*52)] shrink-0 rounded-[calc(var(--spacing)*1)]">
          <div className={`text-center font-bold uppercase tracking-[0.1em] ${C[12]}`}>{RC_RECEIPT.shop}</div>
          <div className="my-3 border-t border-dashed border-[#2B2A27]/30" />
          <div className={`flex justify-between font-bold ${C[14]}`}>
            <span>TOTAL</span>
            <span>{"\u20b9"}{RC_RECEIPT.total}</span>
          </div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className={`min-w-0 flex-1 border border-border bg-card px-5 py-5 ${R.xl}`}>
          <div className={`truncate font-semibold ${C[16]}`}>{RC_NEW_TXN.name}</div>
          <div className={`mt-0.5 truncate text-muted-foreground ${C[12]}`}>{RC_NEW_TXN.sub}</div>
          <div className={`mt-3 font-semibold ${C[18]}`}>{RC_NEW_TXN.amount}</div>
          <span className={`mt-3 inline-flex items-center gap-1.5 border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 font-medium text-sky-600 dark:text-sky-300 ${R.md} ${C[12]}`}>
            <Paperclip className="size-3.5" />
            Receipt attached
          </span>
        </div>
      </div>
    </CardCanvas>
  );
}
