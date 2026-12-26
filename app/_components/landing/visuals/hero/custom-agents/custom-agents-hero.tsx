import { ArrowUp, Bot, Check, ChevronRight } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { CAG_FORMAT, CAG_INSTRUCTIONS, CAG_NAME, CAG_NOTES, CAG_REQUEST, CAG_ROLE, CAG_ROWS, CAG_TOOLS } from "./custom-agents.data";
import { CAG_CSS } from "./custom-agents.css";

/* ---------- Custom AI agents: configure an agent, then call it from chat (animated) ----------
   One 16s loop (see custom-agents.css.ts): name, role and instructions fill in, web search
   is switched on, the agent is created, then it is mentioned in chat and a sourced table comes back. */

const LABEL = `font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`;

export function CustomAgentsHero() {
  return (
    <HeroCanvas>
      <style>{CAG_CSS}</style>
      <HeroRail active={3} />
      <div className="cag-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>AI</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`text-muted-foreground ${T[13]}`}>Agents</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>{CAG_NAME}</span>
        </div>

        <div className="flex min-h-0 flex-1 gap-6 overflow-hidden px-8 py-6">
          {/* Agent setup */}
          <div className={`flex w-[calc(var(--spacing)*112)] shrink-0 flex-col border border-border bg-card p-5 ${R.xl}`}>
            <div className="flex items-center gap-3">
              <span className={`grid size-10 shrink-0 place-items-center bg-sky-400/15 text-sky-600 dark:text-sky-300 ${R.md}`}>
                <Bot className="size-5" strokeWidth={1.7} />
              </span>
              <div className="min-w-0">
                <div className={`cag-name font-semibold opacity-0 ${T[15]}`}>{CAG_NAME}</div>
                <div className={`cag-role truncate text-muted-foreground opacity-0 ${T[11]}`}>Personal agent</div>
              </div>
            </div>
            <p className={`cag-role mt-3 leading-snug text-muted-foreground opacity-0 ${T[12]}`}>{CAG_ROLE}</p>

            <div className={`mt-4 ${LABEL}`}>Instructions</div>
            <ul className="mt-2 space-y-1.5">
              {CAG_INSTRUCTIONS.map((t, i) => (
                <li key={t} className={`cag-ins${i + 1} flex gap-2 opacity-0 ${T[12]}`}>
                  <span className="mt-[calc(var(--spacing)*1.6)] size-1 shrink-0 rounded-full bg-muted-foreground" />
                  {t}
                </li>
              ))}
            </ul>
            <p className={`cag-fmt mt-2 text-muted-foreground opacity-0 ${T[11]}`}>Result: {CAG_FORMAT}</p>

            <div className={`mt-4 ${LABEL}`}>Tools</div>
            <div className="mt-2 space-y-2">
              {CAG_TOOLS.map((t) => (
                <div key={t.key} className={`flex items-center gap-3 border border-border bg-background/60 px-3 py-2 ${R.lg}`}>
                  <span className={`grid size-7 shrink-0 place-items-center bg-muted text-muted-foreground ${R.md}`}>
                    <t.icon className="size-3.5" strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className={`truncate font-medium ${T[12]}`}>{t.label}</div>
                  </div>
                  <span className={`${t.on ? "cag-track bg-muted" : "bg-muted"} flex h-[calc(var(--spacing)*5)] w-[calc(var(--spacing)*9)] shrink-0 items-center rounded-full p-[calc(var(--spacing)*0.5)]`}>
                    <span className={`${t.on ? "cag-knob" : ""} size-4 rounded-full bg-white shadow-sm`} />
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between pt-4">
              <span className={`cag-saved inline-flex items-center gap-1.5 text-emerald-600 opacity-0 dark:text-emerald-400 ${T[12]}`}>
                <Check className="size-3.5" strokeWidth={2.6} /> Agent saved
              </span>
              <span className={`cag-press bg-foreground px-4 py-2 font-medium text-background ${R.md} ${T[12]}`}>Create agent</span>
            </div>
          </div>

          {/* Chat */}
          <div className={`flex min-w-0 flex-1 flex-col border border-border bg-card ${R.xl}`}>
            <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
              <span className={`font-semibold ${T[13]}`}>Chat</span>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-5">
              <div className={`cag-reply min-h-0 flex-1 opacity-0`}>
                <div className="flex items-center gap-2">
                  <span className={`grid size-6 place-items-center bg-sky-400/15 text-sky-600 dark:text-sky-300 ${R.md}`}>
                    <Bot className="size-3.5" strokeWidth={1.8} />
                  </span>
                  <span className={`font-semibold ${T[12]}`}>{CAG_NAME}</span>
                  <span className={`text-muted-foreground ${T[11]}`}>Pricing comparison</span>
                </div>
                <div className={`mt-3 overflow-hidden border border-border bg-background/60 ${R.lg}`}>
                  <div className={`grid grid-cols-[1.2fr_1fr_0.8fr_1.8fr] gap-2 border-b border-border px-4 py-2 text-muted-foreground ${T[11]}`}>
                    <span>Company</span>
                    <span>Plan</span>
                    <span>Per seat</span>
                    <span>Source</span>
                  </div>
                  {CAG_ROWS.map((r, i) => (
                    <div key={r.name} className={`cag-row${i + 1} grid grid-cols-[1.2fr_1fr_0.8fr_1.8fr] gap-2 px-4 py-2.5 opacity-0 ${i > 0 ? "border-t border-border" : ""} ${T[12]}`}>
                      <span className="truncate font-semibold">{r.name}</span>
                      <span className="truncate">{r.plan}</span>
                      <span className="font-medium">{r.price}</span>
                      <span className="truncate text-sky-600 dark:text-sky-300">{r.src}</span>
                    </div>
                  ))}
                </div>
                <ul className="mt-3 space-y-1.5">
                  {CAG_NOTES.map((n, i) => (
                    <li key={n} className={`cag-note${i + 1} flex gap-2 opacity-0 ${T[12]}`}>
                      <span className="mt-[calc(var(--spacing)*1.6)] size-1 shrink-0 rounded-full bg-muted-foreground" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`flex shrink-0 items-center gap-3 border border-border bg-background px-4 py-3 ${R.xl}`}>
                <Face name="Satyajit" className="size-6" />
                <div className="relative grid min-w-0 flex-1">
                  <span className={`cag-ph text-muted-foreground [grid-area:1/1] ${T[13]}`}>Mention an agent&hellip;</span>
                  <span className={`cag-type flex items-center gap-1.5 whitespace-nowrap [grid-area:1/1] ${T[13]}`}>
                    <span className={`cag-chip bg-sky-400/15 px-1.5 text-sky-600 dark:text-sky-300 ${R.md}`}>@{CAG_NAME}</span>
                    {CAG_REQUEST}
                  </span>
                </div>
                <span className="cag-send grid size-7 shrink-0 place-items-center rounded-full bg-foreground text-background">
                  <ArrowUp className="size-3.5" strokeWidth={2.4} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
