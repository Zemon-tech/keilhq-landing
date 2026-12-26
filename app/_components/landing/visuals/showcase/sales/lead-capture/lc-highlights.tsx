import { ArrowDown, Check } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PR_WRAP, PrHeader, PrPerson } from "@/_components/landing/visuals/showcase/sales/prospecting/_parts";
import { LG_LEADS, LG_SOURCES, type LgSource } from "./data";
import { LgPill, LgTile } from "./_parts";

/* Highlight 1: every new enquiry in one list */
export function LgHlList() {
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="New leads" meta="All sources" />
      <div className="divide-y divide-border">
        {LG_LEADS.slice(0, 4).map((l) => (
          <div key={l.name} className="flex items-center gap-3 px-4 py-3">
            <PrPerson name={l.name} className="size-8" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{l.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{l.shared}</div>
            </div>
            <LgPill source={l.source} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Highlight 2: details arrive filled in, nothing to copy */
export function LgHlFilled() {
  const rows = [
    ["Name", "Priya Nair"],
    ["Phone", "+91 98XXX XX431"],
    ["Enquiry", "Wants a demo for a 12-person team"],
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <LgTile source="website" className="size-8" />
        <span className="text-[13.5px] font-semibold text-foreground">Website form</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Just now</span>
      </div>
      <div className="flex justify-center py-2.5 text-muted-foreground">
        <ArrowDown className="size-4" strokeWidth={1.8} />
      </div>
      <div className="space-y-2 px-4 pb-4">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2">
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] text-muted-foreground">{k}</div>
              <div className="truncate text-[13px] text-foreground">{v}</div>
            </div>
            <Check className="size-4 shrink-0 text-copper" strokeWidth={2.4} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Highlight 3: the source stays with the lead */
export function LgHlSource() {
  const counts: [LgSource, number][] = [
    ["website", 14],
    ["meta", 9],
    ["whatsapp", 6],
  ];
  const max = 14;
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <PrPerson name="Sneha Kulkarni" className="size-9" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-foreground">Sneha Kulkarni</div>
          <div className="text-[11.5px] text-muted-foreground">Interested in the spring offer</div>
        </div>
        <LgPill source="meta" />
      </div>
      <div className="space-y-3 p-4">
        <div className="text-[11px] font-medium text-muted-foreground">Leads this week</div>
        {counts.map(([k, n]) => (
          <div key={k} className="flex items-center gap-3">
            <span className="w-[112px] shrink-0 truncate text-[12px] text-foreground">{LG_SOURCES[k].label}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-foreground/60" style={{ width: `${(n / max) * 100}%` }} />
            </div>
            <span className="w-5 text-right text-[12px] text-muted-foreground">{n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
