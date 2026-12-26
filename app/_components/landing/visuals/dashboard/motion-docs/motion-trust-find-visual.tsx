export function MotionTrustFindVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground border-b border-border/60 pb-1.5">
        Tied to Acme Retainer
      </div>
      <div className="flex flex-col gap-1.5 text-[10.5px]">
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 font-medium text-foreground">
          Spec · Notion synced
        </div>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 font-medium text-foreground">
          Deck · Google Drive link
        </div>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 font-medium text-foreground">
          Call · Yesterday&apos;s notes
        </div>
      </div>
    </div>
  );
}
