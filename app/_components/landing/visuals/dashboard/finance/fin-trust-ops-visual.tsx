import { Receipt } from "lucide-react";

export function FinTrustOpsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <Receipt className="size-3.5 text-copper" /> Built for Daily Ops
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
        Rupee &amp; Dollar Books · Zero heavy accounting jargon
      </div>
    </div>
  );
}
