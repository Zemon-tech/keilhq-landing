"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpDown, LayoutGrid, List } from "lucide-react";
import type { CaseStudy, CaseStudyCategory } from "@/_lib/case-studies";
import { CaseStudyCover } from "@/_components/landing/case-study-cover";

const CATEGORIES: ("All" | CaseStudyCategory)[] = [
  "All",
  "Workspace",
  "Intelligence",
  "Operations",
  "Engineering",
];

export function CaseStudiesClient({ stories }: { stories: CaseStudy[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | CaseStudyCategory>("All");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    const list =
      activeCategory === "All"
        ? stories
        : stories.filter((s) => s.category === activeCategory);

    return [...list].sort((a, b) =>
      sortOrder === "newest"
        ? b.dateIso.localeCompare(a.dateIso)
        : a.dateIso.localeCompare(b.dateIso)
    );
  }, [stories, activeCategory, sortOrder]);

  const showFeaturedSplit =
    activeCategory === "All" && viewMode === "grid" && sortOrder === "newest";

  const primaryFeatured = showFeaturedSplit ? filtered[0] ?? null : null;
  const secondaryFeaturedList = showFeaturedSplit ? filtered.slice(1, 4) : [];

  const gridStories = showFeaturedSplit ? filtered.slice(4) : filtered;

  return (
    <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-20 lg:pb-28 text-left">
      {/* Page Title */}
      <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium tracking-[-0.035em] leading-[1.06] text-foreground mb-7">
        Case Studies
      </h1>

      {/* Filter & View Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-border/60 mb-8">
        <div
          role="tablist"
          aria-label="Filter case studies by category"
          className="flex flex-wrap items-center gap-1 sm:gap-2"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-[13.5px] transition-colors cursor-pointer ${
                  isActive
                    ? "text-foreground font-medium bg-card"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-[13px] text-muted-foreground">
          <button
            type="button"
            onClick={() =>
              setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"))
            }
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md hover:text-foreground hover:bg-card transition-colors cursor-pointer"
          >
            <ArrowUpDown className="size-3.5" />
            <span>{sortOrder === "newest" ? "Newest" : "Oldest"}</span>
          </button>

          <div className="flex items-center gap-1 border-l border-border pl-3">
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "text-foreground bg-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                viewMode === "list"
                  ? "text-foreground bg-card"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Featured Asymmetric 9:3 Split with Sticky Left Hero & 3 Right Stories */}
      {showFeaturedSplit && primaryFeatured && secondaryFeaturedList.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6 lg:gap-8 mb-16">
          {/* Primary 9-col sticky hero story */}
          <Link
            href={`/case-studies/${primaryFeatured.slug}`}
            className="group lg:col-span-9 lg:sticky lg:top-24 flex flex-col gap-3"
          >
            <div className="w-full aspect-[16/10] rounded-sm overflow-hidden border border-border/80 bg-card transition-transform duration-300 group-hover:scale-[1.005]">
              <CaseStudyCover
                bgImage={primaryFeatured.coverBg}
                mockupImage={primaryFeatured.coverImage}
                alt={primaryFeatured.title}
                variant="hero"
                priority
              />
            </div>
            <div className="flex flex-col gap-1.5 max-w-[68ch]">
              <h2 className="font-display text-[20px] sm:text-[24px] font-medium tracking-tight leading-[1.2] text-foreground group-hover:text-copper transition-colors">
                {primaryFeatured.title}
              </h2>
              <div className="flex items-center gap-2.5 text-[12.5px] text-muted-foreground">
                <span>{primaryFeatured.category}</span>
                <span>·</span>
                <span>{primaryFeatured.date}</span>
              </div>
            </div>
          </Link>

          {/* Right 3-col stack of 3 case studies */}
          <div className="lg:col-span-3 flex flex-col gap-7">
            {secondaryFeaturedList.map((story, idx) => (
              <Link
                key={story.slug}
                href={`/case-studies/${story.slug}`}
                className="group flex flex-col gap-3"
              >
                <div className="w-full aspect-square rounded-sm overflow-hidden border border-border/80 bg-card transition-transform duration-300 group-hover:scale-[1.01]">
                  <CaseStudyCover
                    bgImage={story.coverBg}
                    mockupImage={story.coverImage}
                    alt={story.title}
                    variant="card"
                    priority={idx === 0}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h2 className="font-display text-[15.5px] font-medium tracking-tight leading-[1.3] text-foreground group-hover:text-copper transition-colors line-clamp-2">
                    {story.title}
                  </h2>
                  <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
                    <span>{story.category}</span>
                    <span>·</span>
                    <span>{story.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Grid or List View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {gridStories.map((story) => (
            <Link
              key={story.slug}
              href={`/case-studies/${story.slug}`}
              className="group flex flex-col gap-3"
            >
              <div className="w-full aspect-square rounded-sm overflow-hidden border border-border/80 bg-card transition-transform duration-300 group-hover:scale-[1.01]">
                <CaseStudyCover
                  bgImage={story.coverBg}
                  mockupImage={story.coverImage}
                  alt={story.title}
                  variant="card"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-display text-[15px] font-medium tracking-tight leading-[1.35] text-foreground group-hover:text-copper transition-colors line-clamp-2">
                  {story.title}
                </h2>
                <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
                  <span>{story.category}</span>
                  <span>·</span>
                  <span>{story.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-border/60">
          {filtered.map((story) => (
            <Link
              key={story.slug}
              href={`/case-studies/${story.slug}`}
              className="group py-6 flex flex-col sm:flex-row sm:items-center gap-5"
            >
              <div className="w-full sm:w-44 aspect-[16/10] shrink-0 rounded-sm overflow-hidden border border-border/80 bg-card">
                <CaseStudyCover
                  bgImage={story.coverBg}
                  mockupImage={story.coverImage}
                  alt={story.title}
                  variant="gallery"
                />
              </div>
              <div className="flex-1 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
                  <span className="font-medium text-foreground/80">
                    {story.customerName}
                  </span>
                  <span>·</span>
                  <span>{story.category}</span>
                  <span>·</span>
                  <span>{story.date}</span>
                </div>
                <h2 className="font-display text-[17px] font-medium tracking-tight text-foreground group-hover:text-copper transition-colors">
                  {story.title}
                </h2>
                <p className="text-[14px] text-muted-foreground line-clamp-2 max-w-[68ch]">
                  {story.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

