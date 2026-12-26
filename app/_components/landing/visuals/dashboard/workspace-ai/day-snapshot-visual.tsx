import { Calendar, MessageSquare } from "lucide-react";

export function DaySnapshotVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3.5 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-copper" />
          <span className="text-[12px] font-semibold text-foreground tracking-tight">
            Today&apos;s Command Center
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground font-medium">
          3 items need attention
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-sm border border-border/80 bg-card/60 p-3 flex flex-col gap-1">
          <span className="text-[10.5px] font-medium text-muted-foreground">Current Focus</span>
          <span className="text-[12.5px] font-semibold text-foreground leading-snug">
            Finalize Q4 release spec
          </span>
          <span className="text-[10.5px] text-copper font-medium mt-0.5">
            Due 2:00 PM · Deep work
          </span>
        </div>
        <div className="rounded-sm border border-border/80 bg-card/60 p-3 flex flex-col gap-1">
          <span className="text-[10.5px] font-medium text-muted-foreground">Urgent Blockers</span>
          <span className="text-[12.5px] font-semibold text-foreground leading-snug">
            2 tasks waiting on review
          </span>
          <span className="text-[10.5px] text-clay dark:text-sandstone font-medium mt-0.5">
            Auth PR &amp; billing check
          </span>
        </div>
      </div>

      <div className="rounded-sm border border-border/80 bg-card/40 p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <MessageSquare className="size-3.5 text-indigo dark:text-sandstone" />
            2 replies waiting
          </span>
          <span className="text-muted-foreground">Northstar, Acme</span>
        </div>
        <div className="flex items-center justify-between text-[11px] border-t border-border/60 pt-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Calendar className="size-3.5 text-marigold" />
            Up next: Client sync
          </span>
          <span className="text-muted-foreground">3:30 PM</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 pt-1">
        {[
          { label: "Docs", val: "4 updated" },
          { label: "Meetings", val: "2 notes" },
          { label: "Deals", val: "$42k open" },
          { label: "Finance", val: "1 overdue" },
        ].map((pulse) => (
          <div
            key={pulse.label}
            className="rounded-md bg-muted/70 px-2 py-1.5 flex flex-col"
          >
            <span className="text-[10px] text-muted-foreground">{pulse.label}</span>
            <span className="text-[11px] font-semibold text-foreground truncate">{pulse.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
