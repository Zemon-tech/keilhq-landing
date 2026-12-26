import { ArrowRight } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BSI_LINES, BsiAmount, BsiHeader } from "./_parts";

/* Highlight 2: check how each line will be recorded */
export function BsiHlMapping() {
  const line = BSI_LINES[2];
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[420px]`}>
      <BsiHeader title="Check the lines" note="Before importing" />
      <div className="p-5">
        <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">In the statement</div>
        <div className="mt-2 rounded-lg border border-border bg-background/60 px-3 py-2.5 font-mono text-[12px] text-muted-foreground">
          07/03/2026, POS / 1190 Office Mart, 1250.00
        </div>
        <div className="my-3 flex justify-center">
          <ArrowRight className="size-4 rotate-90 text-muted-foreground" />
        </div>
        <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">Recorded as</div>
        <div className="mt-2 grid grid-cols-[64px_1fr_auto] items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-3">
          <div>
            <div className="text-[10px] text-muted-foreground">Date</div>
            <div className="text-[13px] text-foreground">{line.date}</div>
          </div>
          <div className="min-w-0">
            <div className="text-[10px] text-muted-foreground">Description</div>
            <div className="truncate text-[13px] text-foreground">{line.desc}</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-muted-foreground">Amount</div>
            <BsiAmount line={line} />
          </div>
        </div>
      </div>
    </div>
  );
}
