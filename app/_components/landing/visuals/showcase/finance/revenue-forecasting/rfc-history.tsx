import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RfBars, RfHead, RfPill } from "./_parts";

/* Highlight 1: recorded revenue by period */
export function RfcHistory() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[420px]`}>
      <RfHead title="Revenue" right={<RfPill tone="muted">Recorded</RfPill>} />
      <div className="px-5 pt-4">
        <div className="text-[11.5px] text-muted-foreground">April</div>
        <div className="flex items-center gap-2">
          <span className="text-[22px] font-semibold text-foreground">{"\u20b9"}5.3L</span>
          <RfPill tone="emerald">+8.2% vs March</RfPill>
        </div>
      </div>
      <div className="px-5 pb-5 pt-4">
        <RfBars from={0} to={6} height={110} />
      </div>
    </div>
  );
}
