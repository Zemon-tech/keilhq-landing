import { Check } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RcpPaper } from "./_parts";

/* Highlight 2: the details KeilHQ read from the image */
export function RcpDetails() {
  const rows = [
    ["Vendor", "Stationery shop"],
    ["Date", "9 Apr 2026"],
    ["Total", "\u20b91,250"],
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="border-b border-border px-4 py-3 text-[13.5px] font-semibold text-foreground">Details from the receipt</div>
      <div className="flex gap-4 p-4">
        <RcpPaper className="w-[112px] shrink-0 self-start" lines={[]} />
        <div className="min-w-0 flex-1 space-y-3">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center gap-2 border-b border-border pb-2.5 last:border-b-0">
              <div className="min-w-0 flex-1">
                <div className="text-[10.5px] text-muted-foreground">{k}</div>
                <div className="truncate text-[13.5px] font-medium text-foreground">{v}</div>
              </div>
              <Check className="size-4 shrink-0 text-copper" strokeWidth={2.4} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
