import { Bell, Check } from "lucide-react";

export function ChatOneClickReadVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left">
      <div className="flex flex-col gap-1">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-foreground">
          <Bell className="size-3.5 text-copper" /> 3 new updates across your projects
        </span>
        <span className="text-[11px] text-muted-foreground">
          1 assignment · 1 shared doc · 1 mention
        </span>
      </div>
      <span className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 w-fit">
        <Check className="size-3" /> Mark all read
      </span>
    </div>
  );
}
