import { ArrowText } from "@/_components/landing/arrow-text";
import { Check } from "lucide-react";

export function MotionTrustMeetingsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span><ArrowText text={"Call → Next Steps"} /></span>
        <span className="text-[10px] text-copper font-medium">Ready in 4s</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-2 text-[11px] text-foreground/90">
        2 decisions summarized · 3 tasks queued
      </div>
      <div className="flex justify-end">
        <span className="px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10px] font-semibold inline-flex items-center gap-1">
          <Check className="size-3" /> Approve steps
        </span>
      </div>
    </div>
  );
}
