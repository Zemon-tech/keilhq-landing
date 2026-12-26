import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PtbTag, PtbTile } from "./_parts";

/* How it works 2: enter the amount to allocate */
export function PtbStepAmount() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-3">
        <PtbTile kind="project" />
        <span className="flex-1 truncate text-[13.5px] font-semibold text-foreground">Website redesign</span>
        <PtbTag kind="project" />
      </div>
      <div className="space-y-3 p-5">
        <div className="rounded-lg border border-foreground/40 bg-background px-3 py-2.5">
          <div className="text-[10.5px] text-muted-foreground">Amount to allocate</div>
          <div className="text-[20px] font-semibold text-foreground">
            {"\u20b9"}1,50,000<span className="ml-px inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-foreground" />
          </div>
        </div>
        <div className="rounded-lg border border-border bg-background/60 px-3 py-2.5">
          <div className="text-[10.5px] text-muted-foreground">Used for</div>
          <div className="text-[13px] text-foreground">Design, hosting and assets</div>
        </div>
      </div>
      <div className="border-t border-border px-5 py-3">
        <span className="inline-block rounded-md bg-foreground px-3.5 py-1.5 text-[12px] font-semibold text-background">Save budget</span>
      </div>
    </div>
  );
}
