import React from "react";
import { ArrowUp, Check, ChevronRight, Mail, Send } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { EW_CSS } from "./email-writing.css";
import { EW_DRAFT, EW_INCOMING, EW_PROMPT, EW_SOURCES, EW_STEPS, type EwPart } from "./email-writing.data";

/* ---------- AI email writing: Keil AI drafts a reply in your tone, using your workspace (animated) ----------
   One 16s loop, all CSS (see email-writing.css.ts for the timeline):
   you ask for a reply, Keil AI reads your emails, the project, a doc and your
   tone, then the draft writes in with its facts marked and sourced. */

function Parts({ parts }: { parts: EwPart[] }) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <React.Fragment key={i}>{p}</React.Fragment>
        ) : (
          <span key={i} className={`ew-fact ${R.md} px-0.5`}>
            {p.text}
            <sup className="ew-sup ml-0.5 font-semibold text-sky-600 opacity-0 dark:text-sky-300">{p.fact}</sup>
          </span>
        )
      )}
    </>
  );
}

export function EmailWritingHero() {
  return (
    <HeroCanvas>
      <style>{EW_CSS}</style>
      <HeroRail active={1} />
      <div className="ew-cycle flex min-w-0 flex-1">
        {/* The thread, and the reply being written */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-border px-8">
            <Mail className="size-4 text-rose-500" strokeWidth={1.8} />
            <span className={`text-muted-foreground ${T[14]}`}>Inbox</span>
            <ChevronRight className="size-3.5 text-muted-foreground" />
            <span className={`font-semibold ${T[14]}`}>{EW_INCOMING.subject}</span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4 px-10 pt-6">
            {/* Maya's email */}
            <div className={`border border-border bg-card px-5 py-4 ${R.xl}`}>
              <div className="flex items-center gap-3">
                <span className={`grid size-9 place-items-center rounded-full bg-muted font-semibold ${T[13]}`}>M</span>
                <div className="min-w-0 flex-1">
                  <div className={`font-semibold ${T[14]}`}>{EW_INCOMING.from}</div>
                  <div className={`text-muted-foreground ${T[12]}`}>{EW_INCOMING.subject}</div>
                </div>
                <span className={`text-muted-foreground ${T[12]}`}>{EW_INCOMING.date}</span>
              </div>
              <p className={`mt-3 leading-[1.55] text-foreground/90 ${T[14]}`}>{EW_INCOMING.body}</p>
            </div>

            {/* The reply composer */}
            <div className={`ew-composer border border-border bg-card opacity-0 shadow-[0_16px_40px_rgba(0,0,0,0.25)] ${R.xl}`}>
              <div className="flex items-center gap-3 border-b border-border px-5 py-3">
                <span className={`text-muted-foreground ${T[13]}`}>Reply to</span>
                <span className={`border border-border bg-background/60 px-2 py-0.5 font-medium ${R.md} ${T[13]}`}>{EW_INCOMING.from}</span>
                <span className={`ew-tone ml-auto inline-flex items-center gap-1.5 border border-copper/30 bg-copper/10 px-2 py-0.5 font-medium text-copper opacity-0 ${R.md} ${T[12]}`}>
                  <Check className="size-3.5" strokeWidth={2.6} />
                  Matches your tone
                </span>
              </div>
              <div className={`space-y-3 px-5 py-4 leading-[1.6] ${T[14]}`}>
                <p className="ew-b1 opacity-0">{EW_DRAFT.greeting}</p>
                <p className="ew-b2 opacity-0">
                  <Parts parts={EW_DRAFT.p1} />
                </p>
                <p className="ew-b3 opacity-0">
                  <Parts parts={EW_DRAFT.p2} />
                </p>
                <p className="ew-b4 opacity-0">
                  {EW_DRAFT.sign[0]}
                  <br />
                  {EW_DRAFT.sign[1]}
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-border px-5 py-3">
                <span className={`inline-flex items-center gap-1.5 bg-foreground px-3.5 py-1.5 font-semibold text-background ${R.md} ${T[13]}`}>
                  <Send className="size-3.5" strokeWidth={2.2} />
                  Send
                </span>
                <span className="ew-sources ml-auto flex items-center gap-4 opacity-0">
                  {EW_SOURCES.map((s) => (
                    <span key={s.n} className={`inline-flex items-center gap-1.5 text-muted-foreground ${T[12]}`}>
                      <span className={`grid size-4 place-items-center rounded-full bg-sky-400/15 font-semibold text-sky-600 dark:text-sky-300 ${T[10]}`}>{s.n}</span>
                      {s.name}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Keil AI */}
        <div className="flex w-[calc(var(--spacing)*88)] shrink-0 flex-col border-l border-border bg-card">
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-border px-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq.svg" alt="" className="size-4 dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq-white.svg" alt="" className="hidden size-4 dark:block" />
            <span className={`font-semibold ${T[14]}`}>Keil AI</span>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col gap-4 px-5 pt-5">
            <p className={`ew-hint leading-[1.55] text-muted-foreground ${T[13]}`}>Ask for an email and I&rsquo;ll draft it in your voice.</p>
            <div className={`ew-ask ml-auto max-w-[90%] bg-muted px-4 py-3 leading-[1.5] opacity-0 ${R.xl} ${T[13]}`}>{EW_PROMPT}</div>
            <ul className="space-y-3">
              {EW_STEPS.map((s, i) => (
                <li key={s.text} className={`ew-s${i + 1} flex items-center gap-2.5 opacity-0 ${T[13]}`}>
                  <s.Icon className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
                  <span className="flex-1 text-muted-foreground">{s.text}</span>
                  <Check className="size-4 text-copper" strokeWidth={2.4} />
                </li>
              ))}
            </ul>
            <div className="relative">
              <div className={`ew-write absolute inset-x-0 top-0 flex items-center gap-2 text-muted-foreground opacity-0 ${T[13]}`}>
                <span className="flex gap-1">
                  <span className="ew-dot size-1.5 rounded-full bg-foreground" />
                  <span className="ew-dot size-1.5 rounded-full bg-foreground" />
                  <span className="ew-dot size-1.5 rounded-full bg-foreground" />
                </span>
                Writing the draft
              </div>
              <p className={`ew-ready leading-[1.55] opacity-0 ${T[13]}`}>
                Draft ready. Check the details, edit anything you like, then send it.
              </p>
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
