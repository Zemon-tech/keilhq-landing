import { Lock, Users } from "lucide-react";

export function PmClearBoundariesVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <Users className="size-3 text-copper" /> Company Sprint
        </span>
        <span className="text-[10px] text-muted-foreground">Open</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <Lock className="size-3 text-indigo dark:text-sandstone" /> Acme Retainer
        </span>
        <span className="text-[10px] text-copper font-medium">Private · 4</span>
      </div>
    </div>
  );
}
