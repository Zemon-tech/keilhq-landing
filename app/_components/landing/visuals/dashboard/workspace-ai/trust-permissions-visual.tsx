import { Lock } from "lucide-react";

export function TrustPermissionsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="size-3.5 text-copper" /> Role-scoped access
        </span>
        <span className="text-[10px] text-copper">Enforced</span>
      </div>
      <div className="flex flex-col gap-1.5 text-[10.5px]">
        <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5">
          <span className="text-foreground font-medium">Engineering &amp; Docs</span>
          <span className="text-copper font-medium">Allowed</span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5">
          <span className="text-muted-foreground">Private Payroll Ledger</span>
          <span className="text-muted-foreground">Restricted</span>
        </div>
      </div>
    </div>
  );
}
