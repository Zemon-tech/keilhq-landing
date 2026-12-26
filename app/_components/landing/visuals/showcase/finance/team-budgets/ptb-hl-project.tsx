import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PtbTag, PtbTile } from "./_parts";

/* Highlight 1: each project has an amount set aside */
export function PtbHlProject() {
  const rows = [
    { name: "Spring launch", sub: "Campaign and events", amount: "\u20b92,00,000" },
    { name: "Website redesign", sub: "Client delivery", amount: "\u20b91,50,000" },
    { name: "Partner onboarding", sub: "Vendor setup", amount: "\u20b980,000" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Project budgets</span>
        <span className="text-[11.5px] text-muted-foreground">3 projects</span>
      </div>
      <div className="space-y-2.5 p-4">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-3">
            <PtbTile kind="project" className="size-9" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-medium text-foreground">{r.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{r.sub}</div>
            </div>
            <div className="shrink-0 text-right">
              <div className="text-[14px] font-semibold text-foreground">{r.amount}</div>
              <div className="mt-0.5"><PtbTag kind="project" /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
