export function OrgBentoSessionsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>MacBook Pro · Chrome</span>
        <span className="text-[10px] text-copper">Current</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-muted-foreground truncate">iPhone 15 · Safari</span>
        <span className="text-clay dark:text-sandstone font-medium shrink-0">Sign out</span>
      </div>
    </div>
  );
}
