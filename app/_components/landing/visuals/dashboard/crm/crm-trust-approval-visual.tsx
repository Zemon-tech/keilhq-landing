export function CrmTrustApprovalVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="text-[11px] font-semibold text-foreground">Confirm record deletion</div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
        Remove 2 duplicate archived contacts?
      </div>
      <div className="flex justify-end gap-1.5">
        <span className="px-2 py-1 rounded border border-border text-[10px] text-muted-foreground">
          Cancel
        </span>
        <span className="px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10px] font-semibold">
          Approve
        </span>
      </div>
    </div>
  );
}
