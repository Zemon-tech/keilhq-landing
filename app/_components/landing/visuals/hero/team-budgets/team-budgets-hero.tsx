import React from "react";
import { ChevronRight, FolderKanban, Plus, Receipt, UserRound } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { PTB_CSS } from "./team-budgets.css";

/* ---------- Project and team budgets: a new budget is set, expenses are recorded against it (animated) ----------
   One 16s loop, all CSS (see team-budgets.css.ts for the timeline):
   two budgets are listed, a new project budget lands in the list, three
   expenses are recorded and the spent, remaining and bar values follow. */

const COL = `w-[calc(var(--spacing)*26)] shrink-0 text-right`;

type Kind = "project" | "person";

function Tag({ kind }: { kind: Kind }) {
  const tone =
    kind === "project"
      ? "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300"
      : "border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300";
  return (
    <span className={`shrink-0 whitespace-nowrap border px-2 py-0.5 font-medium ${tone} ${R.md} ${T[10]}`}>
      {kind === "project" ? "Project" : "Teammate"}
    </span>
  );
}

function Tile({ kind }: { kind: Kind }) {
  const Icon = kind === "project" ? FolderKanban : UserRound;
  const tone =
    kind === "project"
      ? "bg-sky-400/15 text-sky-600 dark:text-sky-300"
      : "bg-violet-400/15 text-violet-600 dark:text-violet-300";
  return (
    <span className={`grid size-8 shrink-0 place-items-center ${tone} ${R.md}`}>
      <Icon className="size-4" strokeWidth={1.8} />
    </span>
  );
}

function Bar({ pct, animated = false }: { pct: number; animated?: boolean }) {
  return (
    <span className={`block h-1.5 w-[calc(var(--spacing)*44)] shrink-0 overflow-hidden rounded-full bg-muted`}>
      <span
        className={`${animated ? "ptb-bar" : ""} block h-full rounded-full bg-sky-500/70`}
        style={animated ? { width: "0%" } : { width: `${pct}%` }}
      />
    </span>
  );
}

/* Stacked number states that cross-fade: the first is visible at the start. */
function States({ values, className = "" }: { values: string[]; className?: string }) {
  return (
    <span className={`relative grid ${className}`}>
      {values.map((v, i) => (
        <span key={v} className={`ptb-s${i} [grid-area:1/1] ${i === 0 ? "" : "opacity-0"}`}>
          {v}
        </span>
      ))}
    </span>
  );
}

function StaticRow({ kind, name, sub, budget, spent, left, pct }: { kind: Kind; name: string; sub: string; budget: string; spent: string; left: string; pct: number }) {
  return (
    <div className={`flex items-center gap-3 border border-border bg-card px-4 py-3 ${R.lg}`}>
      <Tile kind={kind} />
      <div className="min-w-0 flex-1">
        <div className={`truncate font-semibold ${T[13]}`}>{name}</div>
        <div className={`truncate text-muted-foreground ${T[11]}`}>{sub}</div>
      </div>
      <Tag kind={kind} />
      <Bar pct={pct} />
      <span className={`${COL} ${T[13]}`}>{budget}</span>
      <span className={`${COL} ${T[13]}`}>{spent}</span>
      <span className={`${COL} font-semibold ${T[13]}`}>{left}</span>
    </div>
  );
}

const EXPENSES = [
  { cls: "ptb-l1", name: "Hosting, annual plan", sub: "12 Apr", amount: "\u20b912,000" },
  { cls: "ptb-l2", name: "Freelance design", sub: "18 Apr", amount: "\u20b948,000" },
  { cls: "ptb-l3", name: "Stock photos", sub: "24 Apr", amount: "\u20b96,500" },
];

export function TeamBudgetsHero() {
  return (
    <HeroCanvas>
      <style>{PTB_CSS}</style>
      <HeroRail active={5} />
      <div className="ptb-cycle relative flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Main Ledger</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Budgets</span>
          <span className={`ml-auto inline-flex items-center gap-1.5 bg-foreground px-3 py-1.5 font-semibold text-background ${R.md} ${T[12]}`}>
            <Plus className="size-3.5" strokeWidth={2.4} />
            New budget
          </span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-8 pt-5">
          {/* Column labels */}
          <div className={`flex items-center gap-3 px-4 pb-2 text-muted-foreground ${T[11]}`}>
            <span className="flex-1">Budget for</span>
            <span className="w-[calc(var(--spacing)*44)] shrink-0" />
            <span className={COL}>Allocated</span>
            <span className={COL}>Spent</span>
            <span className={COL}>Remaining</span>
          </div>

          <div className="flex flex-col gap-2">
            <StaticRow kind="project" name="Spring launch" sub="Campaign and events" budget={"\u20b92,00,000"} spent={"\u20b91,12,000"} left={"\u20b988,000"} pct={56} />
            <StaticRow kind="person" name="Saanvi" sub="Travel" budget={"\u20b940,000"} spent={"\u20b918,500"} left={"\u20b921,500"} pct={46} />

            {/* The new budget lands in the list */}
            <div className="ptb-new grid opacity-0">
              <div className="min-h-0 overflow-hidden">
                <div className={`ptb-ring ${R.lg}`}>
                  <div className={`overflow-hidden border border-border bg-card ${R.lg}`}>
                    <div className="flex items-center gap-3 px-4 py-3">
                      <Tile kind="project" />
                      <div className="min-w-0 flex-1">
                        <div className={`truncate font-semibold ${T[13]}`}>Website redesign</div>
                        <div className={`truncate text-muted-foreground ${T[11]}`}>Client delivery</div>
                      </div>
                      <Tag kind="project" />
                      <Bar pct={0} animated />
                      <span className={`${COL} ${T[13]}`}>{"\u20b91,50,000"}</span>
                      <States className={`${COL} justify-items-end ${T[13]}`} values={["\u20b90", "\u20b912,000", "\u20b960,000", "\u20b966,500"]} />
                      <States className={`${COL} justify-items-end font-semibold ${T[13]}`} values={["\u20b91,50,000", "\u20b91,38,000", "\u20b990,000", "\u20b983,500"]} />
                    </div>
                    {EXPENSES.map((e) => (
                      <div key={e.name} className={`${e.cls} grid opacity-0`}>
                        <div className="min-h-0 overflow-hidden">
                          <div className="flex items-center gap-3 border-t border-border bg-background/60 py-2.5 pl-[calc(var(--spacing)*15)] pr-4">
                            <Receipt className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.8} />
                            <span className={`flex-1 truncate font-medium ${T[12]}`}>{e.name}</span>
                            <span className={`text-muted-foreground ${T[11]}`}>{e.sub}</span>
                            <span className={`w-[calc(var(--spacing)*26)] shrink-0 text-right font-medium ${T[12]}`}>{e.amount}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`flex h-10 shrink-0 items-center gap-2 border-t border-border px-8 text-muted-foreground ${T[12]}`}>
          <span className="ptb-fine opacity-0">
            Website redesign &middot; {"\u20b983,500"} left of {"\u20b91,50,000"}
          </span>
        </div>
      </div>
    </HeroCanvas>
  );
}
