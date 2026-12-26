import { FileText, Mic } from "lucide-react";

export function ContextPullVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
        <span>Matched workspace sources</span>
        <span className="text-copper font-medium">3 verified</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground flex items-center gap-2">
          <FileText className="size-3 text-indigo dark:text-sandstone" />
          Release Checklist v3
        </div>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground flex items-center gap-2">
          <Mic className="size-3 text-copper" />
          Acme Call · 14:20 timestamp
        </div>
      </div>
    </div>
  );
}
