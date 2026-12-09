"use client";

import React, { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { SegmentedShowcaseData } from "./types";
import { FeatureVisual } from "./dashboard-visuals";
import {
  SEGMENTED_SHOWCASE_BACKGROUNDS,
  pickSectionBackground,
} from "./backgrounds";

const EASE_OUT_QUINT = [0.22, 1, 0.36, 1] as const;

export function FeatureSegmentedShowcase({ data }: { data: SegmentedShowcaseData }) {
  const [activeId, setActiveId] = useState(data.tabs[0]?.id ?? "");
  const prefersReducedMotion = useReducedMotion();
  const pillGroupId = useId();

  const activeIndex = Math.max(
    0,
    data.tabs.findIndex((t) => t.id === activeId)
  );
  const activeTab = data.tabs[activeIndex] ?? data.tabs[0];
  const activeBg = pickSectionBackground(
    SEGMENTED_SHOWCASE_BACKGROUNDS,
    activeIndex
  );
  if (!activeTab) return null;

  return (
    <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24">
      <div className="flex flex-col items-center text-center gap-6">
        <h2
          className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.12] text-foreground max-w-[24ch]"
          style={{ textWrap: "balance" }}
        >
          {data.headline}
          {data.headlineAccent && (
            <>
              <br />
              <span className="font-semibold">{data.headlineAccent}</span>
            </>
          )}
        </h2>

        {/* Segmented Pill Bar */}
        <div
          role="tablist"
          aria-label={data.headline}
          className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full border border-border bg-card/70"
        >
          {data.tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`segmented-pill-${pillGroupId}`}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.24, ease: EASE_OUT_QUINT }
                    }
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Split Showcase Panel */}
        <div className="w-full mt-2 rounded-sm border border-border bg-card/65 p-6 sm:p-10 lg:p-14 text-left overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-5 flex flex-col gap-3.5">
                <h3
                  className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-medium tracking-[-0.025em] leading-[1.12] text-foreground"
                  style={{ textWrap: "balance" }}
                >
                  {activeTab.title}
                </h3>
                <p className="text-[15px] sm:text-[16px] leading-[1.6] text-muted-foreground max-w-[44ch]">
                  {activeTab.description}
                </p>
              </div>

              <div className="lg:col-span-7 flex items-center justify-center">
                <div
                  className="relative w-full max-w-[540px] rounded-sm overflow-hidden p-5 sm:p-7 bg-cover bg-center"
                  style={{ backgroundImage: `url('${activeBg}')` }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/15"
                  />
                  <div className="relative z-10 w-full">
                    <FeatureVisual visualKey={activeTab.visualKey} />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

