export function TrustControlVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-foreground">Proposed update</span>
        <span className="px-1.5 py-0.5 rounded bg-marigold/15 text-marigold text-[10px] font-medium">
          Pending
        </span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-2 text-[11px] text-foreground/90">
        Create 3 tasks &amp; reschedule 2 PM sync
      </div>
      <div className="flex items-center justify-end gap-1.5">
        <span className="px-2 py-1 rounded border border-border text-[10px] text-muted-foreground">
          Cancel
        </span>
        <span className="px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10px] font-semibold">
          Confirm
        </span>
      </div>
    </div>
  );
}
