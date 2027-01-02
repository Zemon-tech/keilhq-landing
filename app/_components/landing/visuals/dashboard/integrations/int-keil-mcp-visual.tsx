import { ArrowText } from "@/_components/landing/arrow-text";
import { Terminal } from "lucide-react";

export function IntKeilMcpVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Terminal className="size-3.5 text-copper" /> KeilHQ MCP
        </span>
        <span className="text-[10px] text-copper">Antigravity · Kiro</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90"><ArrowText text={"\n        Read task → Log progress → Mark Done\n      "} /></div>
    </div>
  );
}
