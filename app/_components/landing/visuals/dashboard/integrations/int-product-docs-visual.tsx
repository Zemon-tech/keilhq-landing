import { FileText, GitPullRequest } from "lucide-react";

export function IntProductDocsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <GitPullRequest className="size-3.5 text-copper" /> GitHub PR #219
        </span>
        <span className="text-[10px] text-copper font-medium">Linked to Task</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <FileText className="size-3.5 text-indigo dark:text-sandstone" /> Notion Wiki
        </span>
        <span className="text-[10px] text-muted-foreground">Synced</span>
      </div>
    </div>
  );
}
