import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FncHead, FncTag } from "./_parts";

/* Step 4: open balances and what is overdue */
export function FncStepOpen() {
  const rows: { client: string; note: string; tone: "overdue" | "partly" | "sent"; label: string; amount: string }[] = [
    { client: "Kite Foods", note: "Due 22 Apr", tone: "overdue", label: "Overdue", amount: "\u20b995,000" },
    { client: "Acme Labs", note: "Due 15 May", tone: "partly", label: "Partly paid", amount: "\u20b980,000" },
    { client: "Bluepine Labs", note: "Due 28 Apr", tone: "sent", label: "Sent", amount: "\u20b960,000" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <FncHead left="Open balances" />
      <div className="grid grid-cols-2 gap-3 px-4 pt-4">
        <div className="rounded-lg border border-border bg-background/60 px-3 py-2.5">
          <div className="text-[11px] text-muted-foreground">Outstanding</div>
          <div className="mt-0.5 font-display text-[18px] font-semibold text-foreground">{"\u20b9"}2,35,000</div>
        </div>
        <div className="rounded-lg border border-border bg-background/60 px-3 py-2.5">
          <div className="text-[11px] text-muted-foreground">Overdue</div>
          <div className="mt-0.5 font-display text-[18px] font-semibold text-rose-600 dark:text-rose-300">{"\u20b9"}95,000</div>
        </div>
      </div>
      <div className="mt-2 divide-y divide-border">
        {rows.map((r) => (
          <div key={r.client} className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{r.client}</div>
              <div className="text-[11px] text-muted-foreground">{r.note}</div>
            </div>
            <FncTag tone={r.tone}>{r.label}</FncTag>
            <span className="w-[72px] shrink-0 text-right text-[13px] font-semibold text-foreground">{r.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}