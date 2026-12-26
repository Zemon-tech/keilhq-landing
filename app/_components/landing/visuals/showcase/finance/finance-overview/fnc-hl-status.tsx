import { FileText } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FncHead, FncTag } from "./_parts";

/* Outcome 3: what still needs a follow-up */
export function FncHlStatus() {
  const rows = [
    { client: "Kite Foods", id: "INV-0040", tag: <FncTag tone="overdue">Overdue</FncTag>, amount: "\u20b995,000" },
    { client: "Acme Labs", id: "INV-0042", tag: <FncTag tone="partly">Partly paid</FncTag>, amount: "\u20b980,000 left" },
    { client: "Bluepine Labs", id: "INV-0039", tag: <FncTag tone="sent">Sent</FncTag>, amount: "\u20b960,000" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <FncHead left="Invoices" right="Needs follow-up" />
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.id} className="flex items-center gap-3 px-4 py-3.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
              <FileText className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{r.client}</div>
              <div className="text-[11px] text-muted-foreground">{r.id}</div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              {r.tag}
              <span className="text-[12px] font-semibold text-foreground">{r.amount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}