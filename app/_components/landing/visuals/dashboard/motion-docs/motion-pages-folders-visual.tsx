import { FileText, Folder, Globe, Sparkles } from "lucide-react";

export function MotionPagesFoldersVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-medium text-muted-foreground pb-1 border-b border-border/60">
          Acme Portal · Knowledge Base
        </span>
        {[
          { icon: Folder, label: "Specs & Proposals", meta: "6 pages" },
          { icon: FileText, label: "Q4 Onboarding SOP", meta: "AI edited" },
          { icon: FileText, label: "Client Kickoff Notes", meta: "Shared" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground truncate">
                <Icon className="size-3 text-copper shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="text-[10px] text-muted-foreground shrink-0">{item.meta}</span>
            </div>
          );
        })}
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col justify-between gap-2">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-copper">
            <Sparkles className="size-3" /> AI Writing Help
          </span>
          <p className="text-[11px] leading-relaxed text-foreground/90">
            &ldquo;Turn these bullet points into a client-ready Q4 proposal with milestones.&rdquo;
          </p>
        </div>
        <div className="flex items-center justify-between border-t border-border/60 pt-2 text-[10.5px]">
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <Globe className="size-3" /> Read-only link ready
          </span>
          <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground font-medium">
            Share
          </span>
        </div>
      </div>
    </div>
  );
}
