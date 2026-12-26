import { CheckCircle2 } from "lucide-react";

export function CrmTrustHandoffsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground">Connected Workspace</div>
      {["Deal record & promises", "Discovery call notes", "Delivery project"].map((item) => (
        <div
          key={item}
          className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] font-medium text-foreground flex items-center gap-1.5"
        >
          <CheckCircle2 className="size-3 text-copper shrink-0" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}
