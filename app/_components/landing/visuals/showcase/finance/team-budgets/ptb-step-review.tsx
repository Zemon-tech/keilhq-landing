import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PtbBar, PtbTile, type PtbKind } from "./_parts";

/* How it works 4: spending against each allocation */
export function PtbStepReview() {
  const rows: { kind: PtbKind; name: string; spent: string; of: string; left: string; pct: number }[] = [
    { kind: "project", name: "Website redesign", spent: "\u20b966,500", of: "\u20b91,50,000", left: "\u20b983,500 left", pct: 44 },
    { kind: "project", name: "Spring launch", spent: "\u20b91,12,000", of: "\u20b92,00,000", left: "\u20b988,000 left", pct: 56 },
    { kind: "person", name: "Saanvi, travel", spent: "\u20b918,500", of: "\u20b940,000", left: "\u20b921,500 left", pct: 46 },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Spent against budget</span>
        <span className="text-[11.5px] text-muted-foreground">This quarter</span>
      </div>
      <div className="space-y-4 p-5">
        {rows.map((r) => (
          <div key={r.name}>
            <div className="flex items-center gap-2.5">
              <PtbTile kind={r.kind} className="size-7" />
              <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.name}</span>
              <span className="shrink-0 text-[12.5px] font-semibold text-foreground">{r.left}</span>
            </div>
            <PtbBar pct={r.pct} className="mt-2.5" />
            <div className="mt-1.5 text-[11px] text-muted-foreground">
              {r.spent} of {r.of}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
