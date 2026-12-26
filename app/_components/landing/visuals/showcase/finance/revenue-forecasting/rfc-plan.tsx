import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RF_PLAN } from "@/_components/landing/visuals/hero/revenue-forecast/revenue-forecast.data";
import { RfHead } from "./_parts";

/* Highlight 3: weigh upcoming commitments against the estimate */
export function RfcPlan() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[420px]`}>
      <RfHead title="Plan upcoming costs" />
      <div className="space-y-2.5 px-5 pt-4">
        {RF_PLAN.map((p) => (
          <div key={p.name} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3.5 py-3">
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-foreground">{p.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{p.sub}</div>
            </div>
            <span className="shrink-0 text-[13px] font-semibold text-foreground">{p.amount}</span>
          </div>
        ))}
      </div>
      <div className="px-5 pb-5 pt-5">
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-muted-foreground">Planned</span>
          <span className="font-semibold text-foreground">{"\u20b9"}9.6L of {"\u20b9"}23.6L forecast</span>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-md bg-muted">
          <div className="h-full w-[41%] rounded-md bg-sky-400/60" />
        </div>
      </div>
    </div>
  );
}
