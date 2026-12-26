import { Repeat } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* How it works 2: mark it recurring and choose the interval */
export function RblStepRepeat() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Team email</span>
        <span className="text-[11.5px] text-muted-foreground">{"\u20b9"}3,600</span>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3.5 py-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300">
            <Repeat className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-semibold text-foreground">Recurring</div>
            <div className="text-[11.5px] text-muted-foreground">This expense repeats</div>
          </div>
          <span className="flex h-5 w-9 shrink-0 items-center justify-end rounded-full bg-foreground p-0.5">
            <span className="size-4 rounded-full bg-background" />
          </span>
        </div>
        <div>
          <div className="mb-1.5 text-[10.5px] text-muted-foreground">Repeats</div>
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-background/60 p-1">
            <span className="rounded-md bg-foreground py-1.5 text-center text-[12.5px] font-semibold text-background">Monthly</span>
            <span className="rounded-md py-1.5 text-center text-[12.5px] text-muted-foreground">Yearly</span>
          </div>
        </div>
      </div>
    </div>
  );
}