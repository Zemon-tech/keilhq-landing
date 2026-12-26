export function FinCashFlowVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground">Operating Book · Cash Flow</span>
        <span className="text-[10.5px] text-copper font-medium">Live on Dashboard</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Inflow", val: "$48,400", tone: "text-copper" },
          { label: "Outflow", val: "$19,200", tone: "text-foreground" },
          { label: "Net Pulse", val: "+$29,200", tone: "text-copper" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-sm border border-border/80 bg-card/60 p-2.5 flex flex-col gap-0.5"
          >
            <span className="text-[10px] text-muted-foreground">{kpi.label}</span>
            <span className={`text-[12.5px] font-semibold ${kpi.tone}`}>{kpi.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
