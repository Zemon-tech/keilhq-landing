export function OrgBentoPersonalizeVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Theme &amp; Dashboard</span>
        <span className="text-[10px] text-muted-foreground">Light / Dark</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
        Custom background · Cards · Shortcuts
      </div>
    </div>
  );
}
