import React from "react";
import { ArrowDownLeft, ArrowUpRight, CalendarDays, ChevronRight, TrendingUp } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { FBK_CSS } from "./finance-books.css";
import { FBK_CATS, FBK_TOTALS, FBK_TXNS, type FbkTxn } from "./finance-books.data";

/* ---------- Finance book: transactions come in, totals and profit follow (animated) ----------
   One 16s loop, all CSS (see finance-books.css.ts for the timeline):
   income and expenses are recorded in the book, the Income and Expenses
   totals appear, spending bars grow by category, then Profit shows what is left. */

const VALUE = "text-[length:calc(var(--spacing)*7)]";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className={`whitespace-nowrap border border-border px-1.5 py-0.5 font-medium uppercase tracking-[0.06em] text-muted-foreground ${R.md} ${T[10]}`}>
      {children}
    </span>
  );
}

function TxnRow({ txn, n }: { txn: FbkTxn; n: number }) {
  const income = txn.kind === "in";
  return (
    <div className={`fbk-r${n} flex items-center gap-3 border-t border-border px-4 py-[calc(var(--spacing)*2.5)] opacity-0`}>
      <span
        className={`grid size-7 shrink-0 place-items-center ${R.md} ${income ? "bg-emerald-400/15 text-emerald-600 dark:text-emerald-300" : "bg-muted text-muted-foreground"}`}
      >
        {income ? <ArrowDownLeft className="size-3.5" strokeWidth={1.8} /> : <ArrowUpRight className="size-3.5" strokeWidth={1.8} />}
      </span>
      <div className="min-w-0 flex-1">
        <div className={`truncate font-semibold ${T[13]}`}>{txn.name}</div>
        <div className={`truncate text-muted-foreground ${T[11]}`}>{txn.sub}</div>
      </div>
      <Tag>{txn.cat}</Tag>
      <span
        className={`w-[calc(var(--spacing)*24)] shrink-0 text-right font-semibold ${T[13]} ${income ? "text-emerald-600 dark:text-emerald-300" : ""}`}
      >
        {income ? "+ \u20b9" : "\u2013 \u20b9"}
        {txn.amount}
      </span>
    </div>
  );
}

function Tile({
  label,
  icon,
  tone,
  value,
  vClass,
  className = "",
  children,
}: {
  label: string;
  icon: React.ReactNode;
  tone: string;
  value: string;
  vClass: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`flex items-center gap-4 border border-border bg-card px-5 py-4 ${R.xl} ${className}`}>
      <span className={`grid size-10 shrink-0 place-items-center ${R.lg} ${tone}`}>{icon}</span>
      <div className="min-w-0 flex-1">
        <div className={`text-muted-foreground ${T[12]}`}>{label}</div>
        <div className={`${vClass} mt-0.5 font-semibold tracking-tight opacity-0 ${VALUE}`}>
          {"\u20b9"}
          {value}
        </div>
      </div>
      {children}
    </div>
  );
}

export function FinanceBooksHero() {
  return (
    <HeroCanvas>
      <style>{FBK_CSS}</style>
      <HeroRail active={5} />
      <div className="fbk-cycle relative flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>{FBK_TOTALS.book}</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Overview</span>
          <span className={`ml-auto inline-flex items-center gap-2 border border-border px-3 py-1.5 text-muted-foreground ${R.md} ${T[12]}`}>
            <CalendarDays className="size-3.5" />
            {FBK_TOTALS.period}
          </span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-8 pt-5">
          <div className="grid grid-cols-3 gap-4">
            <Tile
              label="Income"
              icon={<ArrowDownLeft className="size-5" strokeWidth={1.8} />}
              tone="bg-emerald-400/15 text-emerald-600 dark:text-emerald-300"
              value={FBK_TOTALS.income}
              vClass="fbk-v1"
            />
            <Tile
              label="Expenses"
              icon={<ArrowUpRight className="size-5" strokeWidth={1.8} />}
              tone="bg-amber-400/15 text-amber-600 dark:text-amber-300"
              value={FBK_TOTALS.expenses}
              vClass="fbk-v2"
            />
            <div className={`fbk-ring ${R.xl}`}>
              <Tile
                label="Profit"
                icon={<TrendingUp className="size-5" strokeWidth={1.8} />}
                tone="bg-sky-400/15 text-sky-600 dark:text-sky-300"
                value={FBK_TOTALS.profit}
                vClass="fbk-v3"
              >
                <span
                  className={`fbk-kept whitespace-nowrap border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-medium text-sky-600 opacity-0 dark:text-sky-300 ${R.md} ${T[11]}`}
                >
                  {FBK_TOTALS.kept} kept
                </span>
              </Tile>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-[1.45fr_1fr] gap-4">
            <div className={`overflow-hidden border border-border bg-card ${R.xl}`}>
              <div className="flex h-10 items-center justify-between px-4">
                <span className={`font-semibold ${T[13]}`}>Transactions</span>
                <span className={`text-muted-foreground ${T[11]}`}>{FBK_TOTALS.book}</span>
              </div>
              {FBK_TXNS.map((t, i) => (
                <TxnRow key={t.name} txn={t} n={i + 1} />
              ))}
            </div>

            <div className={`self-start border border-border bg-card ${R.xl}`}>
              <div className="flex h-10 items-center justify-between px-4">
                <span className={`font-semibold ${T[13]}`}>Spending by category</span>
              </div>
              <div className="space-y-[calc(var(--spacing)*4)] border-t border-border px-4 py-4">
                {FBK_CATS.map((c, i) => (
                  <div key={c.name}>
                    <div className={`fbk-ca${i + 1} flex items-baseline justify-between opacity-0`}>
                      <span className={`font-medium ${T[12]}`}>{c.name}</span>
                      <span className={`text-muted-foreground ${T[12]}`}>
                        {"\u20b9"}
                        {c.amount}
                        <span className="ml-2">{c.share}</span>
                      </span>
                    </div>
                    <div className={`mt-1.5 h-2 bg-muted ${R.md}`}>
                      <div
                        className={`fbk-b${i + 1} h-full origin-left bg-amber-400/70 ${R.md}`}
                        style={{ width: `${c.w}%`, transform: "scaleX(0)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
