import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PtbBar, PtbTag, PtbTile } from "./_parts";

/* Highlight 3: what is left after recorded expenses */
export function PtbHlRemaining() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <PtbTile kind="project" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-foreground">Website redesign</div>
          <div className="text-[11.5px] text-muted-foreground">Allocated {"\u20b9"}1,50,000</div>
        </div>
        <PtbTag kind="project" />
      </div>
      <div className="p-5">
        <div className="text-[11.5px] text-muted-foreground">Remaining</div>
        <div className="mt-1 text-[30px] font-semibold leading-none tracking-tight text-foreground">{"\u20b9"}83,500</div>
        <PtbBar pct={44} className="mt-5 !h-2" />
        <div className="mt-2 flex justify-between text-[12px] text-muted-foreground">
          <span>Spent {"\u20b9"}66,500</span>
          <span>44%</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {[
            ["Allocated", "\u20b91,50,000"],
            ["Recorded", "3 expenses"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-border bg-background/60 px-3 py-2.5">
              <div className="text-[10.5px] text-muted-foreground">{k}</div>
              <div className="text-[13px] font-medium text-foreground">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
