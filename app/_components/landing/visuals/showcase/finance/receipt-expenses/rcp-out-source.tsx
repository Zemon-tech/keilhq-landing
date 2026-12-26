import { RcpPaper } from "./_parts";

/* What you get 1 (wide panel, no chrome): the original document, kept */
export function RcpOutSource() {
  return (
    <div className="flex w-full max-w-[520px] items-center gap-6">
      <RcpPaper className="w-[210px] shrink-0" rotate={-2} />
      <div className="min-w-0 space-y-3">
        <div>
          <div className="text-[11px] text-muted-foreground">Source image</div>
          <div className="mt-0.5 truncate font-display text-[16px] font-semibold text-foreground">office-supplies.jpg</div>
        </div>
        <div className="space-y-1.5 text-[12.5px] text-muted-foreground">
          <div>Stationery shop</div>
          <div>9 Apr 2026</div>
        </div>
        <span className="inline-block rounded-md border border-border bg-card px-2.5 py-1 text-[11.5px] text-foreground">Attached to Office supplies</span>
      </div>
    </div>
  );
}
