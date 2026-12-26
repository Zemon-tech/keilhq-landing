import { FileText } from "lucide-react";

export function ChatChannelsDmsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground"># acme-q4-launch</span>
        <span className="text-[10.5px] text-copper font-medium">Project channel · 5 members</span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="rounded-sm border border-border/80 bg-card/60 p-3 flex flex-col gap-1">
          <div className="flex items-center justify-between text-[10.5px]">
            <span className="font-semibold text-foreground">Maya</span>
            <span className="text-muted-foreground">10:14 AM</span>
          </div>
          <p className="text-[11.5px] text-foreground/90 leading-snug">
            Updated the onboarding spec, ready for engineering sign-off.
          </p>
        </div>

        <div className="rounded-sm border border-border/80 bg-card/40 p-3 flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <FileText className="size-3.5 text-copper" /> Onboarding-Spec-v3.md
          </span>
          <span className="text-[10px] text-muted-foreground">3 replies</span>
        </div>
      </div>
    </div>
  );
}
