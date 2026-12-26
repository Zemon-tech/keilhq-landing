import { FileText, GitPullRequest, Mic } from "lucide-react";

export function PmAttachedContextVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground pb-1 border-b border-border/60">
        <span>Task #148 · Auth handoff</span>
        <span className="text-[10px] text-copper font-medium">3 linked</span>
      </div>
      {[
        { icon: FileText, label: "Onboarding Spec v3", meta: "Doc" },
        { icon: Mic, label: "Client call decision · 14:10", meta: "Meeting" },
        { icon: GitPullRequest, label: "PR #219 · Session cookie", meta: "Code" },
      ].map((row) => {
        const Icon = row.icon;
        return (
          <div
            key={row.label}
            className="flex items-center justify-between gap-2 rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
          >
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground truncate">
              <Icon className="size-3 text-copper shrink-0" />
              <span className="truncate">{row.label}</span>
            </span>
            <span className="text-[10px] text-muted-foreground shrink-0">{row.meta}</span>
          </div>
        );
      })}
    </div>
  );
}
