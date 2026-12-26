import { BookOpen, Check } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FbkHead } from "./_parts";

/* How it works 1: open a finance book */
const BOOKS = [
  { name: "Main Ledger", sub: "37 transactions", active: true },
  { name: "Client Projects", sub: "14 transactions", active: false },
  { name: "Team Travel", sub: "9 transactions", active: false },
];

export function FbkStepBook() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <FbkHead title="Finance books" right="3 books" />
      <div className="space-y-2.5 p-4">
        {BOOKS.map((b) => (
          <div
            key={b.name}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 ${b.active ? "border-sky-400/40 bg-sky-400/[0.06]" : "border-border bg-background/60"}`}
          >
            <span
              className={`grid size-9 shrink-0 place-items-center rounded-lg ${b.active ? "bg-sky-400/15 text-sky-600 dark:text-sky-300" : "bg-muted text-muted-foreground"}`}
            >
              <BookOpen className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[14px] font-semibold text-foreground">{b.name}</div>
              <div className="text-[11.5px] text-muted-foreground">{b.sub}</div>
            </div>
            {b.active && <Check className="size-4 text-sky-600 dark:text-sky-300" />}
          </div>
        ))}
      </div>
    </div>
  );
}
