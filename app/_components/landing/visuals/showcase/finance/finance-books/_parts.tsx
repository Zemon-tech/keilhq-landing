import React from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { FBK_TXNS, type FbkTxn } from "@/_components/landing/visuals/hero/finance-books/finance-books.data";

export { FBK_CATS, FBK_TOTALS, FBK_TXNS } from "@/_components/landing/visuals/hero/finance-books/finance-books.data";

export const FBK_IN_TILE = "bg-emerald-400/15 text-emerald-600 dark:text-emerald-300";
export const FBK_OUT_TILE = "bg-amber-400/15 text-amber-600 dark:text-amber-300";
export const FBK_PROFIT_TILE = "bg-sky-400/15 text-sky-600 dark:text-sky-300";

export function FbkHead({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border px-4 py-3">
      <span className="text-[13.5px] font-semibold text-foreground">{title}</span>
      {right && <span className="text-[11.5px] text-muted-foreground">{right}</span>}
    </div>
  );
}

export function FbkTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="whitespace-nowrap rounded border border-border px-1.5 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
      {children}
    </span>
  );
}

export function FbkTxnRow({ txn, className = "" }: { txn: FbkTxn; className?: string }) {
  const income = txn.kind === "in";
  return (
    <div className={`flex items-center gap-3 px-4 py-3 ${className}`}>
      <span className={`grid size-7 shrink-0 place-items-center rounded-md ${income ? FBK_IN_TILE : "bg-muted text-muted-foreground"}`}>
        {income ? <ArrowDownLeft className="size-3.5" /> : <ArrowUpRight className="size-3.5" />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold text-foreground">{txn.name}</div>
        <div className="truncate text-[11px] text-muted-foreground">{txn.sub}</div>
      </div>
      <FbkTag>{txn.cat}</FbkTag>
      <span className={`w-[78px] shrink-0 text-right text-[13px] font-semibold ${income ? "text-emerald-600 dark:text-emerald-300" : "text-foreground"}`}>
        {income ? "+ \u20b9" : "\u2013 \u20b9"}
        {txn.amount}
      </span>
    </div>
  );
}

export const FBK_INCOME_TXNS = FBK_TXNS.filter((t) => t.kind === "in");
