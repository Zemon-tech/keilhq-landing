import { Check, ChevronRight, FileText, Sparkles } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { AIR_ASK, AIR_DOC, AIR_DRAFT, AIR_GOAL, AIR_REPLY, AIR_TASKS } from "@/_components/landing/visuals/showcase/project-work/ai-research/data";
import { AIR_CSS } from "./ai-research.css";

/* ---------- AI conversation into work: chat, then a reviewed document and tasks (animated) ----------
   One 16s loop, all CSS (see ai-research.css.ts for the timeline): the goal is discussed,
   a document and tasks are requested, the proposal appears on the right, and approving it
   adds the work to the project. */

function User({ cls, children }: { cls: string; children: React.ReactNode }) {
  return (
    <div className={`${cls} ml-auto max-w-[88%] border border-border bg-muted px-4 py-2.5 opacity-0 ${R.lg} ${T[13]}`}>{children}</div>
  );
}

function Ai({ cls, children }: { cls: string; children: React.ReactNode }) {
  return (
    <div className={`${cls} max-w-[92%] opacity-0`}>
      <div className={`mb-1 flex items-center gap-1.5 font-medium text-muted-foreground ${T[11]}`}>
        <Sparkles className="size-3" strokeWidth={1.8} />
        KeilHQ AI
      </div>
      <div className={`${T[13]} leading-snug`}>{children}</div>
    </div>
  );
}

function Tick({ n }: { n: number }) {
  return <Check className={`air-tick${n} size-4 shrink-0 text-emerald-500 opacity-0`} strokeWidth={2.6} />;
}

export function AiResearchHero() {
  return (
    <HeroCanvas>
      <style>{AIR_CSS}</style>
      <HeroRail active={1} />
      <div className="air-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>AI chat</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Referral program launch</span>
        </div>

        <div className="flex min-h-0 flex-1 gap-6 overflow-hidden px-8 py-6">
          {/* Chat */}
          <div className="flex w-[calc(var(--spacing)*118)] shrink-0 flex-col gap-4">
            <User cls="air-u1">{AIR_GOAL}</User>
            <Ai cls="air-a1">{AIR_REPLY}</Ai>
            <User cls="air-u2">{AIR_ASK}</User>
            <Ai cls="air-a2">{AIR_DRAFT}</Ai>
          </div>

          {/* Proposed changes */}
          <div className={`air-panel flex min-w-0 flex-1 flex-col border border-border bg-card opacity-0 ${R.xl}`}>
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <span className={`font-semibold ${T[14]}`}>Proposed changes</span>
              <span className={`border border-violet-400/30 bg-violet-400/10 px-2 py-0.5 font-medium text-violet-600 dark:text-violet-300 ${R.md} ${T[11]}`}>4 items</span>
            </div>
            <div className="flex-1 space-y-2.5 p-4">
              <div className={`air-r1 flex items-center gap-3 border border-border bg-background/60 px-3.5 py-3 opacity-0 ${R.lg}`}>
                <span className={`grid size-9 shrink-0 place-items-center bg-sky-400/15 text-sky-600 dark:text-sky-300 ${R.md}`}>
                  <FileText className="size-4.5" strokeWidth={1.7} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className={`truncate font-semibold ${T[13]}`}>{AIR_DOC.title}</div>
                  <div className={`text-muted-foreground ${T[11]}`}>New document</div>
                </div>
                <Tick n={1} />
              </div>
              {AIR_TASKS.map((t, i) => (
                <div key={t.id} className={`air-r${i + 2} flex items-center gap-3 border border-border bg-background/60 px-3.5 py-3 opacity-0 ${R.lg}`}>
                  <Face name={t.owner} className="size-9" />
                  <div className="min-w-0 flex-1">
                    <div className={`truncate font-semibold ${T[13]}`}>{t.title}</div>
                    <div className={`text-muted-foreground ${T[11]}`}>
                      {t.owner} &middot; due {t.due}
                    </div>
                  </div>
                  <Tick n={i + 2} />
                </div>
              ))}
            </div>
            <div className="relative grid border-t border-border px-4 py-3.5">
              <span className={`air-btn flex items-center justify-center bg-foreground px-4 py-2 font-semibold text-background opacity-0 [grid-area:1/1] ${R.md} ${T[13]}`}>
                Approve and add to project
              </span>
              <span className={`air-added flex items-center justify-center gap-2 border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 font-semibold text-emerald-600 opacity-0 [grid-area:1/1] dark:text-emerald-300 ${R.md} ${T[13]}`}>
                <Check className="size-4" strokeWidth={2.6} />
                Added to project
              </span>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
