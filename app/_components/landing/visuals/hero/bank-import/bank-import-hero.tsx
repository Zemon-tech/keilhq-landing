import React from "react";
import { ArrowLeft, Check, ChevronRight, FileSpreadsheet, Upload } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { BSI_CSS } from "./bank-import.css";
import { BSI_FILE, BSI_MAP, BSI_ROWS, type BsiRow } from "./bank-import.data";

/* ---------- Bank statement import: a CSV is uploaded, mapped, imported and verified (animated) ----------
   One 16s loop, all CSS (see bank-import.css.ts for the timeline):
   the statement file is chosen, its columns are matched to date, description
   and amount, the lines it read are imported into the book, and the imported
   transactions are verified one by one. One line stays flagged for review. */

const PILL = `inline-flex items-center whitespace-nowrap border px-2 py-0.5 font-medium ${R.md} ${T[11]}`;
const AMBER = `${PILL} border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300`;
const GREEN = `${PILL} border-emerald-400/30 bg-emerald-400/15 text-emerald-600 dark:text-emerald-300`;

function Amount({ row }: { row: BsiRow }) {
  return (
    <span className={`w-[calc(var(--spacing)*28)] shrink-0 text-right font-semibold ${T[13]} ${row.credit ? "text-emerald-600 dark:text-emerald-300" : ""}`}>
      {row.credit ? "+" : "-"}
      {row.amount}
    </span>
  );
}

function LineRow({ row, className = "", children }: { row: BsiRow; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`flex items-center gap-3 border border-border bg-card px-4 py-2 ${R.lg} ${className}`}>
      <span className={`w-[calc(var(--spacing)*14)] shrink-0 text-muted-foreground ${T[12]}`}>{row.date}</span>
      <div className="min-w-0 flex-1">
        <div className={`truncate font-semibold ${T[13]}`}>{row.desc}</div>
        <div className={`truncate text-muted-foreground ${T[11]}`}>{row.ref}</div>
      </div>
      {children}
      <Amount row={row} />
    </div>
  );
}

export function BankImportHero() {
  return (
    <HeroCanvas>
      <style>{BSI_CSS}</style>
      <HeroRail active={5} />
      <div className="bsi-cycle relative flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Main Ledger</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Banking</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`text-muted-foreground ${T[13]}`}>Import statement</span>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden">
          {/* 1. Choose the statement */}
          <div className="bsi-a absolute inset-0 flex items-center justify-center px-8">
            <div className="w-[calc(var(--spacing)*150)]">
              <div className={`flex flex-col items-center gap-2 border border-dashed border-foreground/25 bg-card px-6 py-8 ${R.xl}`}>
                <span className={`grid size-[calc(var(--spacing)*10)] place-items-center bg-muted text-muted-foreground ${R.lg}`}>
                  <Upload className="size-5" strokeWidth={1.7} />
                </span>
                <div className={`font-semibold ${T[14]}`}>Upload a bank statement</div>
                <div className="flex items-center gap-2">
                  <span className={`${PILL} border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300`}>CSV</span>
                  <span className={`${PILL} border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300`}>PDF</span>
                </div>
              </div>
              <div className={`bsi-file mt-3 flex items-center gap-3 border border-border bg-card px-4 py-3 opacity-0 ${R.lg}`}>
                <span className={`grid size-[calc(var(--spacing)*8)] shrink-0 place-items-center bg-sky-400/15 text-sky-600 dark:text-sky-300 ${R.md}`}>
                  <FileSpreadsheet className="size-4" strokeWidth={1.8} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className={`truncate font-medium ${T[13]}`}>{BSI_FILE}</div>
                  <div className="mt-1.5 h-[calc(var(--spacing)*1)] overflow-hidden rounded-full bg-muted">
                    <div className="bsi-bar h-full w-0 rounded-full bg-sky-400" />
                  </div>
                </div>
                <span className={`bsi-read inline-flex items-center gap-1 whitespace-nowrap text-emerald-600 opacity-0 dark:text-emerald-300 ${T[12]}`}>
                  <Check className="size-3.5" strokeWidth={2.4} />
                  5 lines read
                </span>
              </div>
            </div>
          </div>

          {/* 2. Match the columns, preview the lines */}
          <div className="bsi-b absolute inset-0 flex gap-6 px-8 pt-6 opacity-0">
            <div className="w-[calc(var(--spacing)*84)] shrink-0">
              <div className={`mb-3 font-semibold ${T[14]}`}>Match columns</div>
              <div className="space-y-2.5">
                {BSI_MAP.map((m, i) => (
                  <div key={m.field} className={`bsi-m${i + 1} flex items-center gap-3 border border-border bg-card px-4 py-2.5 opacity-0 ${R.lg}`}>
                    <div className="min-w-0 flex-1">
                      <div className={`text-muted-foreground ${T[10]}`}>{m.field}</div>
                      <div className={`mt-0.5 truncate font-medium ${T[13]}`}>{m.col}</div>
                    </div>
                    <Check className="size-4 shrink-0 text-emerald-500" strokeWidth={2.4} />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className={`mb-3 font-semibold ${T[14]}`}>Lines it read</div>
              <div className="space-y-1.5">
                {BSI_ROWS.map((r, i) => (
                  <LineRow key={r.ref} row={r} className={`bsi-r${i + 1} opacity-0`} />
                ))}
              </div>
              <div className="bsi-btn mt-3 opacity-0">
                <span className={`bsi-press inline-block bg-foreground px-3.5 py-1.5 font-semibold text-background ${R.md} ${T[12]}`}>Import 5 transactions</span>
              </div>
            </div>
          </div>

          {/* 3. Imported, then verified */}
          <div className="bsi-c absolute inset-0 flex flex-col px-8 pt-5 opacity-0">
            <div className="mb-3 flex items-center gap-3">
              <ArrowLeft className="size-3.5 text-muted-foreground" />
              <span className={`font-semibold ${T[14]}`}>Imported transactions</span>
              <span className={`ml-auto grid ${T[12]} text-muted-foreground`}>
                <span className="bsi-n1 [grid-area:1/1]">0 of 5 verified</span>
                <span className="bsi-n2 opacity-0 [grid-area:1/1]">4 of 5 verified</span>
              </span>
            </div>
            <div className="space-y-1.5">
              {BSI_ROWS.map((r, i) => {
                const verified = i !== 2;
                return (
                  <LineRow key={r.ref} row={r} className={`bsi-c${i + 1} opacity-0`}>
                    <span className="grid w-[calc(var(--spacing)*26)] shrink-0 justify-items-end">
                      <span className={`${AMBER} ${verified ? `bsi-pv${i + 1}` : ""} [grid-area:1/1]`}>Needs review</span>
                      {verified ? <span className={`${GREEN} bsi-vv${i + 1} opacity-0 [grid-area:1/1]`}>Verified</span> : null}
                    </span>
                  </LineRow>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
