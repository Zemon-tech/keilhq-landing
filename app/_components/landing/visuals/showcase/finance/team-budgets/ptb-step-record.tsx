import { Receipt } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PtbTile } from "./_parts";

/* How it works 3: recorded expenses sit under the budget they belong to */
export function PtbStepRecord() {
  const rows = [
    { name: "Hosting, annual plan", date: "12 Apr", amount: "\u20b912,000" },
    { name: "Freelance design", date: "18 Apr", amount: "\u20b948,000" },
    { name: "Stock photos", date: "24 Apr", amount: "\u20b96,500" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-3">
        <PtbTile kind="project" />
        <span className="flex-1 truncate text-[13.5px] font-semibold text-foreground">Website redesign</span>
        <span className="text-[11.5px] text-muted-foreground">3 expenses</span>
      </div>
      <div className="space-y-2 p-4">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
            <Receipt className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-foreground">{r.name}</div>
              <div className="text-[11px] text-muted-foreground">{r.date}</div>
            </div>
            <span className="shrink-0 text-[13px] font-semibold text-foreground">{r.amount}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-border px-5 py-3 text-[12.5px]">
        <span className="text-muted-foreground">Total recorded</span>
        <span className="font-semibold text-foreground">{"\u20b9"}66,500</span>
      </div>
    </div>
  );
}
