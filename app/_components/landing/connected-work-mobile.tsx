"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, Folder, Pause, Play, SquareCheck, Video, type LucideIcon } from "lucide-react";
import { cn } from "@/_lib/utils";

/* Phone layout of the connected-work thread: the steps cycle through a card
   stack, pass through KeilHQ, and land on the customer record. */

interface Step {
  id: string;
  label: string;
  hint: string;
  Icon: LucideIcon;
  iconColor: string;
  relation: string | null;
  sr: string;
}

const RECORD: { label: string; Icon: LucideIcon; from: string[] }[] = [
  { label: "Meetings", Icon: Video, from: ["meeting"] },
  { label: "Documents", Icon: FileText, from: ["decision"] },
  { label: "Projects", Icon: Folder, from: ["project"] },
  { label: "Tasks", Icon: SquareCheck, from: ["task", "person"] },
];

/* Where a card sits in the stack: front card lowest, two peeking above it. */
const SLOTS = [
  { y: 32, scale: 1, opacity: 1 },
  { y: 16, scale: 0.93, opacity: 1 },
  { y: 0, scale: 0.86, opacity: 1 },
];
const HIDDEN = { y: 0, scale: 0.8, opacity: 0 };

const THREADS = [20, 95, 171, 247, 322];

export function ConnectedWorkMobile({ steps }: { steps: Step[] }) {
  // The last step is the customer: it is the record everything lands on.
  const cards = steps.slice(0, -1);
  const customer = steps[steps.length - 1];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused || !inView) return;
    const timer = setInterval(() => setFront((f) => (f + 1) % cards.length), 2200);
    return () => clearInterval(timer);
  }, [reduce, paused, inView, cards.length]);

  const current = cards[front];
  const next = steps[front + 1];

  return (
    <div ref={ref} className="md:hidden">
      <ol className="sr-only">
        {steps.map((s) => (
          <li key={s.id}>{s.sr}</li>
        ))}
      </ol>

      {/* Card stack. Tap to step through it. */}
      <button
        type="button"
        onClick={() => setFront((f) => (f + 1) % cards.length)}
        aria-label="Show next step"
        className="relative block h-[104px] w-full cursor-pointer"
      >
        {cards.map((card, i) => {
          const slot = (i - front + cards.length) % cards.length;
          return (
            <motion.span
              key={card.id}
              aria-hidden="true"
              initial={false}
              animate={SLOTS[slot] ?? HIDDEN}
              transition={{ duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{ zIndex: cards.length - slot }}
              className="absolute inset-x-0 top-0 flex h-[72px] origin-top items-center gap-3 rounded-sm border border-border bg-card px-4 text-left shadow-sm"
            >
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-sm"
                style={{ background: `${card.iconColor}22` }}
              >
                <card.Icon className="size-4" style={{ color: card.iconColor }} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[15px] font-medium tracking-tight text-foreground">
                  {card.label}
                </span>
                <span className="block truncate text-[12px] text-muted-foreground">{card.hint}</span>
              </span>
              <span className="text-[10px] tabular-nums tracking-wider text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.span>
          );
        })}
      </button>

      {/* Threads into KeilHQ and out to the record */}
      <div aria-hidden="true" className="relative h-[168px]">
        <svg viewBox="0 0 342 168" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {THREADS.map((x, i) => (
            <React.Fragment key={x}>
              {[`M ${x} 0 L 171 76`, `M 171 76 L ${x} 168`].map((d) => (
                <path key={d} d={d} fill="none" strokeDasharray="2 4" className="stroke-muted-foreground/40" />
              ))}
              {!reduce && !paused && i % 2 === 0 && (
                <circle r={2.5} fill="var(--color-copper)">
                  <animateMotion path={`M ${x} 0 L 171 76`} dur="2.2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
                </circle>
              )}
            </React.Fragment>
          ))}
        </svg>
        <span className="absolute left-1/2 top-[76px] flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/60 bg-background">
          <Image src="/keilhq.svg" alt="" width={26} height={26} className="dark:hidden" />
          <Image src="/keilhq-white.svg" alt="" width={26} height={26} className="hidden dark:block" />
        </span>
        <span className="absolute left-1/2 top-[132px] flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-background px-2.5 py-1 text-[11px] text-muted-foreground">
          {current.relation}
          <ArrowRight className="size-3" />
          <span className="text-foreground">{next.label}</span>
        </span>
      </div>

      {/* Customer record */}
      <div aria-hidden="true" className="rounded-sm border border-border bg-card p-4">
        <p className="font-display text-[20px] font-medium tracking-tight text-foreground">Acme</p>
        <p className="text-[12px] text-muted-foreground">
          {customer.label} · {customer.hint}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {RECORD.map(({ label, Icon, from }) => {
            const active = from.includes(current.id);
            return (
              <div
                key={label}
                className={cn(
                  "rounded-sm border p-3 transition-colors duration-300",
                  active ? "border-copper bg-copper/10" : "border-border"
                )}
              >
                <div className="flex items-center gap-2 text-[13px] font-medium text-foreground">
                  <Icon className={cn("size-3.5", active ? "text-copper" : "text-muted-foreground")} />
                  {label}
                </div>
                <div className="mt-3 h-1.5 w-4/5 rounded-full bg-border" />
                <div className="mt-2 h-1.5 w-3/5 rounded-full bg-border" />
              </div>
            );
          })}
        </div>
      </div>

      {!reduce && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play animation" : "Pause animation"}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-muted text-foreground"
          >
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>
        </div>
      )}
    </div>
  );
}
