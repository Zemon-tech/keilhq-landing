import { ArrowRight, FileText, FolderKanban, Mic, Sparkles } from "lucide-react";

export function WorkspaceAiVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="rounded-sm border border-border bg-card/70 px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="size-3.5 text-copper shrink-0" />
          <span className="text-[12px] text-foreground font-medium truncate">
            Catch me up on yesterday&apos;s client call and flag blockers
          </span>
        </div>
        <span className="size-5 rounded-md bg-primary text-primary-foreground flex items-center justify-center shrink-0">
          <ArrowRight className="size-3" />
        </span>
      </div>

      <div className="rounded-sm border border-border/80 bg-card/40 p-3.5 flex flex-col gap-2.5">
        <p className="text-[12px] leading-relaxed text-foreground/90">
          From <span className="font-semibold text-foreground">Acme Q4 Sync</span>, Maya approved
          the onboarding timeline. One blocker remains: API key rotation needs sign-off before Friday.
        </p>

        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-copper/10 text-copper text-[10.5px] font-medium">
            <Mic className="size-3" /> Client Call · Yesterday
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted text-foreground/80 text-[10.5px] font-medium">
            <FolderKanban className="size-3" /> Task #142
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted text-foreground/80 text-[10.5px] font-medium">
            <FileText className="size-3" /> Onboarding Spec
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-sm border border-copper/25 bg-copper/[0.06] px-3 py-2 text-[11px]">
        <span className="font-medium text-foreground">Drafted 2 follow-up tasks for Friday</span>
        <span className="px-2.5 py-1 rounded-md bg-primary text-primary-foreground font-medium text-[10.5px]">
          Review &amp; create
        </span>
      </div>
    </div>
  );
}
