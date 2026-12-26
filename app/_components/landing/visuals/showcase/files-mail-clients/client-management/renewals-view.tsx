import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

export function RenewalsView() {
  const rows: { name: string; date: string; stage: string; health: string }[] = [
    { name: "Northwind", date: "14 Aug", stage: "90 days", health: "bg-copper" },
    { name: "Finlytics", date: "02 Sep", stage: "120 days", health: "bg-copper" },
    { name: "Acme Foods", date: "28 Jul", stage: "60 days", health: "bg-amber-500" },
    { name: "Bluepeak", date: "19 Jul", stage: "60 days", health: "bg-red-500" },
  ];
  return (
    <div className={`${SC_CARD} max-w-[400px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="font-display text-[14px] font-semibold text-foreground">Renewals</span>
        <span className="text-[11.5px] text-muted-foreground">By renewal date</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-3 px-4 py-3">
            <span className={`size-2 shrink-0 rounded-full ${r.health}`} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-medium text-foreground">{r.name}</div>
              <div className="text-[11.5px] text-muted-foreground">Renews {r.date}</div>
            </div>
            <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] text-foreground">
              {r.stage}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
