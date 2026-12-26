
import React from "react";
import type { BentoShowcaseData } from "./types";
import { FeatureVisual } from "@/_components/landing/visuals/dashboard";
import { BENTO_SHOWCASE_BACKGROUNDS, pickSectionBackground } from "./backgrounds";

export function FeatureBentoShowcase({ data }: { data: BentoShowcaseData }) {
  return (
    <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 text-left">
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

      {/* Asymmetric 3-Column Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {data.cards.map((card, idx) => {
          const spanClass =
            card.colSpan === 3
              ? "md:col-span-2 lg:col-span-3"
              : card.colSpan === 2
                ? "md:col-span-2"
                : "col-span-1";
          const bgImage = pickSectionBackground(BENTO_SHOWCASE_BACKGROUNDS, idx);
          return (
            <div
              key={card.id}
              className={`rounded-sm border border-border bg-background overflow-hidden flex flex-col ${spanClass}`}
            >
              {/* Visual Stage */}
              <div
                className="relative w-full bg-card/75 bg-cover bg-center p-5 sm:p-6 h-[230px] sm:h-[260px] shrink-0 flex items-center justify-center overflow-hidden"
                style={{ backgroundImage: `url('${bgImage}')` }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black/15"
                />
                <div className="relative z-10 w-full">
                  <FeatureVisual visualKey={card.visualKey} />
                </div>
              </div>

              {/* Copy Footer */}
              <div className="flex-1 flex flex-col p-6 sm:p-7 min-h-[195px]">
                <h3 className="font-display text-[15.5px] sm:text-[16px] font-semibold tracking-tight text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                  {card.description}
                </p>
                {card.badge && (
                  <div className="mt-auto pt-4">
                    <span className="inline-flex items-center w-fit px-2.5 py-0.5 rounded-full border border-border bg-card text-[11px] font-medium text-muted-foreground">
                      {card.badge}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

