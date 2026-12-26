export function FinBentoStatementsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Bank Statement Import</span>
        <span className="text-[10px] text-copper">Auto-categorized</span>
      </div>
      <div className="flex flex-wrap gap-1.5 text-[10px] font-medium text-muted-foreground">
        {["PDF", "Scanned Image", "CSV", "Excel"].map((fmt) => (
          <span key={fmt} className="px-2 py-0.5 rounded bg-card border border-border/80">
            {fmt}
          </span>
        ))}
      </div>
    </div>
  );
}
