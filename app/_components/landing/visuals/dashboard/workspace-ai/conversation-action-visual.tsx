import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export function ConversationActionVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left">
      <div className="flex-1 rounded-md border border-border bg-card/70 px-3 py-2.5 flex items-center gap-2">
        <Sparkles className="size-3.5 text-copper shrink-0" />
        <span className="text-[11.5px] font-medium text-foreground">
          &ldquo;Draft a rollout plan, schedule 3 tasks, and update Northstar&apos;s deal.&rdquo;
        </span>
      </div>

      <ArrowRight className="size-4 text-muted-foreground shrink-0 self-center rotate-90 sm:rotate-0" />

      <div className="flex flex-col gap-1.5 shrink-0 min-w-[180px]">
        {[
          "Rollout plan doc created",
          "3 tasks scheduled this week",
          "Deal stage → Active",
        ].map((done) => (
          <div
            key={done}
            className="flex items-center gap-1.5 text-[11px] font-medium text-foreground"
          >
            <CheckCircle2 className="size-3.5 text-copper shrink-0" />
            <span>{done}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
