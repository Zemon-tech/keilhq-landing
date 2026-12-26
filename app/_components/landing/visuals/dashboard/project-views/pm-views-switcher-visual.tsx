export function PmViewsSwitcherVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col gap-3 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
        <span className="text-[11.5px] font-semibold text-foreground">Q4 Client Portal Sprint</span>
        <div className="inline-flex items-center gap-1 rounded-md bg-muted/80 p-0.5 text-[10.5px]">
          {["Board", "List", "Calendar", "Timeline"].map((view, idx) => (
            <span
              key={view}
              className={`px-2 py-0.5 rounded font-medium ${
                idx === 0
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {view}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { col: "To Do", task: "Design empty states", tag: "UI" },
          { col: "In Progress", task: "Wire Stripe webhooks", tag: "API" },
          { col: "Done", task: "Approve Q4 spec", tag: "Signed off" },
        ].map((item) => (
          <div
            key={item.col}
            className="rounded-md border border-border/80 bg-card/60 p-2.5 flex flex-col gap-1.5"
          >
            <span className="text-[10px] font-medium text-muted-foreground">{item.col}</span>
            <span className="text-[11px] font-medium text-foreground leading-snug">{item.task}</span>
            <span className="text-[10px] font-medium text-copper">{item.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
