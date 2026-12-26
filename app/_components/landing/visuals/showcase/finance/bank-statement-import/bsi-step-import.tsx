import { Check } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BSI_LINES, BsiAmount, BsiHeader } from "./_parts";

/* How it works 3: check the extracted entries, then import them */
export function BsiStepImport() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <BsiHeader title="Lines it read" note="5 entries" />
      <div className="divide-y divide-border">
        {BSI_LINES.map((l) => (
          <div key={l.ref} className="flex items-center gap-3 px-5 py-2.5">
            <span className="grid size-4 shrink-0 place-items-center rounded border border-foreground/40 bg-foreground text-background">
              <Check className="size-3" strokeWidth={3} />
            </span>
            <span className="w-[48px] shrink-0 text-[12px] text-muted-foreground">{l.date}</span>
            <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{l.desc}</span>
            <BsiAmount line={l} />
          </div>
        ))}
      </div>
      <div className="border-t border-border px-5 py-3">
        <span className="inline-block rounded-md bg-foreground px-3.5 py-1.5 text-[12px] font-semibold text-background">Import 5 transactions</span>
      </div>
    </div>
  );
}
