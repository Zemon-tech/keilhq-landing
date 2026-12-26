export function OrgBentoTokensVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Agent API Tokens</span>
        <span className="text-[10px] text-copper">Active</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        keil_mcp_••••8f2a · Revoke anytime
      </div>
    </div>
  );
}
