import { ArrowRight } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { FNC_NEW } from "./finance-overview.data";
import { FncPill } from "./_parts";

/* Listing card version: static and sparse. An invoice goes out and a payment lands. */
export function FinanceOverviewCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className={`w-[calc(var(--spacing)*52)] shrink-0 border border-border bg-card px-5 py-5 ${R.xl}`}>
          <div className={`text-muted-foreground ${C[12]}`}>{FNC_NEW.id}</div>
          <div className={`mt-1 truncate font-semibold ${C[16]}`}>{FNC_NEW.client}</div>
          <div className={`mt-3 font-semibold ${C[18]}`}>{FNC_NEW.amount}</div>
          <div className="mt-3">
            <FncPill tone="sent">Sent as PDF</FncPill>
          </div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className={`min-w-0 flex-1 border border-border bg-card px-5 py-5 ${R.xl}`}>
          <div className={`text-muted-foreground ${C[12]}`}>Payment recorded</div>
          <div className={`mt-1 font-semibold ${C[18]}`}>{FNC_NEW.paid}</div>
          <div className="mt-3 h-[calc(var(--spacing)*1.5)] overflow-hidden rounded-full bg-muted">
            <div className="h-full w-1/3 rounded-full bg-amber-400/70" />
          </div>
          <div className={`mt-2 text-muted-foreground ${C[12]}`}>Balance {FNC_NEW.balance}</div>
        </div>
      </div>
    </CardCanvas>
  );
}