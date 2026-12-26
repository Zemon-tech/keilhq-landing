import { ArrowUpRight } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RcpTag, RcpTxn } from "./_parts";

/* What you get 3: the expense in the finance book */
export function RcpOutEntry() {
  const other = [
    { name: "Google Workspace", sub: "Google", amount: "\u2013 \u20b98,250", tags: ["EXPENSE", "SOFTWARE"] },
    { name: "CDN egress", sub: "Vendor", amount: "\u2013 \u20b96,800", tags: ["EXPENSE", "PENDING"] },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Studio Co</span>
        <span className="text-[11.5px] text-muted-foreground">Transactions</span>
      </div>
      <div className="divide-y divide-border">
        <RcpTxn className="bg-sky-400/[0.05]" />
        {other.map((o) => (
          <div key={o.name} className="flex items-center gap-3 px-4 py-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
              <ArrowUpRight className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{o.name}</div>
              <div className="mt-0.5 flex gap-1">
                {o.tags.map((t) => (
                  <RcpTag key={t}>{t}</RcpTag>
                ))}
              </div>
            </div>
            <span className="shrink-0 text-[13px] font-semibold text-foreground">{o.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
