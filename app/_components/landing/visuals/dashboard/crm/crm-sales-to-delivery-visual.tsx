import { ArrowRight, CheckCircle2 } from "lucide-react";

export function CrmSalesToDeliveryVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left">
      <div className="rounded-md border border-copper/30 bg-copper/[0.06] px-3 py-2 flex flex-col gap-0.5">
        <span className="text-[10px] font-semibold text-copper">Deal Won · $32,000</span>
        <span className="text-[11.5px] font-semibold text-foreground">Acme Q4 Retainer</span>
      </div>

      <ArrowRight className="size-4 text-muted-foreground shrink-0 self-center rotate-90 sm:rotate-0" />

      <div className="flex flex-wrap gap-1.5 text-[10.5px]">
        {["Project Space", "Kickoff Brief", "Invoice #1042"].map((target) => (
          <span
            key={target}
            className="inline-flex items-center gap-1 rounded-md bg-card border border-border px-2.5 py-1.5 font-medium text-foreground"
          >
            <CheckCircle2 className="size-3 text-copper" /> {target}
          </span>
        ))}
      </div>
    </div>
  );
}
