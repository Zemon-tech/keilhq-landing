import { Mic } from "lucide-react";

export function MotionMeetingRecorderVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
          <Mic className="size-3.5 text-copper" /> Client Sync · 24m
        </span>
        <span className="px-1.5 py-0.5 rounded bg-copper/12 text-copper text-[10px] font-medium">
          EN + HI
        </span>
      </div>
      <p className="text-[11px] text-muted-foreground leading-snug">
        Summary ready · 3 action items extracted from transcript.
      </p>
      <div className="flex items-center justify-between rounded bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="font-medium text-foreground">Create tasks from call</span>
        <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground font-medium">
          1-click
        </span>
      </div>
    </div>
  );
}
