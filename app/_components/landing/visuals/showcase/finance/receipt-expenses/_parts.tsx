import React from "react";
import { ArrowUpRight, Paperclip } from "lucide-react";

/** A paper receipt, bill or invoice. Paper stays light in both themes, like the real thing. */
export function RcpPaper({
  title = "Stationery shop",
  lines = [
    ["Notebooks x4", "600"],
    ["Pens", "350"],
    ["Folders", "300"],
  ],
  total = "1,250",
  className = "",
  rotate,
}: {
  title?: string;
  lines?: [string, string][];
  total?: string;
  className?: string;
  rotate?: number;
}) {
  return (
    <div
      className={`rounded-[3px] bg-[#F4F1EA] px-4 py-3.5 text-[#2B2A27] shadow-[0_10px_24px_rgba(0,0,0,0.35)] ${className}`}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      <div className="text-center text-[11px] font-bold uppercase tracking-[0.12em]">{title}</div>
      <div className="mt-0.5 text-center text-[9px] text-[#2B2A27]/60">9 Apr 2026</div>
      <div className="my-2 border-t border-dashed border-[#2B2A27]/30" />
      {lines.map(([item, price]) => (
        <div key={item} className="flex justify-between font-mono text-[10.5px] leading-[1.8]">
          <span>{item}</span>
          <span>{price}</span>
        </div>
      ))}
      <div className="my-2 border-t border-dashed border-[#2B2A27]/30" />
      <div className="flex justify-between text-[11.5px] font-bold">
        <span>TOTAL</span>
        <span>{"\u20b9"}{total}</span>
      </div>
    </div>
  );
}

export function RcpTag({ children }: { children: React.ReactNode }) {
  const pending = children === "PENDING";
  return (
    <span
      className={`whitespace-nowrap rounded border px-1.5 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.06em] ${pending ? "border-amber-400/40 bg-amber-400/10 text-amber-600 dark:text-amber-300" : "border-border text-muted-foreground"}`}
    >
      {children}
    </span>
  );
}

export function RcpAttached() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-sky-400/30 bg-sky-400/10 px-1.5 py-0.5 text-[10.5px] font-medium text-sky-600 dark:text-sky-300">
      <Paperclip className="size-3" />
      Receipt
    </span>
  );
}

/** The logged expense, as a ledger row. */
export function RcpTxn({ attached = true, className = "" }: { attached?: boolean; className?: string }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 ${className}`}>
      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
        <ArrowUpRight className="size-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold text-foreground">Office supplies</div>
        <div className="truncate text-[11px] text-muted-foreground">Stationery shop</div>
      </div>
      {attached && <RcpAttached />}
      <span className="shrink-0 text-[13px] font-semibold text-foreground">{"\u2013 \u20b9"}1,250</span>
    </div>
  );
}

/** Four corner brackets, like a camera viewfinder. */
export function Brackets({ className = "" }: { className?: string }) {
  const c = "absolute size-4 border-white/80";
  return (
    <div className={`pointer-events-none absolute ${className}`}>
      <span className={`${c} left-0 top-0 rounded-tl-md border-l-2 border-t-2`} />
      <span className={`${c} right-0 top-0 rounded-tr-md border-r-2 border-t-2`} />
      <span className={`${c} bottom-0 left-0 rounded-bl-md border-b-2 border-l-2`} />
      <span className={`${c} bottom-0 right-0 rounded-br-md border-b-2 border-r-2`} />
    </div>
  );
}
