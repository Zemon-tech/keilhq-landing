import { ArrowUp, Check, ChevronRight, Loader2, Sparkles } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { CP_LAST, CP_LEAD, CP_OPEN, CP_POINTS, CP_PROMPT, CP_SOURCES, CP_WHO } from "@/_components/landing/visuals/showcase/sales/call-prep/data";
import { CP_CSS } from "./call-prep.css";

/* ---------- Sales call prep: ask for a brief, KeilHQ gathers context and prepares you (animated) ----------
   One 16s loop, all CSS (see call-prep.css.ts for the timeline): the ask is typed,
   the web and the workspace (call transcript, notes, documents, tasks) are checked,
   and a brief fills in with who they are, last time, open items and talking points. */

function Block({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className={`cp-b${n} border border-border bg-background/60 px-5 py-4 opacity-0 ${R.lg}`}>
      <div className={`font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>{title}</div>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Bullets({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return (
    <ul className="space-y-1.5">
      {items.map((p, i) => (
        <li key={p} className={`flex gap-2.5 ${T[13]}`}>
          {numbered ? (
            <span className={`mt-px grid size-4.5 shrink-0 place-items-center rounded-full bg-muted font-semibold text-muted-foreground ${T[10]}`}>{i + 1}</span>
          ) : (
            <span className="mt-[calc(var(--spacing)*1.9)] size-1 shrink-0 rounded-full bg-muted-foreground" />
          )}
          {p}
        </li>
      ))}
    </ul>
  );
}

export function CallPrepHero() {
  return (
    <HeroCanvas>
      <style>{CP_CSS}</style>
      <HeroRail active={4} />
      <div className="cp-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>CRM</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`text-muted-foreground ${T[13]}`}>{CP_LEAD.company}</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Call prep</span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-8 pt-6">
          {/* The ask */}
          <div className={`flex items-center gap-3 border border-border bg-card px-5 py-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.12)] ${R.xl}`}>
            <Sparkles className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
            <div className="relative grid min-w-0 flex-1">
              <span className={`cp-ph text-muted-foreground [grid-area:1/1] ${T[15]}`}>Ask for a call brief&hellip;</span>
              <span className={`cp-type whitespace-nowrap [grid-area:1/1] ${T[15]}`}>{CP_PROMPT}</span>
            </div>
            <span className="cp-press grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-background">
              <ArrowUp className="size-4" strokeWidth={2.4} />
            </span>
          </div>

          <div className="mt-5 flex gap-6">
            {/* Context being gathered */}
            <div className="w-[calc(var(--spacing)*80)] shrink-0">
              <div className={`mb-3 font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>Gathering context</div>
              <div className="space-y-2">
                {CP_SOURCES.map((s, i) => (
                  <div key={s.key} className={`cp-s${i + 1} flex items-center gap-3 border border-border bg-card px-3.5 py-2.5 opacity-0 ${R.lg}`}>
                    <span className={`grid size-8 shrink-0 place-items-center bg-muted text-muted-foreground ${R.md}`}>
                      <s.icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className={`truncate font-semibold ${T[12]}`}>{s.label}</div>
                      <div className={`truncate text-muted-foreground ${T[11]}`}>{s.sub}</div>
                    </div>
                    <span className="relative grid size-5 shrink-0 place-items-center">
                      <Loader2 className={`cp-spin${i + 1} absolute size-4 animate-spin text-muted-foreground opacity-0`} />
                      <Check className={`cp-tick${i + 1} size-4 text-emerald-500 opacity-0`} strokeWidth={2.6} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* The brief */}
            <div className={`cp-brief min-w-0 flex-1 border border-border bg-card opacity-0 ${R.xl}`}>
              <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
                <span className={`grid size-9 place-items-center rounded-full border border-border bg-muted font-semibold text-muted-foreground ${T[12]}`}>AR</span>
                <div className="min-w-0 flex-1">
                  <div className={`font-semibold ${T[14]}`}>
                    {CP_LEAD.person} <span className="font-normal text-muted-foreground">&middot; {CP_LEAD.company}</span>
                  </div>
                  <div className={`text-muted-foreground ${T[11]}`}>{CP_LEAD.when}</div>
                </div>
                <span className={`border border-border px-2 py-0.5 text-muted-foreground ${R.md} ${T[11]}`}>Call brief</span>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4">
                <Block n={1} title="Who they are">
                  <p className={`leading-snug ${T[13]}`}>{CP_WHO}</p>
                </Block>
                <Block n={2} title="Last time, 12 Mar">
                  <Bullets items={CP_LAST} />
                </Block>
                <Block n={3} title="Still open">
                  <Bullets items={CP_OPEN} />
                </Block>
                <Block n={4} title="Talking points">
                  <Bullets items={CP_POINTS} numbered />
                </Block>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
