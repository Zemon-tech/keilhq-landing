import React from "react";
import { Building2, Cloud, Globe, Mail, Palette, Repeat, type LucideIcon } from "lucide-react";

export type Bill = {
  name: string;
  vendor: string;
  amount: string;
  freq: "Monthly" | "Yearly";
  day: string;
  mon: string;
  Icon: LucideIcon;
  tile: string;
};

/* Sample recurring bills, listed by next payment date. */
export const BILLS: Bill[] = [
  { name: "Office rent", vendor: "Sharma Estates", amount: "\u20b945,000", freq: "Monthly", day: "1", mon: "May", Icon: Building2, tile: "border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300" },
  { name: "Team email", vendor: "Mailbase", amount: "\u20b93,600", freq: "Monthly", day: "5", mon: "May", Icon: Mail, tile: "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300" },
  { name: "Design tool", vendor: "Pixelcraft", amount: "\u20b91,999", freq: "Monthly", day: "12", mon: "May", Icon: Palette, tile: "border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300" },
  { name: "Cloud hosting", vendor: "Nimbus Cloud", amount: "\u20b98,400", freq: "Monthly", day: "20", mon: "May", Icon: Cloud, tile: "border-emerald-400/30 bg-emerald-400/15 text-emerald-600 dark:text-emerald-300" },
  { name: "Domain renewal", vendor: "Namekart", amount: "\u20b91,499", freq: "Yearly", day: "12", mon: "Nov", Icon: Globe, tile: "border-rose-400/30 bg-rose-400/15 text-rose-600 dark:text-rose-300" },
];

export function FreqPill({ freq }: { freq: Bill["freq"] }) {
  const tone =
    freq === "Monthly"
      ? "border-sky-400/30 bg-sky-400/10 text-sky-600 dark:text-sky-300"
      : "border-violet-400/30 bg-violet-400/10 text-violet-600 dark:text-violet-300";
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${tone}`}>
      <Repeat className="size-3" />
      {freq}
    </span>
  );
}

export function IconTile({ bill, className = "size-8" }: { bill: Bill; className?: string }) {
  const { Icon } = bill;
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg border ${bill.tile} ${className}`}>
      <Icon className="size-4" strokeWidth={1.8} />
    </span>
  );
}

export function Field({ label, children, active = false }: { label: string; children: React.ReactNode; active?: boolean }) {
  return (
    <div className={`rounded-lg border px-3 py-2 ${active ? "border-foreground/40 bg-background" : "border-border bg-background/60"}`}>
      <div className="text-[10px] text-muted-foreground">{label}</div>
      <div className="mt-0.5 flex items-center gap-2 text-[13px] text-foreground">{children}</div>
    </div>
  );
}