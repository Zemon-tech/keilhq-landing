import {
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { DS_CSS } from "./daily-schedule.css";
import { DsDay } from "./_parts";

/* ---------- Daily scheduling: a day that replans itself (animated) ----------
   One 14s loop, all CSS:
   0-2s    the planned day
   2-4s    you tell Keil AI the client call ran over and a proposal is due by 3
   4-6.5s  Keil AI replans
   6.5-9s  the call grows, the blog draft moves to 4 pm, the roadmap moves to
           tomorrow, the proposal review drops into the free slot
   9-13s   the new plan holds
   13-14s  fade out and back to the start
   Runs for everyone, including reduced motion (by request). Hour height comes from --h so the
   hero and the listing card share the same keyframes. */

export function DailyReplan() {
  const answer = [
    "Client call now ends at 12:30",
    "Proposal review from 1:00 to 2:30",
    "Blog draft moved to 4:00",
    "Roadmap update moved to tomorrow",
  ];
  return (
    <HeroCanvas>
      <style>{DS_CSS}</style>
      <HeroRail />
      <div className="ds-motion ds-cycle flex min-w-0 flex-1">
        {/* Calendar */}
        <div className="flex min-w-0 flex-1 flex-col border-r border-border">
          <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
            <span className={`text-muted-foreground ${T[14]}`}>Tasks</span>
            <ChevronRight className="size-3.5 text-muted-foreground" />
            <span className={`font-semibold ${T[14]}`}>Calendar</span>
            <div className={`ml-6 flex items-center gap-0.5 border border-border bg-card p-0.5 ${R.lg}`}>
              {["Day", "Week", "Month"].map((v) => (
                <span
                  key={v}
                  className={`px-3 py-1 ${R.md} ${T[13]} ${v === "Day" ? "border border-border bg-muted font-medium text-foreground" : "border border-transparent text-muted-foreground"}`}
                >
                  {v}
                </span>
              ))}
            </div>
            <span className="ml-auto flex items-center gap-2 text-muted-foreground">
              <ChevronLeft className="size-4" />
              <span className={`font-medium text-foreground ${T[14]}`}>Tue 9 June</span>
              <ChevronRight className="size-4" />
            </span>
          </div>
          <div className={`flex h-12 shrink-0 items-center gap-4 px-6 text-muted-foreground ${T[12]}`}>
            <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-sky-300/70" />Meeting</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-violet-300/70" />Task</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-amber-300/80" />Urgent</span>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col pt-3">
            <div className="flex h-[calc(var(--spacing)*132)]">
              <DsDay hour={16.5} text={T[13]} sub={T[12]} />
            </div>
            {/* Tomorrow strip */}
            <div className={`mt-auto flex h-14 shrink-0 items-center gap-3 border-t border-border px-6 ${T[12]}`}>
              <span className="w-12 text-muted-foreground">Wed 10</span>
              <span className={`ds-tomorrow inline-flex items-center gap-2 border border-violet-300/20 bg-violet-300/[0.06] px-2.5 py-1 font-medium ${R.md} ${T[12]}`}>
                <span className="size-1.5 rounded-full bg-violet-300/70" />
                Update the roadmap
              </span>
            </div>
          </div>
        </div>

        {/* Keil AI panel */}
        <div className="flex w-[calc(var(--spacing)*108)] shrink-0 flex-col bg-card">
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-border px-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq.svg" alt="" className="size-4 dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq-white.svg" alt="" className="hidden size-4 dark:block" />
            <span className={`font-semibold ${T[14]}`}>Keil AI</span>
            <span className={`ml-auto text-muted-foreground ${T[12]}`}>Today</span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-4 px-5 pt-5">
            <p className={`leading-[1.55] text-muted-foreground ${T[13]}`}>
              Here&rsquo;s your plan for today. 3 tasks fit around 3 meetings.
            </p>
            <div className={`ds-user ml-auto max-w-[88%] bg-muted px-4 py-3 leading-[1.5] ${R.xl} ${T[13]}`}>
              My client call ran 30 minutes over, and I need to review the Acme proposal before 3.
            </div>
            <div className="relative">
              <div className={`ds-think absolute inset-x-0 top-0 flex items-center gap-2 text-muted-foreground ${T[13]}`}>
                <span className="flex gap-1">
                  <span className="ds-dot size-1.5 rounded-full bg-foreground" />
                  <span className="ds-dot size-1.5 rounded-full bg-foreground" />
                  <span className="ds-dot size-1.5 rounded-full bg-foreground" />
                </span>
                Replanning the rest of your day
              </div>
              <div className={`ds-answer border border-border bg-background/60 p-4 ${R.lg}`}>
                <div className={`font-semibold ${T[13]}`}>Your day is updated</div>
                <ul className={`mt-2.5 space-y-2 ${T[13]}`}>
                  {answer.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-muted-foreground">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-copper" strokeWidth={2.4} />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className={`m-5 flex items-center gap-3 border border-border bg-background px-4 py-3 ${R.xl}`}>
            <span className={`flex-1 text-muted-foreground ${T[13]}`}>Ask anything&hellip;</span>
            <span className="grid size-7 place-items-center rounded-full bg-foreground text-background">
              <ArrowUp className="size-3.5" strokeWidth={2.4} />
            </span>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
