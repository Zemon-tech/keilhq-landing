import { Landmark } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RfHead, RfPill } from "./_parts";

const BOOKS = [
  { name: "Main Ledger", sub: "37 transactions", active: true },
  { name: "Consulting", sub: "12 transactions", active: false },
  { name: "Product sales", sub: "21 transactions", active: false },
];

/* How it works 1: pick the book and open its reports */
export function RfcStepOpen() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <RfHead title="Finance" />
      <div className="space-y-2.5 p-5">
        {BOOKS.map((b) => (
          <div
            key={b.name}
            className={`flex items-center gap-3 rounded-lg border px-3.5 py-3 ${b.active ? "border-sky-400/40 bg-sky-400/10" : "border-border bg-background/60"}`}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-sky-400/15 text-sky-600 dark:text-sky-300">
              <Landmark className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{b.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{b.sub}</div>
            </div>
            {b.active && <RfPill tone="sky">Reports</RfPill>}
          </div>
        ))}
      </div>
    </div>
  );
}
