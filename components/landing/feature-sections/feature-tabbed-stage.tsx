"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CornerDownRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { TabbedStageData } from "./types";
import { FeatureVisual } from "./dashboard-visuals";

const EASE_OUT_QUINT = [0.22, 1, 0.36, 1] as const;

export function FeatureTabbedStage({ data }: { data: TabbedStageData }) {
  const [activeId, setActiveId] = useState(data.tabs[0]?.id ?? "");
  const prefersReducedMotion = useReducedMotion();

  const activeTab = data.tabs.find((t) => t.id === activeId) ?? data.tabs[0];
  if (!activeTab) return null;

  return (
    <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 text-left">
      {/* 2-Column Top Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-10">
        <div className="lg:col-span-6">
          <h2
            className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.08] text-foreground max-w-[18ch]"
            style={{ textWrap: "balance" }}
          >
            {data.title}
          </h2>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <p className="text-[15.5px] sm:text-[16.5px] leading-[1.55] text-muted-foreground max-w-[52ch] text-pretty">
            {data.description}
          </p>
          {data.linkLabel && data.linkHref && (
            <Link
              href={data.linkHref}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-foreground hover:text-copper transition-colors w-fit"
            >
              <CornerDownRight className="size-3.5 text-muted-foreground" />
              <span>{data.linkLabel}</span>
            </Link>
          )}
        </div>
      </div>

      {/* Bordered Tabbed Stage Frame */}
      <div className="w-full rounded-xl border border-border bg-background overflow-hidden">
        {/* Top Tab Strip */}
        <div
          role="tablist"
          aria-label={data.title}
          className={`grid grid-cols-2 ${
            data.tabs.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"
          } border-b border-border`}
        >
          {data.tabs.map((tab, idx) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`px-4 py-3.5 text-[13px] font-medium text-center transition-colors duration-150 cursor-pointer ${
                  idx > 0 ? "border-l border-border/70" : ""
                } ${
                  isActive
                    ? "bg-card text-foreground font-semibold"
                    : "bg-background text-muted-foreground hover:text-foreground hover:bg-card/40"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Center Tinted Stage */}
        <div
          className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-center justify-center px-5 py-12 sm:px-12 sm:py-16 overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: "url('/backgrounds/surreal-graden.png')",
          }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/20" />

          <div className="relative z-10 w-full">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: EASE_OUT_QUINT }}
              >
                <FeatureVisual visualKey={activeTab.visualKey} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom 2-Column Summary Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-border bg-background">
          <div className="p-6 sm:p-8 md:border-r border-border">
            <h3 className="font-display text-[17px] sm:text-[18px] font-medium tracking-tight text-foreground leading-snug max-w-[28ch]">
              {activeTab.footerTitle}
            </h3>
          </div>
          <div className="p-6 sm:p-8 border-t md:border-t-0 border-border">
            <p className="text-[14px] sm:text-[14.5px] leading-[1.6] text-muted-foreground max-w-[48ch] text-pretty">
              {activeTab.footerDescription}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

