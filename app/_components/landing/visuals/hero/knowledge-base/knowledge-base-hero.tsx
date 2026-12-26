import { ArrowUp, Check, ChevronRight, Loader2, Sparkles } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { KBS_ANSWER, KBS_FOLLOW, KBS_NEXT, KBS_QUESTION, KBS_SOURCES } from "@/_components/landing/visuals/showcase/files-mail-clients/knowledge-base/data";
import { KBS_CSS } from "./knowledge-base.css";

/* ---------- Workspace answers: ask a question, get an answer with sources (animated) ----------
   One 16s loop, all CSS (see knowledge-base.css.ts for the timeline): the question is typed,
   three workspace records are checked, the answer fills in with source links, then a follow-up. */

export function KnowledgeBaseHero() {
  return (
    <HeroCanvas>
      <style>{KBS_CSS}</style>
      <HeroRail active={3} />
      <div className="kb-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Workspace</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Ask AI</span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-8 pt-6">
          <div className={`flex items-center gap-3 border border-border bg-card px-5 py-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.12)] ${R.xl}`}>
            <Sparkles className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
            <div className="relative grid min-w-0 flex-1">
              <span className={`kb-ph text-muted-foreground [grid-area:1/1] ${T[15]}`}>Ask about your work&hellip;</span>
              <span className={`kb-type whitespace-nowrap [grid-area:1/1] ${T[15]}`}>{KBS_QUESTION}</span>
            </div>
            <span className="kb-press grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-background">
              <ArrowUp className="size-4" strokeWidth={2.4} />
            </span>
          </div>

          <div className="mt-5 flex gap-6">
            <div className="w-[calc(var(--spacing)*80)] shrink-0">
              <div className={`mb-3 font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>Looking through</div>
              <div className="space-y-2">
                {KBS_SOURCES.map((s, i) => (
                  <div key={s.key} className={`kb-s${i + 1} flex items-center gap-3 border border-border bg-card px-3.5 py-2.5 opacity-0 ${R.lg}`}>
                    <span className={`grid size-8 shrink-0 place-items-center border ${s.tone} ${R.md}`}>
                      <s.icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className={`truncate font-semibold ${T[12]}`}>{s.label}</div>
                      <div className={`truncate text-muted-foreground ${T[11]}`}>{s.sub}</div>
                    </div>
                    <span className="relative grid size-5 shrink-0 place-items-center">
                      <Loader2 className={`kb-spin${i + 1} absolute size-4 animate-spin text-muted-foreground opacity-0`} />
                      <Check className={`kb-tick${i + 1} size-4 text-emerald-500 opacity-0`} strokeWidth={2.6} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`kb-card min-w-0 flex-1 border border-border bg-card p-5 opacity-0 ${R.xl}`}>
              <div className={`font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>Answer</div>
              <p className={`kb-a1 mt-2 font-medium leading-snug opacity-0 ${T[14]}`}>{KBS_ANSWER[0]}</p>
              <p className={`kb-a2 mt-2 leading-snug text-muted-foreground opacity-0 ${T[13]}`}>{KBS_ANSWER[1]}</p>
              <div className="kb-src mt-3 flex flex-wrap gap-2 opacity-0">
                {KBS_SOURCES.map((s) => (
                  <span key={s.key} className={`inline-flex items-center gap-1.5 border px-2.5 py-1 ${s.tone} ${R.md} ${T[11]}`}>
                    <s.icon className="size-3" strokeWidth={1.8} />
                    {s.label}
                  </span>
                ))}
              </div>
              <div className={`kb-fup mt-4 flex items-center gap-2 border border-border bg-background/60 px-3.5 py-2 opacity-0 ${R.lg}`}>
                <div className="relative grid min-w-0 flex-1">
                  <span className={`kb-ftype whitespace-nowrap [grid-area:1/1] ${T[13]}`}>{KBS_FOLLOW}</span>
                </div>
              </div>
              <p className={`kb-next mt-3 leading-snug opacity-0 ${T[13]}`}>{KBS_NEXT}</p>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}