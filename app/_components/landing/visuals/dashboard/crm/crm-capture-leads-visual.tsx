export function CrmCaptureLeadsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      {[
        { src: "Tally & Web Forms", tag: "Auto" },
        { src: "Meta Lead Ads & WhatsApp", tag: "Live" },
        { src: "CSV / Excel Import", tag: "Instant" },
      ].map((row) => (
        <div
          key={row.src}
          className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <span className="font-medium text-foreground truncate">{row.src}</span>
          <span className="text-[10px] text-copper font-medium shrink-0">{row.tag}</span>
        </div>
      ))}
    </div>
  );
}
