"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CaseStudyCover } from "@/_components/landing/case-study-cover";

export interface UseCaseCard {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  mockupLight: string;
  mockupDark: string;
  alt: string;
  bgImage: string;
}

export function UseCasesClient({ cards }: { cards: UseCaseCard[] }) {
  const [active, setActive] = useState<string>("All");

  const filters = useMemo(
    () => ["All", ...cards.map((c) => c.shortTitle)],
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
              <div className="size-full dark:hidden">
                <CaseStudyCover
                  bgImage={uc.bgImage}
                  mockupImage={uc.mockupLight}
                  alt={uc.alt}
                  variant="card"
                  priority={i < 3}
                />
              </div>
              <div className="size-full hidden dark:block">
                <CaseStudyCover
                  bgImage={uc.bgImage}
                  mockupImage={uc.mockupDark}
                  alt={uc.alt}
                  variant="card"
                  priority={i < 3}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <h2 className="font-display text-[17px] font-medium tracking-tight leading-[1.3] text-foreground group-hover:text-copper transition-colors">
                {uc.title}
              </h2>
              <p className="text-[14px] leading-[1.5] text-muted-foreground line-clamp-2">
                {uc.summary}
              </p>
              <span className="text-[12px] text-muted-foreground">
                {uc.shortTitle}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
