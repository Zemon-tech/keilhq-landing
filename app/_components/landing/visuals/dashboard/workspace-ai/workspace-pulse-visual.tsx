import { FileText, Mic, Receipt, Users } from "lucide-react";

export function WorkspacePulseVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      {[
        { icon: FileText, label: "Docs", meta: "Q4 Spec edited 12m ago", badge: "Doc" },
        { icon: Mic, label: "Meetings", meta: "Client sync summary ready", badge: "AI" },
        { icon: Users, label: "CRM", meta: "Northstar moved to Proposal", badge: "$18k" },
        { icon: Receipt, label: "Finances", meta: "2 invoices cleared today", badge: "Paid" },
      ].map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="flex items-center justify-between gap-2 rounded-md bg-card/60 px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Icon className="size-3.5 text-copper shrink-0" />
              <span className="text-[11px] font-medium text-foreground truncate">{item.meta}</span>
            </div>
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
              {item.badge}
            </span>
          </div>
        );
      })}
    </div>
  );
}
