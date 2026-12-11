"use client";

import React from "react";
import type { BentoShowcaseData } from "./types";
import { VisualPreview } from "./visual-preview";

/**
 * Bento grid of outcome cards. Each card has a heading and a short line on
 * top, and the preview flows straight below on the same flat surface: no
 * divider and no gradient. Uses the same data as FeatureBentoShowcase.
 *
 * Layout: by default it follows the card count (card.colSpan is ignored):
 * 3 or 6 cards give rows of three, 4 cards two rows of two, and 5 cards a row
 * of two then a row of three. Pass `featured` for a wide first card, or
 * `spans` to set every card's width. Any card that is two thirds or full width
 * (span 4 or 6) uses the wide layout, on the left or the right. See BentoGridOptions.
 *
 * Previews: a card uses the large faux UI from showcase-visuals.tsx when one is
 * registered for its visualKey, and the older FeatureVisual otherwise.
 */
const SPAN_CLASS: Record<number, string> = {
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  6: "lg:col-span-6",
};

function spanFor(
  count: number,
  index: number,
  featured: boolean,
  spans?: number[]
): string {
  // Explicit spans win. The desktop grid has 6 columns: 2 = a third, 3 = half,
  // 4 = two thirds, 6 = full width.
  const custom = spans?.[index];
  if (custom && SPAN_CLASS[custom]) return SPAN_CLASS[custom];
  if (featured) return index === 0 ? SPAN_CLASS[4] : SPAN_CLASS[2];
  if (count % 3 === 0) return SPAN_CLASS[2];
  if (count === 5) return index < 2 ? SPAN_CLASS[3] : SPAN_CLASS[2];
  return SPAN_CLASS[3];
}

function CardCopy({ title, description }: { title: string; description: string }) {
  return (
    <>
      <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold tracking-[-0.02em] leading-[1.2] text-foreground">
        {title}
      </h3>
      <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.55] text-muted-foreground text-pretty max-w-[46ch]">
        {description}
      </p>
    </>
  );
}

export interface BentoGridOptions {
  /** Height of each normal card's preview area in px on desktop. Default 280. */
  visualHeight?: number;
  /**
   * Make the first card wide, with the text on the left and a large preview
   * attached to its right and bottom borders. Default 4 of 6 columns, and the
   * next card fills the rest of the row. Works best with 5 cards.
   */
  featured?: boolean;
  /** Minimum height of the featured card in px. It grows to match its row. Default 400. */
  featuredHeight?: number;
  /**
   * Desktop width of each card in order, out of 6 columns: 2 = a third, 3 = half,
   * 4 = two thirds, 6 = full width. Example for 5 cards: [4, 2, 2, 2, 2].
   * Missing entries fall back to the automatic layout.
   */
  spans?: number[];
  /** Show the section title and description above the grid. Default true. */
  showHeader?: boolean;
}

export function FeatureBentoGrid({
  data,
  visualHeight = 280,
  featured = false,
  featuredHeight = 400,
  spans,
  showHeader = true,
}: { data: BentoShowcaseData } & BentoGridOptions) {
  const count = data.cards.length;

  return (
    <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 text-left">
      {showHeader && (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10">
        <div className="lg:col-span-6">
          <h2
            className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1] text-foreground"
            style={{ textWrap: "balance" }}
          >
            {data.title}
          </h2>
        </div>
        <div className="lg:col-span-6">
          <p className="text-[15.5px] sm:text-[16.5px] leading-[1.55] text-muted-foreground text-pretty max-w-[54ch] lg:ml-auto">
            {data.description}
          </p>
        </div>
      </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
        {data.cards.map((card, idx) => {
          const span = spanFor(count, idx, featured, spans);

          if (span.includes("col-span-4") || span.includes("col-span-6")) {
            return (
              <div
                key={card.id}
                className={`relative min-w-0 overflow-hidden rounded-sm border border-border bg-card md:col-span-2 lg:min-h-[var(--featured-h)] ${span}`}
                style={{ "--featured-h": `${featuredHeight}px` } as React.CSSProperties}
              >
                <div className="relative z-10 px-6 sm:px-8 lg:px-10 pt-7 sm:pt-8 lg:pt-12 lg:w-[40%]">
                  <CardCopy title={card.title} description={card.description} />
                </div>

                {/* Preview panel, attached to the right and bottom borders */}
                <div className="relative mt-7 ml-6 sm:ml-8 h-[300px] overflow-hidden rounded-tl-2xl border-l border-t border-border bg-background/60 backdrop-blur-md shadow-[-24px_-12px_60px_rgba(0,0,0,0.3)] lg:absolute lg:inset-y-0 lg:right-0 lg:left-auto lg:ml-0 lg:mt-0 lg:top-[12%] lg:h-auto lg:w-[56%]">
                  <div className="p-5 sm:p-6">
                    <VisualPreview visualKey={card.visualKey} />
                  </div>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card/90 to-transparent"
                  />
                </div>
              </div>
            );
          }

          return (
            <div
              key={card.id}
              className={`flex flex-col min-w-0 overflow-hidden rounded-sm border border-border bg-card ${span}`}
            >
              <div className="px-6 sm:px-8 pt-7 sm:pt-8">
                <CardCopy title={card.title} description={card.description} />
              </div>

              <div
                className="relative mt-7 flex-1 overflow-hidden px-6 sm:px-8 min-h-[260px] lg:min-h-[var(--bento-h)]"
                style={{ "--bento-h": `${visualHeight}px` } as React.CSSProperties}
              >
                <VisualPreview visualKey={card.visualKey} />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
