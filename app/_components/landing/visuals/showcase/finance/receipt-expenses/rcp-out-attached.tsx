import { Paperclip } from "lucide-react";
import { RcpPaper, RcpTxn } from "./_parts";

/* What you get 4 (wide panel, no chrome): open the expense, see the proof */
export function RcpOutAttached() {
  return (
    <div className="w-full max-w-[520px]">
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <RcpTxn />
        <div className="flex items-center gap-5 border-t border-border bg-background/60 px-4 py-4">
          <RcpPaper className="w-[170px] shrink-0" rotate={-1.5} />
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-1.5 text-[12px] font-medium text-foreground">
              <Paperclip className="size-3.5 text-sky-500" />
              office-supplies.jpg
            </div>
            <div className="text-[12px] leading-[1.5] text-muted-foreground">The proof of purchase, right under the expense.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
