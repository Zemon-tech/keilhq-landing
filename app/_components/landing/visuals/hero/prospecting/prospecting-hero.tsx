import { ArrowUp, ChevronRight, Globe, Loader2, Mail, Plus, Sparkles } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { PR_LEADS, PR_PROMPT, PR_TONE, initials } from "@/_components/landing/visuals/showcase/sales/prospecting/data";
import { PR_CSS } from "./prospecting.css";

/* ---------- AI prospecting: type who you want to reach, get a list of leads (animated) ----------
   One 16s loop, all CSS (see prospecting.css.ts for the timeline): the ICP is typed,
   KeilHQ AI searches the web, six prospects appear with the reason they match, and
   one work email is looked up on request. */

const COLS = "grid grid-cols-[calc(var(--spacing)*62)_1fr_calc(var(--spacing)*50)_calc(var(--spacing)*52)] items-center gap-x-4";

export function ProspectingHero() {
  return (
    <HeroCanvas>
      <style>{PR_CSS}</style>
      <HeroRail active={4} />
      <div className="pr-cycle relative flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>CRM</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Find prospects</span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-8 pt-6">
          {/* The prompt */}
          <div className={`border border-border bg-card px-5 py-4 shadow-[0_12px_30px_rgba(0,0,0,0.12)] ${R.xl}`}>
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
              <div className="relative grid min-w-0 flex-1">
                <span className={`pr-ph text-muted-foreground [grid-area:1/1] ${T[15]}`}>Describe who you want to reach&hellip;</span>
                <span className={`pr-type whitespace-nowrap [grid-area:1/1] ${T[15]}`}>{PR_PROMPT}</span>
              </div>
              <span className="pr-press grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-background">
                <ArrowUp className="size-4" strokeWidth={2.4} />
              </span>
            </div>
          </div>

          {/* Status */}
          <div className="relative mt-4 flex h-9 items-center px-1">
            <span className={`pr-s1 absolute inset-y-0 left-1 flex items-center gap-2 opacity-0 text-muted-foreground ${T[13]}`}>
              <Loader2 className="size-4 animate-spin" strokeWidth={2} />
              Searching the web for companies that match&hellip;
            </span>
            <span className="pr-s2 absolute inset-y-0 left-1 right-1 flex items-center opacity-0">
              <span className={`font-semibold ${T[14]}`}>6 prospects match</span>
              <span className={`ml-3 text-muted-foreground ${T[12]}`}>Each one has a reason and a source</span>
              <span className={`ml-auto inline-flex items-center gap-1.5 bg-foreground px-3 py-1.5 font-semibold text-background ${R.md} ${T[12]}`}>
                <Plus className="size-3.5" strokeWidth={2.4} />
                Add to CRM
              </span>
            </span>
          </div>

          {/* The list */}
          <div className="mt-1">
            <div className={`pr-th ${COLS} border-b border-border px-4 pb-2 font-medium uppercase tracking-[0.08em] text-muted-foreground opacity-0 ${T[10]}`}>
              <span>Company</span>
              <span>Why it matches</span>
              <span>Contact</span>
              <span>Work email</span>
            </div>
            {PR_LEADS.map((l, i) => (
              <div key={l.name} className={`pr-r${i + 1} opacity-0`}>
                <div className={`${i === 0 ? `pr-ring ${R.lg}` : ""} ${COLS} border-b border-border px-4 py-3 ${i === 0 ? "border-b-transparent" : ""}`}>
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={`grid size-9 shrink-0 place-items-center font-semibold ${R.md} ${T[12]} ${PR_TONE[l.tone]}`}>{initials(l.name)}</span>
                    <div className="min-w-0">
                      <div className={`truncate font-semibold ${T[13]}`}>{l.name}</div>
                      <div className={`truncate text-muted-foreground ${T[11]}`}>
                        {l.city} &middot; {l.size}
                      </div>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className={`truncate ${T[13]}`}>{l.why}</div>
                    <div className={`mt-0.5 flex items-center gap-1 truncate text-muted-foreground ${T[11]}`}>
                      <Globe className="size-3 shrink-0" strokeWidth={1.8} />
                      {l.domain}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className={`truncate font-medium ${T[13]}`}>{l.person}</div>
                    <div className={`truncate text-muted-foreground ${T[11]}`}>{l.role}</div>
                  </div>
                  {i === 0 ? (
                    <span className="relative grid">
                      <span className="pr-g1 [grid-area:1/1]">
                        <span className={`pr-gp inline-flex items-center gap-1.5 border border-border px-2.5 py-1 text-muted-foreground ${R.md} ${T[11]}`}>
                          <Mail className="size-3" strokeWidth={1.8} />
                          Get email
                        </span>
                      </span>
                      <span className={`pr-g2 truncate font-medium opacity-0 [grid-area:1/1] ${T[12]}`}>{l.email}</span>
                    </span>
                  ) : (
                    <span>
                      <span className={`inline-flex items-center gap-1.5 border border-border px-2.5 py-1 text-muted-foreground ${R.md} ${T[11]}`}>
                        <Mail className="size-3" strokeWidth={1.8} />
                        Get email
                      </span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
