import React from "react";

export const FNC_TONE = {
  draft: "border-border bg-muted text-muted-foreground",
  sent: "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300",
  partly: "border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300",
  paid: "border-emerald-400/30 bg-emerald-400/15 text-emerald-600 dark:text-emerald-300",
  overdue: "border-rose-400/30 bg-rose-400/15 text-rose-600 dark:text-rose-300",
} as const;

export function FncTag({ tone, children }: { tone: keyof typeof FNC_TONE; children: React.ReactNode }) {
  return (
    <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${FNC_TONE[tone]}`}>
      {children}
    </span>
  );
}

export function FncHead({ left, right }: { left: string; right?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border px-4 py-3">
      <span className="text-[13.5px] font-semibold text-foreground">{left}</span>
      {right && <span className="text-[11.5px] text-muted-foreground">{right}</span>}
    </div>
  );
}

export function FncField({ label, value, className = "" }: { label: string; value: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="text-[11px] text-muted-foreground">{label}</div>
      <div className="mt-1 rounded-md border border-border bg-background/60 px-2.5 py-1.5 text-[13px] font-medium text-foreground">{value}</div>
    </div>
  );
}

/** A paper invoice. Paper stays light in both themes, like the real thing. */
export function FncPaper({ className = "" }: { className?: string }) {
  const lines: [string, string][] = [
    ["Brand site, design", "80,000"],
    ["Brand site, build", "40,000"],
  ];
  return (
    <div className={`rounded-[3px] bg-[#F4F1EA] px-4 py-3.5 text-[#2B2A27] shadow-[0_10px_24px_rgba(0,0,0,0.35)] ${className}`}>
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em]">
        <span>Invoice</span>
        <span>INV-0042</span>
      </div>
      <div className="mt-0.5 text-[9.5px] text-[#2B2A27]/60">Acme Labs &middot; Due 15 May 2026</div>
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
        <span>{"\u20b9"}1,20,000</span>
      </div>
    </div>
  );
}