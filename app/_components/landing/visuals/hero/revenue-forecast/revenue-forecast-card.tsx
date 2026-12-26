import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { RF_FORECAST_TOTAL, RF_MAX, RF_MONTHS, RF_RECORDED_TOTAL } from "./revenue-forecast.data";

/* Listing card version: static and sparse. Recorded months, then the forecast. */
export function RevenueForecastCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 flex-col justify-center gap-5 px-8">
        <div className="flex gap-4">
          <div className={`flex-1 border border-border bg-card px-5 py-4 ${R.xl}`}>
            <div className={`text-muted-foreground ${C[12]}`}>Recorded</div>
            <div className={`mt-1 font-semibold ${C[18]}`}>{RF_RECORDED_TOTAL}</div>
          </div>
          <div className={`flex-1 border border-sky-400/30 bg-sky-400/10 px-5 py-4 ${R.xl}`}>
            <div className={`text-sky-600 dark:text-sky-300 ${C[12]}`}>Forecast</div>
            <div className={`mt-1 font-semibold ${C[18]}`}>{RF_FORECAST_TOTAL}</div>
          </div>
        </div>
        <div className={`flex items-end gap-[calc(var(--spacing)*2.5)] border border-border bg-card px-6 pb-5 pt-6 ${R.xl}`}>
          {RF_MONTHS.map((mo) => (
            <div
              key={mo.m}
              className={`min-w-0 flex-1 ${R.md} ${mo.forecast ? "border border-dashed border-sky-400/50 bg-sky-400/15" : "bg-foreground/80"}`}
              style={{ height: `calc(var(--spacing)*${((mo.v / RF_MAX) * 30).toFixed(1)})` }}
            />
          ))}
        </div>
      </div>
    </CardCanvas>
  );
}
