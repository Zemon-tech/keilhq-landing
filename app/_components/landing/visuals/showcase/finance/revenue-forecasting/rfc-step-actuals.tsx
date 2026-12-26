import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RF_MONTHS, lakh } from "@/_components/landing/visuals/hero/revenue-forecast/revenue-forecast.data";
import { RfHead, RfPill } from "./_parts";

const CHANGE = ["", "+7.9%", "-2.4%", "+15.0%", "+6.5%", "+8.2%"];

/* How it works 2: recorded months with the change from the one before */
export function RfcStepActuals() {
  const rows = RF_MONTHS.slice(0, 6);
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <RfHead title="Recorded revenue" right={<RfPill tone="muted">Monthly</RfPill>} />
      <div className="divide-y divide-border">
        {[...rows].reverse().map((m, i) => {
          const ch = CHANGE[rows.length - 1 - i];
          const down = ch.startsWith("-");
          return (
            <div key={m.m} className="flex items-center gap-3 px-5 py-2.5">
              <span className="w-10 text-[12.5px] text-muted-foreground">{m.m}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-md bg-muted">
                <div className="h-full rounded-md bg-foreground/70" style={{ width: (m.v / 6) * 100 + "%" }} />
              </div>
              <span className="w-14 text-right text-[13px] font-semibold text-foreground">{lakh(m.v)}</span>
              <span className="flex w-16 justify-end">{ch && <RfPill tone={down ? "muted" : "emerald"}>{ch}</RfPill>}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
