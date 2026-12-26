import { ArrowRight, CheckCircle2, Mic } from "lucide-react";

export function PmNoBrokenHandoffsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="rounded-md bg-card/80 border border-border/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground flex items-center gap-1.5">
        <Mic className="size-3 text-copper shrink-0" />
        <span>Discovery Call · Acme</span>
      </div>
      <div className="flex items-center justify-center text-muted-foreground">
        <ArrowRight className="size-3 rotate-90" />
      </div>
      <div className="rounded-md bg-copper/[0.08] border border-copper/25 px-2.5 py-2 text-[11px] font-medium text-foreground flex items-center justify-between">
        <span>3 deliverables + spec linked</span>
        <CheckCircle2 className="size-3.5 text-copper shrink-0" />
      </div>
    </div>
  );
}
