import { Lock } from "lucide-react";

export function CrmTrustPermissionsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <Lock className="size-3.5 text-copper" /> Deal Database Access
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-foreground font-medium">Sales &amp; Leads</span>
        <span className="text-copper font-semibold">Read / Edit</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-muted-foreground">Contractors</span>
        <span className="text-muted-foreground">Restricted</span>
      </div>
    </div>
  );
}
