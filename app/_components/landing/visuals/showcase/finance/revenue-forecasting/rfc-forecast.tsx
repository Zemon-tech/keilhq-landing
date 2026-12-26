import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RfBars, RfHead, RfPill } from "./_parts";

/* Highlight 2: estimated future revenue next to recorded figures */
export function RfcForecast() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[420px]`}>
      <RfHead
        title="Revenue outlook"
        right={
          <span className="flex gap-1.5">
            <RfPill tone="muted">Recorded</RfPill>
            <RfPill tone="sky">Forecast</RfPill>
          </span>
        }
      />
      <div className="px-5 pb-5 pt-5">
        <RfBars from={2} to={10} height={130} values={false} />
        <div className="mt-4 flex items-center justify-between rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-2">
          <span className="text-[12px] text-sky-600 dark:text-sky-300">Forecast, May to Aug</span>
          <span className="text-[13.5px] font-semibold text-foreground">{"\u20b9"}23.6L</span>
        </div>
      </div>
    </div>
  );
}
