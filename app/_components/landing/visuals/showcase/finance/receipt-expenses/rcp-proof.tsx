import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { RcpPaper } from "./_parts";

/* Highlight 3: the image stays with the expense */
export function RcpProof() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Office supplies</span>
        <span className="text-[13.5px] font-semibold text-foreground">{"\u2013 \u20b9"}1,250</span>
      </div>
      <div className="divide-y divide-border">
        <div className="flex items-center justify-between px-4 py-3 text-[12.5px]">
          <span className="text-muted-foreground">Expense</span>
          <StatusPill label="Logged" tone="done" />
        </div>
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="h-12 w-10 shrink-0 overflow-hidden rounded-[3px]">
            <RcpPaper className="w-[100px] origin-top-left scale-[0.4]" lines={[]} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-foreground">office-supplies.jpg</div>
            <div className="text-[11.5px] text-muted-foreground">Receipt image</div>
          </div>
          <StatusPill label="Attached" tone="done" />
        </div>
      </div>
    </div>
  );
}
