import { FileText, FolderKanban, Receipt, Users } from "lucide-react";

export function TrustGroundedVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="text-[11px] font-medium text-foreground bg-card/80 rounded-md px-2.5 py-1.5 border border-border/70">
        Reading live workspace context
      </div>
      <div className="grid grid-cols-2 gap-1.5 text-[10.5px]">
        {[
          { label: "Tasks", icon: FolderKanban },
          { label: "Docs", icon: FileText },
          { label: "CRM", icon: Users },
          { label: "Finances", icon: Receipt },
        ].map((src) => {
          const Icon = src.icon;
          return (
            <div
              key={src.label}
              className="flex items-center gap-1.5 rounded-md bg-muted/70 px-2 py-1.5 font-medium text-foreground"
            >
              <Icon className="size-3 text-copper shrink-0" />
              <span>{src.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
