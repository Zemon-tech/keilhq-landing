import { ArrowUp, Check, ChevronRight, Loader2, Sparkles } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { AUR_BLOCKERS, AUR_NEXT, AUR_PROGRESS, AUR_PROMPT, AUR_SOURCES, AUR_TITLE } from "./ai-reports-data";
import { AUR_CSS } from "./ai-reports.css";

/* ---------- AI updates and reports: ask for an update, KeilHQ reads the workspace, a report is drafted (animated) ----------
   One 16s loop, all CSS (see ai-reports.css.ts): the ask is typed, tasks, notes and
   finance entries are checked, and a Motion document fills in with progress,
   blockers and next steps. */

function Section({ n, title, tone, items }: { n: number; title: string; tone: string; items: string[] }) {
  return (
    <div className={`aur-b${n} opacity-0`}>
      <div className="flex items-center gap-2">
        <span className={`rounded-full border px-2 py-0.5 font-medium ${T[10]} ${tone}`}>{title}</span>
      </div>
      <ul className="mt-2 space-y-1.5">
        {items.map((p) => (
          <li key={p} className={`flex gap-2.5 ${T[13]}`}>
            <span className="mt-[calc(var(--spacing)*1.9)] size-1 shrink-0 rounded-full bg-muted-foreground" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AiReportsHero() {
  return (
    <HeroCanvas>
      <style>{AUR_CSS}</style>
      <HeroRail active={3} />
      <div className="aur-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Motion</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Weekly update</span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-8 pt-6">
          <div className={`flex items-center gap-3 border border-border bg-card px-5 py-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.12)] ${R.xl}`}>
            <Sparkles className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
            <div className="relative grid min-w-0 flex-1">
              <span className={`aur-ph text-muted-foreground [grid-area:1/1] ${T[15]}`}>Ask what changed&hellip;</span>
              <span className={`aur-type whitespace-nowrap [grid-area:1/1] ${T[15]}`}>{AUR_PROMPT}</span>
            </div>
            <span className="aur-press grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-background">
              <ArrowUp className="size-4" strokeWidth={2.4} />
            </span>
          </div>

          <div className="mt-5 flex gap-6">
            <div className="w-[calc(var(--spacing)*80)] shrink-0">
              <div className={`mb-3 font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>Reading the workspace</div>
              <div className="space-y-2">
                {AUR_SOURCES.map((s, i) => (
                  <div key={s.key} className={`aur-s${i + 1} flex items-center gap-3 border border-border bg-card px-3.5 py-2.5 opacity-0 ${R.lg}`}>
                    <span className={`grid size-8 shrink-0 place-items-center bg-muted text-muted-foreground ${R.md}`}>
                      <s.icon className="size-4" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className={`truncate font-semibold ${T[12]}`}>{s.label}</div>
                      <div className={`truncate text-muted-foreground ${T[11]}`}>{s.sub}</div>
                    </div>
                    <span className="relative grid size-5 shrink-0 place-items-center">
                      <Loader2 className={`aur-spin${i + 1} absolute size-4 animate-spin text-muted-foreground opacity-0`} />
                      <Check className={`aur-tick${i + 1} size-4 text-emerald-500 opacity-0`} strokeWidth={2.6} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`aur-doc min-w-0 flex-1 border border-border bg-card opacity-0 ${R.xl}`}>
              <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
                <div className="min-w-0 flex-1">
                  <div className={`font-semibold ${T[14]}`}>{AUR_TITLE}</div>
                  <div className={`text-muted-foreground ${T[11]}`}>12 to 18 May &middot; Draft</div>
                </div>
                <span className={`border border-border px-2 py-0.5 text-muted-foreground ${R.md} ${T[11]}`}>Motion doc</span>
              </div>
              <div className="space-y-4 p-5">
                <Section n={1} title="Progress" tone="border-emerald-400/30 bg-emerald-400/15 text-emerald-600 dark:text-emerald-300" items={AUR_PROGRESS} />
                <Section n={2} title="Blockers" tone="border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300" items={AUR_BLOCKERS} />
                <Section n={3} title="Next steps" tone="border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300" items={AUR_NEXT} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
