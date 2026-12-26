import { Check, Pencil } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* What you get 2: details ready to review, one of them being fixed */
export function RcpOutDetails() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Review the details</span>
        <span className="text-[11.5px] text-muted-foreground">3 fields</span>
      </div>
      <div className="space-y-2.5 p-4">
        {[
          ["Vendor", "Stationery shop"],
          ["Date", "9 Apr 2026"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-2.5">
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] text-muted-foreground">{k}</div>
              <div className="truncate text-[13px] font-medium text-foreground">{v}</div>
            </div>
            <Check className="size-4 text-copper" strokeWidth={2.4} />
          </div>
        ))}
        <div className="flex items-center gap-3 rounded-xl border border-foreground/40 bg-background px-3.5 py-2.5">
          <div className="min-w-0 flex-1">
            <div className="text-[10.5px] text-muted-foreground">Total</div>
            <div className="text-[13px] font-medium text-foreground">
              {"\u20b9"}1,250<span className="ml-px inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-foreground" />
            </div>
          </div>
          <Pencil className="size-3.5 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}
