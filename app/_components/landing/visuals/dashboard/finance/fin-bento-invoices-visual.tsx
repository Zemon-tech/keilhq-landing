export function FinBentoInvoicesVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-semibold text-copper">Pulled from CRM</span>
        <span className="text-[11.5px] font-semibold text-foreground">Acme Corp · Billing</span>
        <span className="text-[10.5px] text-muted-foreground">
          GST/Tax ID, address &amp; retainer terms pre-filled
        </span>
      </div>
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col justify-between gap-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-foreground">Invoice #1042</span>
          <span className="text-copper font-medium">Sent by email</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="px-2 py-0.5 rounded bg-copper/12 text-copper font-medium">Paid</span>
          <span className="px-2 py-0.5 rounded bg-marigold/15 text-marigold font-medium">Partial</span>
          <span className="px-2 py-0.5 rounded bg-clay/12 text-clay dark:text-sandstone font-medium">
            Overdue
          </span>
        </div>
      </div>
    </div>
  );
}
