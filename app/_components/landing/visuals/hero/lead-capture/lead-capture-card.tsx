import { ArrowRight } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { LG_LEADS, LG_SOURCES, type LgSource } from "@/_components/landing/visuals/showcase/sales/lead-capture/data";

/* Listing card version: static and sparse. Three sources, one list. */
export function LeadCaptureCard() {
  const keys: LgSource[] = ["website", "meta", "whatsapp"];
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className="flex shrink-0 flex-col gap-3">
          {keys.map((k) => {
            const s = LG_SOURCES[k];
            return (
              <span key={k} className={`grid size-14 place-items-center border border-border bg-card ${R.lg} ${s.tile}`}>
                <s.icon className="size-6" strokeWidth={1.7} />
              </span>
            );
          })}
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className={`min-w-0 flex-1 divide-y divide-border border border-border bg-card ${R.xl}`}>
          {[LG_LEADS[0], LG_LEADS[1], LG_LEADS[2]].map((l) => {
            const s = LG_SOURCES[l.source];
            return (
              <div key={l.name} className="flex items-center gap-3 px-4 py-3.5">
                <span className={`grid size-7 shrink-0 place-items-center ${R.md} ${s.tile}`}>
                  <s.icon className="size-3.5" />
                </span>
                <span className={`truncate font-semibold ${C[14]}`}>{l.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </CardCanvas>
  );
}
