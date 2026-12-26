import { MessageSquare } from "lucide-react";

export function ChatThreadsFilesVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <MessageSquare className="size-3.5 text-copper" />
        <span>4 threaded replies</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] text-foreground/90">
        @Alex attached <span className="font-medium">Q4-Launch-Checklist.pdf</span>
      </div>
      <span className="text-[10px] text-muted-foreground">Real-time · Scoped to project</span>
    </div>
  );
}
