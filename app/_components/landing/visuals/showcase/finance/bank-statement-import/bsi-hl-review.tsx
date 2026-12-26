import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BSI_LINES, BsiAmount, BsiHeader, BsiPill } from "./_parts";

/* Highlight 3: review imported transactions together */
export function BsiHlReview() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[420px]`}>
      <BsiHeader title="Imported transactions" note="4 of 5 verified" />
      <div className="divide-y divide-border">
        {BSI_LINES.map((l, i) => (
          <div key={l.ref} className="flex items-center gap-3 px-5 py-2.5">
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-foreground">{l.desc}</div>
              <div className="text-[11.5px] text-muted-foreground">{l.date}</div>
            </div>
            {i === 2 ? <BsiPill tone="amber">Needs review</BsiPill> : <BsiPill tone="green">Verified</BsiPill>}
            <BsiAmount line={l} className="w-[92px] text-right" />
          </div>
        ))}
      </div>
    </div>
  );
}
