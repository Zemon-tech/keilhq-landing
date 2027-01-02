import { ArrowText } from "@/_components/landing/arrow-text";
import { Sparkles, Terminal } from "lucide-react";

export function IntMcpTwoWayVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="rounded-sm border border-border/80 bg-card/60 p-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="size-3.5 text-copper shrink-0" />
          <span className="text-[11.5px] font-medium text-foreground truncate"><ArrowText text={"\n            Antigravity / Kiro → KeilHQ MCP\n          "} /></span>
        </div>
        <span className="text-[10px] text-copper font-medium shrink-0">Status updated</span>
      </div>

      <div className="rounded-sm border border-copper/25 bg-copper/[0.06] p-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="size-3.5 text-copper shrink-0" />
          <span className="text-[11.5px] font-medium text-foreground truncate"><ArrowText text={"\n            Dashboard AI → Gamma MCP\n          "} /></span>
        </div>
        <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-[10px] font-medium shrink-0">
          Deck ready
        </span>
      </div>
    </div>
  );
}
