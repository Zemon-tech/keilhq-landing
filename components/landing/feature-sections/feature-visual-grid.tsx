"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { VisualGridData, VisualTone } from "./types";
import { FeatureVisual } from "./dashboard-visuals";

const TONE_SURFACE: Record<VisualTone, string> = {
  slate: "bg-indigo/[0.08] dark:bg-indigo/[0.22]",
  neutral: "bg-card/85 dark:bg-card",
  sage: "bg-copper/[0.09] dark:bg-copper/[0.16]",
  sand: "bg-sandstone/[0.13] dark:bg-sandstone/[0.15]",
};

const CARD_BACKGROUNDS = [
  "/backgrounds/courtyard-painting.png",
  "/backgrounds/mountain-valley.png",
  "/backgrounds/open-garden.png",
  "/backgrounds/surreal-court.png",
  "/backgrounds/lib-gate.png",
  "/backgrounds/stairs-to-knowledge.png",
] as const;

export function FeatureVisualGrid({ data }: { data: VisualGridData }) {
  return (
    <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 text-left">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="flex flex-col gap-2.5 max-w-2xl">
          <h2
            className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1] text-foreground"
            style={{ textWrap: "balance" }}
          >
            {data.title}
          </h2>
        </div>

        {data.ctaLabel && data.ctaHref && (
          <Link
            href={data.ctaHref}
            className="inline-flex items-center justify-center px-4 py-2 rounded-full border border-border bg-background hover:bg-card text-[13px] font-medium text-foreground transition-colors duration-150 w-fit shrink-0"
          >
            {data.ctaLabel}
          </Link>
        )}
      </div>

      {/* 3-Column Tinted Visual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.cards.map((card, idx) => {
          const surfaceClass = TONE_SURFACE[card.tone ?? "neutral"];
          const bgImage =
            card.backgroundImage ?? CARD_BACKGROUNDS[idx % CARD_BACKGROUNDS.length];
          return (
            <div
              key={card.id}
              className="rounded-xl border border-border bg-background overflow-hidden flex flex-col transition-colors duration-150 hover:border-foreground/20"
            >
              <div
                className={`relative w-full ${surfaceClass} px-6 py-8 h-[260px] sm:h-[280px] shrink-0 flex items-center justify-center bg-cover bg-center overflow-hidden`}
                style={{ backgroundImage: `url('${bgImage}')` }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black/15"
                />
                <div className="relative z-10 w-full flex items-center justify-center">
                  <FeatureVisual visualKey={card.visualKey} />
                </div>
              </div>

              <div className="flex-1 flex flex-col p-6 sm:p-7 min-h-[210px]">
                <h3 className="font-display text-[16px] font-semibold tracking-tight text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                  {card.description}
                </p>
                {card.linkLabel && card.linkHref && (
                  <Link
                    href={card.linkHref}
                    className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground hover:text-copper transition-colors w-fit"
                  >
                    <span>{card.linkLabel}</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

