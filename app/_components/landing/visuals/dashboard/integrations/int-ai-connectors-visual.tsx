import { Plug } from "lucide-react";

export function IntAiConnectorsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Plug className="size-3.5 text-copper" /> Gamma Connector
        </span>
        <span className="text-[10px] text-muted-foreground">+ Upcoming MCPs</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Turn workspace notes into a deck or doc
      </div>
    </div>
  );
}
