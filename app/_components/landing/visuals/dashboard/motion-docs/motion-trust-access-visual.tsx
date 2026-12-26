import { Globe } from "lucide-react";

export function MotionTrustAccessVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Globe className="size-3.5 text-copper" /> Client Read-Only
        </span>
        <span className="text-[10px] text-copper">Active</span>
      </div>
      <div className="flex flex-col gap-1.5 text-[10.5px]">
        <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5">
          <span className="text-foreground font-medium">Proposal &amp; Call Notes</span>
          <span className="text-copper font-medium">Shared</span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5">
          <span className="text-muted-foreground">Internal Margin Sheet</span>
          <span className="text-muted-foreground">Private</span>
        </div>
      </div>
    </div>
  );
}
