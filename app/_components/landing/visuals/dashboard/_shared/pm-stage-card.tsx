export type PmStageCardProps = {
  heading: string;
  meta: string;
  badge: string;
  rows: { left: string; middle: string; right: string }[];
};

export function PmStageCard({
  heading,
  meta,
  badge,
  rows,
}: PmStageCardProps) {
  return (
    <div className="w-full max-w-[680px] mx-auto rounded-sm border border-border bg-background p-5 sm:p-6 shadow-[0_8px_24px_rgba(23,21,20,0.12)] text-left flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3.5">
        <div>
          <h4 className="font-display text-[15px] sm:text-[16px] font-semibold text-foreground tracking-tight">
            {heading}
          </h4>
          <p className="text-[11.5px] text-muted-foreground mt-0.5">{meta}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-card border border-border text-[11.5px] font-medium text-foreground">
          {badge}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {rows.map((row) => (
          <div
            key={row.left}
            className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto] items-center gap-3 rounded-sm border border-border/80 bg-card/60 px-3.5 py-2.5 text-[12px]"
          >
            <span className="font-medium text-foreground truncate">{row.left}</span>
            <span className="hidden sm:inline text-[11px] text-muted-foreground">{row.middle}</span>
            <span className="px-2 py-0.5 rounded bg-copper/12 text-copper text-[10.5px] font-medium shrink-0">
              {row.right}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
