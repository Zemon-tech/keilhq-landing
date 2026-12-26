import { Calendar, Folder, GitPullRequest, Mail } from "lucide-react";

export function IntEverydayToolsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground">Inbound Stack Sync</span>
        <span className="text-[10.5px] text-copper font-medium">6 active sources</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        {[
          { icon: Mail, label: "Gmail & Zoho Mail" },
          { icon: Calendar, label: "Google Calendar + Meet" },
          { icon: Folder, label: "Drive & OneDrive" },
          { icon: GitPullRequest, label: "GitHub PRs & Issues" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-sm border border-border/80 bg-card/60 px-2.5 py-2 flex items-center gap-2 font-medium text-foreground"
            >
              <Icon className="size-3.5 text-copper shrink-0" />
              <span className="truncate">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
