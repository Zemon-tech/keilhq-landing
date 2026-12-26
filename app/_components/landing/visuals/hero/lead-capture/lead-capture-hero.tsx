import { ChevronRight, Search } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { LG_LEADS, LG_SOURCES, lgInitials, type LgLead, type LgSource } from "@/_components/landing/visuals/showcase/sales/lead-capture/data";
import { LG_CSS } from "./lead-capture.css";

/* ---------- Lead capture: enquiries from every source land in one CRM list (animated) ----------
   One 16s loop, all CSS (see lead-capture.css.ts for the timeline): a website form,
   Meta Lead Ads and WhatsApp Business each send enquiries. Each lead opens at the top
   of one list, with what the person shared and where it came from. */

const OLDER: LgLead[] = [
  { name: "Rahul Bose", shared: "Asked for a brochure", source: "website", when: "Yesterday" },
  { name: "Tara Jain", shared: "Follow-up on last week's quote", source: "whatsapp", when: "Yesterday" },
];

const COLS = "grid grid-cols-[calc(var(--spacing)*46)_1fr_calc(var(--spacing)*40)_calc(var(--spacing)*18)] items-center gap-x-4";

function SourcePill({ source }: { source: LgSource }) {
  const s = LG_SOURCES[source];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 font-medium ${R.md} ${T[11]} ${s.pill}`}>
      <s.icon className="size-3" strokeWidth={2} />
      {s.label}
    </span>
  );
}

function LeadRow({ lead }: { lead: LgLead }) {
  return (
    <div className={`${COLS} border-b border-border px-4 py-3`}>
      <div className="flex min-w-0 items-center gap-3">
        <span className={`grid size-8 shrink-0 place-items-center rounded-full border border-border bg-muted font-semibold text-muted-foreground ${T[11]}`}>{lgInitials(lead.name)}</span>
        <span className={`truncate font-semibold ${T[13]}`}>{lead.name}</span>
      </div>
      <span className={`truncate text-muted-foreground ${T[13]}`}>{lead.shared}</span>
      <SourcePill source={lead.source} />
      <span className={`text-right text-muted-foreground ${T[11]}`}>{lead.when}</span>
    </div>
  );
}

const SRC_ORDER: LgSource[] = ["website", "meta", "whatsapp"];
const CARD_H = 34;
const GAP = 8;
const CENTERS = SRC_ORDER.map((_, i) => CARD_H / 2 + i * (CARD_H + GAP));
const SVG_H = CARD_H * 3 + GAP * 2;

export function LeadCaptureHero() {
  const newest = [...LG_LEADS].reverse();
  return (
    <HeroCanvas>
      <style>{LG_CSS}</style>
      <HeroRail active={4} />
      <div className="lg-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>CRM</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Leads</span>
          <span className={`ml-auto flex w-[calc(var(--spacing)*52)] items-center gap-2 border border-border px-3 py-1.5 text-muted-foreground ${R.md} ${T[12]}`}>
            <Search className="size-3.5" />
            Search leads&hellip;
          </span>
        </div>

        <div className="flex min-h-0 flex-1 overflow-hidden pl-8 pr-8 pt-6">
          {/* Sources */}
          <div className="w-[calc(var(--spacing)*72)] shrink-0">
            <div className={`mb-3 h-5 font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>Connected sources</div>
            <div className="flex flex-col" style={{ gap: `calc(var(--spacing)*${GAP})` }}>
              {SRC_ORDER.map((k) => {
                const s = LG_SOURCES[k];
                return (
                  <div key={k} className={`lg-src-${k} flex items-center gap-3 border border-border bg-card px-4 ${R.lg}`} style={{ height: `calc(var(--spacing)*${CARD_H})` }}>
                    <span className={`grid size-9 shrink-0 place-items-center ${R.md} ${s.tile}`}>
                      <s.icon className="size-4.5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <div className={`truncate font-semibold ${T[13]}`}>{s.label}</div>
                      <div className={`flex items-center gap-1.5 text-muted-foreground ${T[11]}`}>
                        <span className="size-1.5 rounded-full bg-emerald-400" />
                        Connected
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Connector */}
          <div className="mt-8 w-[calc(var(--spacing)*22)] shrink-0" style={{ height: `calc(var(--spacing)*${SVG_H})` }}>
            <svg viewBox={`0 0 24 ${SVG_H}`} preserveAspectRatio="none" className="h-full w-full overflow-visible">
              {CENTERS.map((y, i) => (
                <path
                  key={i}
                  d={`M0,${y} C12,${y} 12,${CENTERS[1]} 24,${CENTERS[1]}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                  vectorEffect="non-scaling-stroke"
                  className="lg-flow text-muted-foreground/60"
                />
              ))}
            </svg>
          </div>

          {/* The list */}
          <div className="min-w-0 flex-1">
            <div className={`mb-3 flex h-5 items-center gap-2 font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>
              All leads
              <span className={`rounded-full border border-border px-2 py-px normal-case tracking-normal ${T[10]}`}>One list</span>
            </div>
            <div className={`border border-border bg-card ${R.lg} overflow-hidden`}>
              <div className={`${COLS} border-b border-border px-4 py-2 font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>
                <span>Name</span>
                <span>What they shared</span>
                <span>Source</span>
                <span className="text-right">Received</span>
              </div>
              {newest.map((l, i) => {
                const n = 6 - i;
                return (
                  <div key={l.name} className={`lg-row${n} grid opacity-0`}>
                    <div className="min-h-0 overflow-hidden">
                      <div className={`lg-ring${n}`}>
                        <LeadRow lead={{ ...l, when: "Just now" }} />
                      </div>
                    </div>
                  </div>
                );
              })}
              {OLDER.map((l) => (
                <LeadRow key={l.name} lead={l} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
