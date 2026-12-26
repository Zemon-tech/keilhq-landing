import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RfBars, RfHead } from "./_parts";

/* How it works 4: compare the outlook with a planned cost */
export function RfcStepPlan() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <RfHead title="Outlook and planned costs" />
      <div className="px-5 pt-4">
        <RfBars from={4} to={10} height={90} values={false} />
      </div>
      <div className="px-5 pb-5 pt-4">
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3.5 py-3">
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-foreground">Office expansion</div>
            <div className="truncate text-[11.5px] text-muted-foreground">One-time fit-out in July</div>
          </div>
          <span className="shrink-0 text-[13px] font-semibold text-foreground">{"\u20b9"}6.0L</span>
        </div>
        <div className="mt-2.5 text-[11.5px] text-muted-foreground">Updates as new revenue is recorded</div>
      </div>
    </div>
  );
}
