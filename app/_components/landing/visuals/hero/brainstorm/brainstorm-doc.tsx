import React from "react";
import {
  Check,
  FileText,
  MoreVertical,
  PanelLeft,
} from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { TB_CSS } from "./brainstorm.css";
import { TB_PEOPLE, type TbPerson } from "./brainstorm.data";
import { TbFlag, TbBullet } from "./_parts";

/** A pointer cursor with the person's flag under it. */
function TbPointer({ who }: { who: TbPerson }) {
  return (
    <span className="pointer-events-none flex flex-col items-start">
      <svg viewBox="0 0 16 16" className="size-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" aria-hidden>
        <path d="M2 1.5 14 7.2 8.6 8.6 6.4 14z" fill={TB_PEOPLE[who].color} stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <TbFlag who={who} className="-mt-0.5 ml-3" />
    </span>
  );
}

/* ---------- Brainstorming: a shared doc edited by people and Keil AI (animated) ----------
   One 16s loop, all CSS:
   1.5-5s   Harshit types a new idea; his cursor rides the end of the text
   3-6s     Shashi's cursor comes in and selects "a free month"
   6-8s     Satyajit asks Keil AI for one more idea (panel on the right)
   8-9.5s   Keil AI thinks, then answers
   9.5-11s  the AI suggestion opens in the doc, outlined
   11-13s   Satyajit's cursor clicks Accept; the outline settles
   13-15.5s hold, then fade back */

