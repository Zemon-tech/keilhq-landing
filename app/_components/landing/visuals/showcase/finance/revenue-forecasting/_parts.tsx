import React from "react";
import { RF_MAX, RF_MONTHS, lakh } from "@/_components/landing/visuals/hero/revenue-forecast/revenue-forecast.data";

export function RfHead({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border px-5 py-3">
      <span className="text-[13.5px] font-semibold text-foreground">{title}</span>
      {right}
    </div>
  );
}

export function RfPill({ tone, children }: { tone: "sky" | "emerald" | "muted"; children: React.ReactNode }) {
  const c =
    tone === "sky"
      ? "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300"
      : tone === "emerald"
        ? "border-emerald-400/30 bg-emerald-400/15 text-emerald-600 dark:text-emerald-300"
        : "border-border text-muted-foreground";
  return <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[10.5px] font-medium ${c}`}>{children}</span>;
}

/** Monthly bars. `from`/`to` slice the sample months; forecast months are dashed and tinted. */
export function RfBars({ from = 0, to = 10, height = 120, values = true }: { from?: number; to?: number; height?: number; values?: boolean }) {
  const months = RF_MONTHS.slice(from, to);
  return (
    <div>
      <div className="flex items-end gap-2" style={{ height: height + 18 }}>
        {months.map((m) => (
          <div key={m.m} className="flex min-w-0 flex-1 flex-col items-center justify-end">
            {values && <span className={`mb-1 text-[10.5px] font-semibold ${m.forecast ? "text-sky-600 dark:text-sky-300" : "text-foreground"}`}>{lakh(m.v)}</span>}
            <div
              className={`w-full rounded-md ${m.forecast ? "border border-dashed border-sky-400/50 bg-sky-400/15" : "bg-foreground/80"}`}
              style={{ height: (m.v / RF_MAX) * height }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-2">
        {months.map((m) => (
          <span key={m.m} className="min-w-0 flex-1 text-center text-[10.5px] text-muted-foreground">
            {m.m}
          </span>
        ))}
      </div>
    </div>
  );
}
