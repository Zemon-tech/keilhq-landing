import React from "react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { RC_RECEIPT } from "./receipt.data";

/** A paper receipt. Paper stays light in both themes, like the real thing. */
export function RcPaper({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <div className={`bg-[#F4F1EA] px-[calc(var(--spacing)*4)] py-[calc(var(--spacing)*4)] text-[#2B2A27] shadow-[0_12px_28px_rgba(0,0,0,0.4)] rounded-[calc(var(--spacing)*0.75)] ${className}`}>
      <div className={`text-center font-bold uppercase tracking-[0.12em] ${compact ? T[10] : T[12]}`}>{RC_RECEIPT.shop}</div>
      <div className={`mt-0.5 text-center text-[#2B2A27]/60 ${compact ? "text-[length:calc(var(--spacing)*1.75)]" : T[10]}`}>{RC_RECEIPT.date}</div>
      <div className="my-[calc(var(--spacing)*2.5)] border-t border-dashed border-[#2B2A27]/30" />
      {!compact &&
        RC_RECEIPT.lines.map(([item, price]) => (
          <div key={item} className={`flex justify-between font-mono leading-[1.9] ${T[11]}`}>
            <span>{item}</span>
            <span>{price}</span>
          </div>
        ))}
      {!compact && <div className="my-[calc(var(--spacing)*2.5)] border-t border-dashed border-[#2B2A27]/30" />}
      <div className={`flex justify-between font-bold ${compact ? T[10] : T[13]}`}>
        <span>TOTAL</span>
        <span>{"\u20b9"}{RC_RECEIPT.total}</span>
      </div>
    </div>
  );
}

export function RcTag({ children }: { children: React.ReactNode }) {
  const pending = children === "PENDING";
  return (
    <span
      className={`whitespace-nowrap border px-1.5 py-0.5 font-medium uppercase tracking-[0.06em] ${R.md} ${T[10]} ${pending ? "border-amber-400/40 bg-amber-400/10 text-amber-600 dark:text-amber-300" : "border-border text-muted-foreground"}`}
    >
      {children}
    </span>
  );
}
