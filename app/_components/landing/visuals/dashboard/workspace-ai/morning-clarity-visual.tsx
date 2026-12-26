import { AlertCircle, Clock, MessageSquare } from "lucide-react";

export function MorningClarityVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-clay dark:text-sandstone">
          <AlertCircle className="size-3.5" /> Blocked (2)
        </span>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Release sign-off waiting on QA
        </div>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Stripe webhook secret rotation
        </div>
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo dark:text-sandstone">
          <MessageSquare className="size-3.5" /> Waiting reply (2)
        </span>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Maya: &ldquo;Ready for Thursday?&rdquo;
        </div>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Alex: &ldquo;Updated pricing tier&rdquo;
        </div>
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-copper">
          <Clock className="size-3.5" /> Due next (2)
        </span>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Send Q4 onboarding deck · 2 PM
        </div>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Review retainer invoice · 4 PM
        </div>
      </div>
    </div>
  );
}
