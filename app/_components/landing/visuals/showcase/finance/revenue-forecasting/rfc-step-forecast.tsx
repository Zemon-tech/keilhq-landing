import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RF_MONTHS, lakh } from "@/_components/landing/visuals/hero/revenue-forecast/revenue-forecast.data";
import { RfHead, RfPill } from "./_parts";

/* How it works 3: the next four months, estimated */
export function RfcStepForecast() {
  const rows = RF_MONTHS.slice(6);
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <RfHead title="Projected revenue" right={<RfPill tone="sky">Forecast</RfPill>} />
      <div className="space-y-2.5 p-5">
        {rows.map((m) => (
          <div key={m.m} className="flex items-center gap-3 rounded-lg border border-dashed border-sky-400/40 bg-sky-400/10 px-3.5 py-3">
            <span className="w-10 text-[12.5px] text-sky-600 dark:text-sky-300">{m.m}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-md bg-background/60">
              <div className="h-full rounded-md bg-sky-400/60" style={{ width: (m.v / 7) * 100 + "%" }} />
            </div>
            <span className="text-[13px] font-semibold text-foreground">{lakh(m.v)}</span>
          </div>
        ))}
        <div className="flex items-center justify-between px-1 pt-1 text-[12px]">
          <span className="text-muted-foreground">Next four months</span>
          <span className="font-semibold text-foreground">{"\u20b9"}23.6L</span>
        </div>
      </div>
    </div>
  );
}
