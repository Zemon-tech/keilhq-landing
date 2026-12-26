import type { ReactNode } from "react";

export type BsiLine = { date: string; desc: string; ref: string; amount: string; credit: boolean };

export const BSI_FILE = "bank-statement-mar-2026.csv";

export const BSI_LINES: BsiLine[] = [
  { date: "03 Mar", desc: "Cloud hosting", ref: "UPI / 4821", amount: "\u20b94,200.00", credit: false },
  { date: "05 Mar", desc: "Acme Retail Ltd", ref: "NEFT / 7730", amount: "\u20b985,000.00", credit: true },
  { date: "07 Mar", desc: "Office Mart", ref: "POS / 1190", amount: "\u20b91,250.00", credit: false },
  { date: "11 Mar", desc: "Rohan Mehta", ref: "IMPS / 5521", amount: "\u20b918,000.00", credit: false },
  { date: "14 Mar", desc: "Northwind Traders", ref: "NEFT / 9084", amount: "\u20b942,300.00", credit: true },
];

const TONES = {
  sky: "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300",
  violet: "border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300",
  green: "border-emerald-400/30 bg-emerald-400/15 text-emerald-600 dark:text-emerald-300",
  amber: "border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300",
  gray: "border-border bg-muted text-muted-foreground",
} as const;

export function BsiPill({ tone, children }: { tone: keyof typeof TONES; children: ReactNode }) {
  return (
    <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${TONES[tone]}`}>
      {children}
    </span>
  );
}

export function BsiIconTile({ tone, children }: { tone: keyof typeof TONES; children: ReactNode }) {
  return <span className={`grid size-8 shrink-0 place-items-center rounded-lg border ${TONES[tone]}`}>{children}</span>;
}

export function BsiAmount({ line, className = "" }: { line: BsiLine; className?: string }) {
  return (
    <span className={`shrink-0 text-[13px] font-semibold tabular-nums ${line.credit ? "text-emerald-600 dark:text-emerald-300" : "text-foreground"} ${className}`}>
      {line.credit ? "+" : "-"}
      {line.amount}
    </span>
  );
}

export function BsiHeader({ title, note }: { title: string; note?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
      <span className="text-[13.5px] font-semibold text-foreground">{title}</span>
      {note ? <span className="text-[11.5px] text-muted-foreground">{note}</span> : null}
    </div>
  );
}
