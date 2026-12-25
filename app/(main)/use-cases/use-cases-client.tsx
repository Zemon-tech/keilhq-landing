"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { UseCaseHeroFrame } from "@/_components/landing/use-case-hero-frame";

export interface UseCaseCard {
  slug: string;
  headline: string;
  subtitle: string;
  shortTitle: string;
  mockupLight: string;
  mockupDark: string;
  alt: string;
  heroBackground: string;
  /** Faux UI hero rendered on the server, shown in place of the mockup images. */
  heroVisual?: React.ReactNode;
}

export function UseCasesClient({ cards }: { cards: UseCaseCard[] }) {
  const [active, setActive] = useState<string>("All");

  const filters = useMemo(
    () => [...new Set(["All", ...cards.map((card) => card.shortTitle)])],
    [cards]
  );
  const visible = useMemo(
    () => (active === "All" ? cards : cards.filter((c) => c.shortTitle === active)),
    [cards, active]
  );

  return (
    <div className="site-container page-hero pb-20 lg:pb-28 text-left">
      <h1 className="type-h1-sub">
        How teams use KeilHQ
      </h1>
      <p className="mt-4 mb-7 type-lead max-w-[56ch]">
        Pick the job you want done, from shipping projects to getting paid, and
        see how it works in four simple steps.
      </p>

      <div
        role="tablist"
        aria-label="Filter use cases by feature"
        className="flex flex-wrap items-center gap-1 sm:gap-2 pb-8 border-b border-border/60 mb-8"
      >
        {filters.map((f) => {
          const isActive = active === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(f)}
              className={`px-3 py-1.5 rounded-full text-[13.5px] transition-colors cursor-pointer ${
                isActive
                  ? "text-foreground font-medium bg-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {visible.map((uc, i) => (
          <Link
            key={uc.slug}
            href={`/use-cases/${uc.slug}`}
            className="group flex flex-col gap-3"
          >
            <div className="w-full aspect-[4/3] rounded-sm overflow-hidden border border-border/80 bg-card transition-transform duration-300 group-hover:scale-[1.01]">
              <UseCaseHeroFrame
                mockup={{ light: uc.mockupLight, dark: uc.mockupDark, alt: uc.alt }}
                background={uc.heroBackground}
                compact
                priority={i < 3}
              >
                {uc.heroVisual}
              </UseCaseHeroFrame>
            </div>
            <div className="flex flex-col gap-1.5">
              <h2 className="font-display text-[17px] font-medium tracking-tight leading-[1.3] text-foreground group-hover:text-copper transition-colors">
                {uc.headline}
              </h2>
              <p className="text-[14px] leading-[1.5] text-muted-foreground">
                {uc.subtitle}
              </p>
              <span className="text-[12px] text-muted-foreground">{uc.shortTitle}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
