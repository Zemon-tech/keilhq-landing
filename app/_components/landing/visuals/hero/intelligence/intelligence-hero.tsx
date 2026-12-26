import { ArrowUp, ChevronRight, Sparkles, Users } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import {
  INT_DETAILS,
  INT_FORMAT,
  INT_PROMPT,
  INT_RESULT,
  INT_SKILL,
  INT_WHEN,
} from "@/_components/landing/visuals/showcase/project-work/intelligence/data";
import { INT_CSS } from "./intelligence.css";

/* ---------- Shared AI skills: a saved skill page, then used in chat (animated) ----------
   One 16s loop, all CSS (see intelligence.css.ts for the timeline): the skill page fills in
   on the left, a request starting with the skill mention is typed on the right,
   and the answer follows the format written in the skill. */

function Label({ children }: { children: React.ReactNode }) {
  return <div className={`font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>{children}</div>;
}

function Dots({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1.5">
      {items.map((p) => (
        <li key={p} className={`flex gap-2.5 ${T[13]}`}>
          <span className="mt-[calc(var(--spacing)*1.9)] size-1 shrink-0 rounded-full bg-muted-foreground" />
          {p}
        </li>
      ))}
    </ul>
  );
}

export function IntelligenceHero() {
  return (
    <HeroCanvas>
      <style>{INT_CSS}</style>
      <HeroRail active={3} />
      <div className="int-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Motion</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`text-muted-foreground ${T[13]}`}>Skills</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>{INT_SKILL}</span>
          <span className="ml-auto flex items-center gap-2">
            <Users className="size-3.5 text-muted-foreground" />
            <span className={`text-muted-foreground ${T[12]}`}>Shared with team</span>
            <span className="flex -space-x-1.5">
              <Face name="Shashi" className="size-5 ring-2 ring-background" />
              <Face name="Harshit" className="size-5 ring-2 ring-background" />
              <Face name="Saanvi" className="size-5 ring-2 ring-background" />
            </span>
          </span>
        </div>

        <div className="flex min-h-0 flex-1 gap-6 overflow-hidden px-8 pt-6">
          {/* The skill page */}
          <div className="w-[calc(var(--spacing)*124)] shrink-0">
            <div className={`font-semibold ${T[16]}`}>{INT_SKILL}</div>
            <div className={`mt-0.5 text-muted-foreground ${T[12]}`}>Skill page</div>
            <div className="mt-4 space-y-3">
              <div className={`int-k1 border border-border bg-card px-5 py-3.5 opacity-0 ${R.lg}`}>
                <Label>When to use</Label>
                <p className={`mt-2 leading-snug ${T[13]}`}>{INT_WHEN}</p>
              </div>
              <div className={`int-k2 border border-border bg-card px-5 py-3.5 opacity-0 ${R.lg}`}>
                <Label>Details it needs</Label>
                <Dots items={INT_DETAILS} />
              </div>
              <div className={`int-k3 border border-border bg-card px-5 py-3.5 opacity-0 ${R.lg}`}>
                <Label>How the result is organized</Label>
                <Dots items={INT_FORMAT} />
              </div>
            </div>
          </div>

          {/* Chat */}
          <div className="flex min-w-0 flex-1 flex-col">
            <div className={`flex items-center gap-3 border border-border bg-card px-5 py-3.5 shadow-[0_12px_30px_rgba(0,0,0,0.12)] ${R.xl}`}>
              <Sparkles className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
              <div className="relative grid min-w-0 flex-1">
                <span className={`int-ph text-muted-foreground [grid-area:1/1] ${T[13]}`}>Ask KeilHQ AI, type @ for a skill&hellip;</span>
                <span className={`int-type whitespace-nowrap [grid-area:1/1] ${T[13]}`}>{INT_PROMPT}</span>
              </div>
              <span className="int-press grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-background">
                <ArrowUp className="size-4" strokeWidth={2.4} />
              </span>
            </div>

            <div className={`int-reply mt-4 min-h-0 border border-border bg-card opacity-0 ${R.xl}`}>
              <div className="flex items-center gap-2.5 border-b border-border px-5 py-3">
                <Sparkles className="size-4 text-muted-foreground" strokeWidth={1.8} />
                <span className={`font-semibold ${T[13]}`}>Proposal draft</span>
                <span className={`int-used ml-auto border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-sky-600 opacity-0 dark:text-sky-300 ${R.md} ${T[11]}`}>
                  Used skill: {INT_SKILL}
                </span>
              </div>
              <div className="space-y-2.5 p-4">
                {INT_RESULT.map((r, i) => (
                  <div key={r.title} className={`int-r${i + 1} border border-border bg-background/60 px-4 py-3 opacity-0 ${R.lg}`}>
                    <div className={`font-semibold ${T[12]}`}>{r.title}</div>
                    <p className={`mt-1 leading-snug text-muted-foreground ${T[12]}`}>{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
