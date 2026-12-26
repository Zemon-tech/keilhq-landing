import { AlertCircle, Check } from "lucide-react";

export function PmBlockersApprovalVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left">
      <div className="flex-1 rounded-md border border-clay/30 bg-clay/[0.06] dark:border-sandstone/30 dark:bg-sandstone/[0.08] px-3 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <AlertCircle className="size-3.5 text-clay dark:text-sandstone shrink-0" />
          <span className="text-[11.5px] font-medium text-foreground truncate">
            Waiting on Maya · Design sign-off due Thu 4:00 PM
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-marigold/15 text-marigold text-[10px] font-medium shrink-0">
          Blocked
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="px-3 py-1.5 rounded-md border border-border text-[11px] font-medium text-muted-foreground">
          Remind
        </span>
        <span className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold inline-flex items-center gap-1">
          <Check className="size-3" /> Approve step
        </span>
      </div>
    </div>
  );
}
