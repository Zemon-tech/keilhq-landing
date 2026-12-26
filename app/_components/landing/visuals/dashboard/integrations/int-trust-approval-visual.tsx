export function IntTrustApprovalVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Gamma wants to create a deck</span>
      </div>
      <div className="text-[10.5px] text-muted-foreground">Uses 10 credits · Exportable link</div>
      <div className="flex justify-end gap-1.5">
        <span className="px-2 py-1 rounded border border-border text-[10px] text-muted-foreground">
          Deny
        </span>
        <span className="px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10px] font-semibold">
          Approve
        </span>
      </div>
    </div>
  );
}
