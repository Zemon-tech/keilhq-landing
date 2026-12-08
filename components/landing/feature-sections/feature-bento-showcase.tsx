"use client";

import React from "react";
import type { BentoShowcaseData } from "./types";
import { FeatureVisual } from "./dashboard-visuals";

export function FeatureBentoShowcase({ data }: { data: BentoShowcaseData }) {
  return (
    <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-border/60 text-left">
      <div className="flex flex-col gap-3 max-w-2xl mb-10">
        <h2
          className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1] text-foreground"
          style={{ textWrap: "balance" }}
        >
          {data.title}
        </h2>
        <p className="text-[15.5px] sm:text-[16.5px] leading-[1.55] text-muted-foreground text-pretty">
          {data.description}
        </p>
      </div>

      {/* Asymmetric 3-Column Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {data.cards.map((card) => {
          const spanClass =
            card.colSpan === 3
              ? "md:col-span-2 lg:col-span-3"
              : card.colSpan === 2
                ? "md:col-span-2"
                : "col-span-1";
          return (
          <div
            key={card.id}
            className={`rounded-xl border border-border bg-background overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-foreground/20 ${spanClass}`}
          >
            {/* Visual Stage */}
            <div className="w-full bg-card/75 border-b border-border/60 p-5 sm:p-6 min-h-[190px] flex items-center justify-center">
              <div className="w-full">
                <FeatureVisual visualKey={card.visualKey} />
              </div>
            </div>

            {/* Copy Footer */}
            <div className="p-5 sm:p-6 flex flex-col gap-2">
              <h3 className="font-display text-[15.5px] sm:text-[16px] font-semibold tracking-tight text-foreground">
                {card.title}
              </h3>
              <p className="text-[13.5px] sm:text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                {card.description}
              </p>
              {card.badge && (
                <span className="mt-1.5 inline-flex items-center w-fit px-2.5 py-0.5 rounded-full border border-border bg-card text-[11px] font-medium text-muted-foreground">
                  {card.badge}
                </span>
              )}
            </div>
          </div>
          );
        })}
      </div>
    </section>
  );
}

