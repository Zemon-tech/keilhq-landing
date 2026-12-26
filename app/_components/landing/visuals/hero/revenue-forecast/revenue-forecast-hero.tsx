import { ChevronRight, Plus } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { RF_CSS } from "./revenue-forecast.css";
import { RF_FORECAST_TOTAL, RF_MAX, RF_MONTHS, RF_PLAN, RF_RECORDED_TOTAL, lakh } from "./revenue-forecast.data";

/* ---------- Revenue forecasting: recorded months, then the outlook, then planning (animated) ----------
   One 16s loop, all CSS (see revenue-forecast.css.ts for the timeline). */

const PLOT = 62; // plot height in canvas units

export function RevenueForecastHero() {
  return (
    <HeroCanvas>
      <style>{RF_CSS}</style>
      <HeroRail active={5} />
      <div className="rf-cycle relative flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Main Ledger</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Reports</span>
          <span className={`ml-4 border border-border bg-muted px-2.5 py-1 font-medium ${R.md} ${T[12]}`}>Revenue</span>
          <span className={`inline-flex items-center gap-1.5 border border-border px-2.5 py-1 text-muted-foreground ${R.md} ${T[12]}`}>
            Monthly
          </span>
          <span className={`ml-auto inline-flex items-center gap-1.5 bg-foreground px-3 py-1.5 font-semibold text-background ${R.md} ${T[12]}`}>
            <Plus className="size-3.5" strokeWidth={2.4} />
            Record
          </span>
        </div>

        <div className="flex min-h-0 flex-1 gap-6 p-8">
          {/* Chart */}
          <div className={`flex min-w-0 flex-1 flex-col border border-border bg-card p-6 ${R.xl}`}>
            <div className="flex gap-4">
              <div className={`min-w-[calc(var(--spacing)*44)] border border-border px-4 py-3 ${R.lg}`}>
                <div className={`text-muted-foreground ${T[11]}`}>Recorded, Nov to Apr</div>
                <div className="rf-k1 opacity-0">
                  <div className={`mt-1 font-semibold ${T[16]}`}>{RF_RECORDED_TOTAL}</div>
                </div>
              </div>
              <div className={`min-w-[calc(var(--spacing)*44)] border border-sky-400/30 bg-sky-400/10 px-4 py-3 ${R.lg}`}>
                <div className={`text-sky-600 dark:text-sky-300 ${T[11]}`}>Forecast, May to Aug</div>
                <div className="rf-k2 opacity-0">
                  <div className={`mt-1 font-semibold ${T[16]}`}>{RF_FORECAST_TOTAL}</div>
                </div>
              </div>
            </div>

            <div className="relative mt-6 flex flex-1 flex-col justify-end">
              {/* Divider between recorded and forecast months */}
              <div className="rf-fc absolute bottom-[calc(var(--spacing)*5)] left-[60%] top-0 w-0 border-l border-dashed border-border opacity-0" />
              <div className="flex items-end gap-[calc(var(--spacing)*3)]">
                {RF_MONTHS.map((mo, i) => (
                  <div key={mo.m} className="flex min-w-0 flex-1 flex-col items-center justify-end">
                    <span className={`rf-v${i} mb-1.5 font-semibold opacity-0 ${T[11]} ${mo.forecast ? "text-sky-600 dark:text-sky-300" : ""}`}>
                      {lakh(mo.v)}
                    </span>
                    <div
                      className={`rf-g${i} w-full origin-bottom ${R.md} ${mo.forecast ? "border border-dashed border-sky-400/50 bg-sky-400/15" : "bg-foreground/80"}`}
                      style={{ height: `calc(var(--spacing)*${((mo.v / RF_MAX) * PLOT).toFixed(1)})`, transform: "scaleY(0)" }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex gap-[calc(var(--spacing)*3)]">
                {RF_MONTHS.map((mo) => (
                  <span key={mo.m} className={`min-w-0 flex-1 text-center text-muted-foreground ${T[11]}`}>
                    {mo.m}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Planning */}
          <div className={`rf-plan flex w-[calc(var(--spacing)*84)] shrink-0 flex-col border border-border bg-card p-6 opacity-0 ${R.xl}`}>
            <div className={`font-semibold ${T[14]}`}>Plan upcoming costs</div>
            <div className={`mt-0.5 text-muted-foreground ${T[11]}`}>Compared with the May to Aug forecast</div>
            <div className="mt-5 space-y-3">
              {RF_PLAN.map((p, i) => (
                <div key={p.name} className={`rf-p${i + 1} flex items-center gap-3 border border-border bg-background/60 px-4 py-3 opacity-0 ${R.lg}`}>
                  <div className="min-w-0 flex-1">
                    <div className={`truncate font-medium ${T[13]}`}>{p.name}</div>
                    <div className={`truncate text-muted-foreground ${T[11]}`}>{p.sub}</div>
                  </div>
                  <span className={`shrink-0 font-semibold ${T[13]}`}>{p.amount}</span>
                </div>
              ))}
            </div>
            <div className="rf-cmp mt-auto opacity-0">
              <div className={`flex items-center justify-between ${T[12]}`}>
                <span className="text-muted-foreground">Planned</span>
                <span className="font-semibold">{"\u20b9"}9.6L of {RF_FORECAST_TOTAL}</span>
              </div>
              <div className={`mt-2 h-[calc(var(--spacing)*2.5)] overflow-hidden bg-muted ${R.md}`}>
                <div className={`rf-fill h-full w-[41%] origin-left bg-sky-400/60 ${R.md}`} style={{ transform: "scaleX(0)" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
