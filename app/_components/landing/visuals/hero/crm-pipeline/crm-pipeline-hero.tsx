import type { ReactNode } from "react";
import { ChevronRight, ListChecks, Plus, Search } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { CRMP_DEALS, CRMP_STAGES, CRMP_TONE_DOT, CRMP_TONE_PILL, type CrmpDeal } from "@/_components/landing/visuals/showcase/sales/crm-pipeline/data";
import { CRMP_CSS } from "./crm-pipeline.css";

/* ---------- Pipeline: deals on a sales board, with the next step attached (animated) ----------
   One 16s loop, all CSS (see crm-pipeline.css.ts for the timeline): a deal gets an update,
   moves to the next stage, gets a follow-up task with an owner and due date, and the
   Stalled view picks out deals that have sat in a stage for a while. */

const D = CRMP_DEALS;

/* A block that opens and closes in height; the animation class sets grid-template-rows and opacity. */
function Reveal({ cls, children }: { cls: string; children: ReactNode }) {
  return (
    <div className={`${cls} grid opacity-0`}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

function Note({ text }: { text: string }) {
  return <div className={`mt-2 border-t border-border pt-2 text-muted-foreground ${T[11]}`}>{text}</div>;
}

function Card({
  deal,
  ringCls = "",
  age,
  children,
}: {
  deal: CrmpDeal;
  ringCls?: string;
  age?: { text: string; cls: string };
  children?: ReactNode;
}) {
  return (
    <div className={`${ringCls} border border-border bg-card px-3 py-2.5 ${R.lg}`}>
      <div className={`truncate font-semibold ${T[13]}`}>{deal.name}</div>
      <div className="mt-1.5 flex items-center gap-2">
        <span className={`text-muted-foreground ${T[12]}`}>{deal.value}</span>
        {age ? (
          <span className={`${age.cls} ml-auto whitespace-nowrap border px-2 py-0.5 font-medium opacity-0 ${R.md} ${T[10]} ${CRMP_TONE_PILL.amber}`}>{age.text}</span>
        ) : null}
        <Face name={deal.owner} className={`size-5 ${age ? "" : "ml-auto"}`} />
      </div>
      {children}
    </div>
  );
}

/* Wrapper that gives a card its gap, so the gap collapses with the card. */
function Slot({ children }: { children: ReactNode }) {
  return <div className="pb-2">{children}</div>;
}

function Column({ id, children }: { id: string; children: ReactNode }) {
  const s = CRMP_STAGES.find((x) => x.id === id)!;
  return (
    <div className="min-w-0 flex-1">
      <div className="mb-3 flex h-5 items-center gap-2">
        <span className={`size-2 rounded-full ${CRMP_TONE_DOT[s.tone]}`} />
        <span className={`font-semibold ${T[12]}`}>{s.label}</span>
      </div>
      <div>{children}</div>
    </div>
  );
}

function Tab({ label, count, active, cls = "" }: { label: string; count: number; active?: boolean; cls?: string }) {
  return (
    <span
      className={`${cls} flex items-center gap-2 border px-3 py-1.5 ${R.md} ${T[12]} ${active ? "border-border bg-muted font-semibold text-foreground" : "border-transparent text-muted-foreground"}`}
    >
      {label}
      <span className={`text-muted-foreground ${T[11]}`}>{count}</span>
    </span>
  );
}

export function CrmPipelineHero() {
  return (
    <HeroCanvas>
      <style>{CRMP_CSS}</style>
      <HeroRail active={4} />
      <div className="crmp-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>CRM</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>New business</span>
          <span className={`ml-auto flex w-[calc(var(--spacing)*52)] items-center gap-2 border border-border px-3 py-1.5 text-muted-foreground ${R.md} ${T[12]}`}>
            <Search className="size-3.5" />
            Search deals&hellip;
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2 px-8 pt-5">
          <Tab label="Board" count={7} active />
          <Tab label="Due this week" count={3} />
          <Tab label="Stalled" count={2} cls="crmp-tab" />
          <span className={`ml-auto flex items-center gap-1.5 border border-border px-3 py-1.5 text-muted-foreground ${R.md} ${T[12]}`}>
            <Plus className="size-3.5" />
            Add deal
          </span>
        </div>

        <div className="flex min-h-0 flex-1 gap-4 overflow-hidden px-8 pt-6">
          <Column id="qualified">
            <Slot>
              <Card deal={D.harbor} />
            </Slot>
            <Slot>
              <Card deal={D.kite} ringCls="crmp-stall" age={{ text: "11 days here", cls: "crmp-age" }} />
            </Slot>
          </Column>

          <Column id="demo">
            <div className="crmp-out grid">
              <div className="min-h-0 overflow-hidden">
                <Slot>
                  <Card deal={D.northwind} ringCls="crmp-pick">
                    <Reveal cls="crmp-note">
                      <Note text={D.northwind.note} />
                    </Reveal>
                  </Card>
                </Slot>
              </div>
            </div>
            <Slot>
              <Card deal={D.lumen} />
            </Slot>
          </Column>

          <Column id="proposal">
            <Slot>
              <Card deal={D.orbit} ringCls="crmp-stall" age={{ text: "14 days here", cls: "crmp-age" }} />
            </Slot>
            <div className="crmp-in grid opacity-0">
              <div className="min-h-0 overflow-hidden">
                <Slot>
                  <Card deal={D.northwind} ringCls="crmp-moved">
                    <Note text={D.northwind.note} />
                    <Reveal cls="crmp-task">
                      <div className={`mt-2 flex items-center gap-2 border border-border bg-muted/60 px-2 py-1.5 ${R.md}`}>
                        <ListChecks className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.8} />
                        <span className={`min-w-0 flex-1 truncate font-medium ${T[11]}`}>Send proposal</span>
                        <span className={`shrink-0 whitespace-nowrap border px-1.5 py-px font-medium ${R.md} ${T[10]} ${CRMP_TONE_PILL.sky}`}>Fri 14 Mar</span>
                      </div>
                    </Reveal>
                  </Card>
                </Slot>
              </div>
            </div>
            <Slot>
              <Card deal={D.peak} />
            </Slot>
          </Column>

          <Column id="won">
            <Slot>
              <Card deal={D.brightway} />
            </Slot>
          </Column>
        </div>
      </div>
    </HeroCanvas>
  );
}
