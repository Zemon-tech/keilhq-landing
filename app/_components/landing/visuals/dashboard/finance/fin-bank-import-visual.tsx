export function FinBankImportVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground">Statement_Nov.pdf</span>
        <span className="text-[10.5px] text-copper font-medium">PDF · Image · CSV · Excel</span>
      </div>
      <div className="flex flex-col gap-1.5 text-[11px]">
        {[
          { tx: "AWS Cloud Services", cat: "Infrastructure", amt: "-$640" },
          { tx: "Stripe Payout · Acme", cat: "Client Revenue", amt: "+$12,000" },
          { tx: "Figma Organization", cat: "Software", amt: "-$180" },
        ].map((row) => (
          <div
            key={row.tx}
            className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5"
          >
            <span className="font-medium text-foreground truncate">{row.tx}</span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[10px] text-muted-foreground">{row.cat}</span>
              <span className="font-semibold text-foreground">{row.amt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
