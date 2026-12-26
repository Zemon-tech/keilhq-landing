export function FinInvoicesRetainersVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground">Invoice #1042 · Acme Corp</span>
        <span className="px-2 py-0.5 rounded bg-copper/12 text-copper text-[10.5px] font-medium">
          Branded PDF
        </span>
      </div>
      {[
        { label: "Northstar · Monthly Retainer", amt: "$4,800", status: "Overdue 6d", tone: "text-clay dark:text-sandstone" },
        { label: "Acme Corp · Q4 Milestone 2", amt: "$12,000", status: "Paid", tone: "text-copper" },
        { label: "Verve Co · Partial Deposit", amt: "$3,200", status: "Partial", tone: "text-marigold" },
      ].map((inv) => (
        <div
          key={inv.label}
          className="flex items-center justify-between gap-2 rounded-sm border border-border/80 bg-card/60 px-3 py-2 text-[11px]"
        >
          <span className="font-medium text-foreground truncate">{inv.label}</span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-semibold text-foreground">{inv.amt}</span>
            <span className={`text-[10px] font-medium ${inv.tone}`}>{inv.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
