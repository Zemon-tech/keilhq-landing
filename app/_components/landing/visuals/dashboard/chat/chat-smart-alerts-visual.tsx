import { Bell } from "lucide-react";

export function ChatSmartAlertsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <Bell className="size-3.5 text-copper" /> Inbox Alerts
        </span>
        <span className="text-[10.5px] font-medium text-copper">Mark all read</span>
      </div>

      {[
        { label: "Alex assigned Task #148 to you", tag: "Task", time: "2m" },
        { label: "Maya shared Q4 Proposal with you", tag: "Doc", time: "14m" },
        { label: "Client sync starts in 30 mins", tag: "Due", time: "Now" },
      ].map((alert) => (
        <div
          key={alert.label}
          className="flex items-center justify-between gap-2 rounded-sm border border-border/80 bg-card/60 px-3 py-2 text-[11px]"
        >
          <span className="font-medium text-foreground truncate">{alert.label}</span>
          <span className="px-1.5 py-0.5 rounded bg-muted text-muted-foreground text-[10px] shrink-0">
            {alert.tag} · {alert.time}
          </span>
        </div>
      ))}
    </div>
  );
}
