"use client";

import React, { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { SegmentedShowcaseData } from "./types";
import { VisualPreview } from "./visual-preview";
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
  if (!activeTab) return null;

  return (
    <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24">
      <div className="flex flex-col items-center text-center gap-6">
        <h2
          className={`font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.12] text-foreground ${data.inlineAccent ? "max-w-none" : "max-w-[24ch]"}`}
          style={{ textWrap: "balance" }}
        >
          {data.headline}
          {data.headlineAccent && (
            <>
              {data.inlineAccent ? " " : <br />}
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

        {/* Split Showcase Panel.
            Every tab is rendered in the same grid cell and only the active one
            is visible, so the panel is always as tall as the tallest tab and
            never changes height when you switch. */}
        <div className="w-full mt-2 rounded-sm border border-border bg-card/65 p-6 sm:p-10 lg:p-14 text-left overflow-hidden grid">
          {data.tabs.map((tab, i) => {
            const isActive = tab.id === activeTab.id;
            const bg = pickSectionBackground(SEGMENTED_SHOWCASE_BACKGROUNDS, i);
            return (
              <motion.div
                key={tab.id}
                role="tabpanel"
                aria-hidden={!isActive}
                initial={false}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 6 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.22, ease: EASE_OUT_QUINT }
                }
                className={`col-start-1 row-start-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  isActive ? "" : "invisible pointer-events-none"
                }`}
              >
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <h3
                    className="font-display text-[clamp(2rem,3.6vw,2.875rem)] font-medium tracking-[-0.03em] leading-[1.08] text-foreground"
                    style={{ textWrap: "balance" }}
                  >
                    {tab.title}
                  </h3>
                  <p className="text-[clamp(1.0625rem,1.5vw,1.1875rem)] leading-[1.55] text-muted-foreground max-w-[46ch]">
                    {tab.description}
                  </p>
                </div>

                <div className="lg:col-span-7 flex items-center justify-center">
                  <div
                    className="relative w-full max-w-[600px] min-h-[380px] lg:min-h-[var(--visual-h)] flex items-center rounded-sm overflow-hidden p-5 sm:p-8 bg-cover bg-center"
                    style={
                      {
                        backgroundImage: `url('${bg}')`,
                        "--visual-h": `${data.visualHeight ?? 520}px`,
                      } as React.CSSProperties
                    }
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black/15"
                    />
                    <div className="relative z-10 w-full">
                      <VisualPreview visualKey={tab.visualKey} />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

