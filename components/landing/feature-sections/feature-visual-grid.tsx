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

export function FeatureVisualGrid({ data }: { data: VisualGridData }) {
  return (
    <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-border/60 text-left">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="flex flex-col gap-2.5 max-w-2xl">
          {data.eyebrow && (
            <span className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
              {data.eyebrow}
            </span>
          )}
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
        {data.cards.map((card) => {
          const surfaceClass = TONE_SURFACE[card.tone ?? "neutral"];
          return (
            <div
              key={card.id}
              className="rounded-xl border border-border bg-background overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-foreground/20"
            >
              <div
                className={`w-full ${surfaceClass} border-b border-border/60 px-6 py-8 min-h-[220px] flex items-center justify-center`}
              >
                <FeatureVisual visualKey={card.visualKey} />
              </div>

              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-display text-[16px] font-semibold tracking-tight text-foreground">
                  {card.title}
                </h3>
                <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                  {card.description}
                </p>
                {card.linkLabel && card.linkHref && (
                  <Link
                    href={card.linkHref}
                    className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground hover:text-copper transition-colors w-fit"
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

