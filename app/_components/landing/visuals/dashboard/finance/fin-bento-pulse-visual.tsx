export function FinBentoPulseVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-foreground">Monthly Cash Flow</span>
        <span className="text-copper font-semibold">+$29.2k</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
        Income, expenses &amp; recurring costs in one ledger
      </div>
    </div>
  );
}
