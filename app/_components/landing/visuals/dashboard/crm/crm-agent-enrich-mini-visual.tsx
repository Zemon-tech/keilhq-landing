export function CrmAgentEnrichMiniVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Acme Corp</span>
        <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-[10px]">
          1-click Research
        </span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Founders, 45 employees, Series A · Public email verified
      </div>
    </div>
  );
}
