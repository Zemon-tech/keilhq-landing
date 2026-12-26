import { ArrowUp, CalendarDays, CheckSquare, ChevronRight, FileText, Sparkles } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { ETA_DOC, ETA_EVENT, ETA_MAIL, ETA_PROMPT, ETA_TASK } from "@/_components/landing/visuals/showcase/files-mail-clients/email-to-action/data";
import { ETA_CSS } from "./email-action.css";

/* ---------- Email to action: ask AI to turn an email into a task, an event and a note (animated) ----------
   One 16s loop, all CSS (see email-action.css.ts for the timeline): the ask is typed,
   the request, the meeting time and the decision are marked in the email, and a task,
   a calendar event and a document appear next to it. */

const TONE = {
  sky: { mark: "border-sky-400/30 bg-sky-400/15", tile: "bg-sky-400/15 text-sky-600 dark:text-sky-300", pill: "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300" },
  amber: { mark: "border-amber-400/30 bg-amber-400/15", tile: "bg-amber-400/15 text-amber-600 dark:text-amber-300", pill: "border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300" },
  violet: { mark: "border-violet-400/30 bg-violet-400/15", tile: "bg-violet-400/15 text-violet-600 dark:text-violet-300", pill: "border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300" },
} as const;

function Para({ n, tone, children }: { n: number; tone: keyof typeof TONE; children: React.ReactNode }) {
  return (
    <div className="relative px-3 py-2.5">
      <span className={`eta-m${n} absolute inset-0 border opacity-0 ${R.md} ${TONE[tone].mark}`} />
      <p className={`relative leading-snug ${T[14]}`}>{children}</p>
    </div>
  );
}

function Out({ n, tone, icon: Icon, kind, title, children }: { n: number; tone: keyof typeof TONE; icon: typeof FileText; kind: string; title: string; children: React.ReactNode }) {
  return (
    <div className={`eta-o${n} flex gap-3.5 border border-border bg-card px-4 py-3.5 opacity-0 ${R.xl}`}>
      <span className={`grid size-10 shrink-0 place-items-center ${R.lg} ${TONE[tone].tile}`}>
        <Icon className="size-5" strokeWidth={1.7} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2.5">
          <span className={`min-w-0 flex-1 truncate font-semibold ${T[14]}`}>{title}</span>
          <span className={`shrink-0 rounded-full border px-2.5 py-0.5 font-medium ${T[11]} ${TONE[tone].pill}`}>{kind}</span>
        </div>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}

export function EmailActionHero() {
  return (
    <HeroCanvas>
      <style>{ETA_CSS}</style>
      <HeroRail active={1} />
      <div className="eta-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Inbox</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`truncate font-semibold ${T[13]}`}>{ETA_MAIL.subject}</span>
        </div>

        <div className="flex min-h-0 flex-1 gap-6 overflow-hidden px-8 pt-6">
          {/* The email */}
          <div className="w-[calc(var(--spacing)*128)] shrink-0">
            <div className={`border border-border bg-card ${R.xl}`}>
              <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
                <span className={`grid size-9 place-items-center rounded-full border border-border bg-muted font-semibold text-muted-foreground ${T[12]}`}>{ETA_MAIL.initials}</span>
                <div className="min-w-0 flex-1">
                  <div className={`font-semibold ${T[14]}`}>
                    {ETA_MAIL.from} <span className="font-normal text-muted-foreground">&middot; {ETA_MAIL.org}</span>
                  </div>
                  <div className={`text-muted-foreground ${T[11]}`}>{ETA_MAIL.time}</div>
                </div>
              </div>
              <div className="space-y-1.5 p-3">
                <p className={`px-3 py-1 ${T[14]}`}>Hi team,</p>
                <Para n={1} tone="sky">{ETA_MAIL.request}</Para>
                <Para n={2} tone="amber">{ETA_MAIL.meeting}</Para>
                <Para n={3} tone="violet">{ETA_MAIL.decision}</Para>
                <p className={`px-3 py-1 text-muted-foreground ${T[14]}`}>Thanks, Priya</p>
              </div>
            </div>
          </div>

          {/* Ask and results */}
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className={`flex items-center gap-3 border border-border bg-card px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.12)] ${R.xl}`}>
              <Sparkles className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
              <div className="relative grid min-w-0 flex-1">
                <span className={`eta-ph text-muted-foreground [grid-area:1/1] ${T[13]}`}>Ask KeilHQ AI&hellip;</span>
                <span className={`eta-type whitespace-nowrap [grid-area:1/1] ${T[13]}`}>{ETA_PROMPT}</span>
              </div>
              <span className="eta-press grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-background">
                <ArrowUp className="size-4" strokeWidth={2.4} />
              </span>
            </div>

            <Out n={1} tone="sky" icon={CheckSquare} kind="Task" title={ETA_TASK.title}>
              <div className={`flex items-center gap-2 text-muted-foreground ${T[12]}`}>
                <Face name={ETA_TASK.owner} className="size-5" />
                <span>{ETA_TASK.owner}</span>
                <span>&middot;</span>
                <span>Due {ETA_TASK.due}</span>
                <span>&middot;</span>
                <span className="truncate">{ETA_TASK.project}</span>
              </div>
            </Out>
            <Out n={2} tone="amber" icon={CalendarDays} kind="Event" title={ETA_EVENT.title}>
              <div className={`flex items-center gap-2 text-muted-foreground ${T[12]}`}>
                <span>{ETA_EVENT.day}</span>
                <span>&middot;</span>
                <span>{ETA_EVENT.time}</span>
              </div>
              <div className={`mt-1 text-muted-foreground ${T[12]}`}>With {ETA_EVENT.who.join(", ")}</div>
            </Out>
            <Out n={3} tone="violet" icon={FileText} kind="Document" title={ETA_DOC.title}>
              <ul className="space-y-1">
                {ETA_DOC.lines.slice(0, 2).map((l) => (
                  <li key={l} className={`flex gap-2 ${T[12]}`}>
                    <span className="mt-[calc(var(--spacing)*1.6)] size-1 shrink-0 rounded-full bg-muted-foreground" />
                    <span className="truncate">{l}</span>
                  </li>
                ))}
              </ul>
            </Out>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