export function BrainstormDoc() {
  return (
    <HeroCanvas>
      <style>{TB_CSS}</style>
      <HeroRail active={3} />
      <div className="tb-cycle relative flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
          <PanelLeft className="size-4 text-muted-foreground" strokeWidth={1.8} />
          <FileText className="ml-2 size-4 text-sky-500" strokeWidth={1.8} />
          <span className={`font-semibold ${T[14]}`}>Acme launch ideas</span>
          <span className={`ml-auto text-muted-foreground ${T[12]}`}>Edited just now</span>
          <span className="flex -space-x-1.5">
            {(Object.keys(TB_PEOPLE) as TbPerson[]).map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p} src={TB_PEOPLE[p].photo} alt="" className="size-7 rounded-full object-cover ring-2" style={{ "--tw-ring-color": TB_PEOPLE[p].color } as React.CSSProperties} />
            ))}
          </span>
          <span className={`border border-border px-3 py-1.5 font-medium ${R.md} ${T[13]}`}>Share</span>
          <MoreVertical className="size-4 text-muted-foreground" />
        </div>

        <div className="relative flex min-h-0 flex-1">
          {/* The document */}
          <div className={`w-[calc(var(--spacing)*168)] shrink-0 pl-24 pt-10 leading-[1.6] ${T[15]}`}>
            <h1 className="font-display font-bold tracking-[-0.02em] text-[length:calc(var(--spacing)*9)] leading-[1.15]">Acme launch ideas</h1>
            <h2 className={`mt-7 font-semibold ${T[16]}`}>Goal</h2>
            <p className="mt-1.5 text-foreground/90">Get the first 100 sign-ups in launch week.</p>
            <h2 className={`mt-6 font-semibold ${T[16]}`}>Ideas</h2>
            <ul className="mt-2 space-y-2 text-foreground/90">
              {/* Shashi selects the end of the longest line, so her flag sits in clear space to the right */}
              <TbBullet>
                Post a launch thread on LinkedIn and in{" "}
                <span className="relative">
                  <span className={`tb-sel ${R.md}`}>two founder groups</span>
                  <span className="tb-shashi absolute left-full top-[60%] z-10 ml-1">
                    <TbPointer who="Shashi" />
                  </span>
                </span>
                .
              </TbBullet>
              <TbBullet>Offer early users a free month on the yearly plan.</TbBullet>
              <TbBullet>
                {/* Harshit typing */}
                <span className="tb-type">Run a live demo on launch day</span>
                {/* Flag beside the caret, on its own line, so it never covers the line above */}
                <span className="tb-caret relative inline-block h-[1.2em] w-0.5 translate-y-[0.2em] align-baseline" style={{ background: TB_PEOPLE.Harshit.color }}>
                  <TbFlag who="Harshit" className="absolute left-full top-1/2 ml-2 -translate-y-1/2" />
                </span>
              </TbBullet>
            </ul>

            {/* Keil AI suggestion, opening in place */}
            <div className="tb-open mt-2">
              <div className="min-h-0 overflow-hidden">
                <div className={`tb-ring relative flex gap-3 border-2 px-3 py-2.5 ${R.lg}`}>
                  <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-foreground/70" />
                  <div className="min-w-0 flex-1">
                    <span className="text-foreground/90">Add a referral link so each sign-up can invite a teammate.</span>
                    <div className={`mt-1.5 flex items-center gap-2 text-muted-foreground ${T[12]}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/keilhq.svg" alt="" className="size-3 dark:hidden" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/keilhq-white.svg" alt="" className="hidden size-3 dark:block" />
                      <span>Suggested by Keil AI, from last quarter&rsquo;s launch notes</span>
                      <span className="relative ml-auto inline-flex items-center">
                        <span className="tb-actions flex gap-1.5">
                          <span className={`border border-border px-2.5 py-0.5 ${R.md}`}>Dismiss</span>
                          <span className={`tb-press relative bg-foreground px-2.5 py-0.5 font-semibold text-background ${R.md}`}>
                            Accept
                            <span className="tb-you absolute left-1/2 top-1/2 z-10">
                              <TbPointer who="Satyajit" />
                            </span>
                          </span>
                        </span>
                        <span className="tb-accepted absolute right-0 inline-flex items-center gap-1 whitespace-nowrap font-medium text-copper">
                          <Check className="size-3.5" strokeWidth={2.6} />
                          Accepted
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h2 className={`mt-6 font-semibold ${T[16]}`}>Next steps</h2>
            <p className="mt-1.5 text-muted-foreground">Pick two ideas on Friday and assign owners.</p>
          </div>

          {/* Keil AI chat, beside the doc */}
          <div className="relative flex-1 pr-8 pt-10">
            <div className={`ml-auto w-[calc(var(--spacing)*92)] border border-border bg-card p-5 shadow-[0_16px_40px_rgba(0,0,0,0.3)] ${R.xl}`}>
              <div className="tb-ask flex gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={TB_PEOPLE.Satyajit.photo} alt="" className="size-9 shrink-0 rounded-full object-cover" />
                <div>
                  <div className={`font-semibold ${T[14]}`}>Satyajit</div>
                  <p className={`mt-0.5 leading-[1.5] text-foreground/90 ${T[14]}`}>
                    Suggest one more idea to get sign-ups. Use our past launch notes.
                  </p>
                </div>
              </div>
              <div className="relative mt-5 min-h-[calc(var(--spacing)*24)]">
                <div className={`tb-think absolute inset-x-0 top-0 flex items-center gap-2 text-muted-foreground ${T[13]}`}>
                  <span className="flex gap-1">
                    <span className="tb-dot size-1.5 rounded-full bg-foreground" />
                    <span className="tb-dot size-1.5 rounded-full bg-foreground" />
                    <span className="tb-dot size-1.5 rounded-full bg-foreground" />
                  </span>
                  Reading 3 launch docs
                </div>
                <div className="tb-reply flex gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/keilhq-white.svg" alt="" className="size-4 dark:hidden" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/keilhq.svg" alt="" className="hidden size-4 dark:block" />
                  </span>
                  <div>
                    <div className={`font-semibold ${T[14]}`}>Keil AI</div>
                    <p className={`mt-0.5 leading-[1.5] text-foreground/90 ${T[14]}`}>
                      Your last launch notes say referrals worked well. I added a referral idea under Ideas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
