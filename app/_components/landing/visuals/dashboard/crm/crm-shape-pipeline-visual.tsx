export function CrmShapePipelineVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col gap-2.5 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2">
        <span className="text-[11.5px] font-semibold text-foreground">Deals &amp; Onboarding</span>
        <div className="inline-flex items-center gap-1 rounded-md bg-muted/80 p-0.5 text-[10px]">
          {["Table", "Board", "List"].map((v, idx) => (
            <span
              key={v}
              className={`px-2 py-0.5 rounded font-medium ${
                idx === 1 ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {v}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[10.5px]">
        {[
          { stage: "Discovery", deal: "Northstar · $18k" },
          { stage: "Proposal", deal: "Verve Co · $24k" },
          { stage: "Won", deal: "Acme · $32k" },
        ].map((col) => (
          <div
            key={col.stage}
            className="rounded-md border border-border/80 bg-card/60 p-2 flex flex-col gap-1"
          >
            <span className="text-muted-foreground font-medium">{col.stage}</span>
            <span className="font-semibold text-foreground truncate">{col.deal}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
