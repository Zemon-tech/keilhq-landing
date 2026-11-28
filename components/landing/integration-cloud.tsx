"use client";

import React, { useState, useEffect, useRef } from "react";
import { Pause, Play, Home, SlidersHorizontal, FileText } from "lucide-react";

interface OrbitLogo {
  name: string;
  src: string;
}

const ORBIT_LOGOS: OrbitLogo[] = [
  { name: "Notion", src: "/integrations/notion.png" },
  { name: "Linear", src: "/integrations/linear.jpeg" },
  { name: "Slack", src: "/integrations/slack.png" },
  { name: "Jira", src: "/integrations/atlassianjira.png" },
  { name: "GitHub", src: "/integrations/github.png" },
  { name: "Google Drive", src: "/integrations/gdrive.png" },
  { name: "Gmail", src: "/integrations/gmail.png" },
  { name: "Google Docs", src: "/integrations/gdocs.png" },
  { name: "Google Meet", src: "/integrations/gmeet.png" },
];

const WORKSPACE_ROWS = [
  {
    title: "Dashboard clarity feedback",
    category: "Product",
    tone: "bg-indigo/15 text-indigo dark:bg-indigo/30 dark:text-blue-200",
  },
  {
    title: "Subscription plans",
    category: "Finance",
    tone: "bg-marigold/15 text-marigold dark:bg-marigold/25 dark:text-amber-200",
  },
  {
    title: "Additional integrations",
    category: "Platform",
    tone: "bg-copper/15 text-copper dark:bg-copper/25 dark:text-teal-200",
  },
  {
    title: "Q3 onboarding playbook",
    category: "Services",
    tone: "bg-sandstone/20 text-clay dark:bg-sandstone/25 dark:text-amber-100",
  },
] as const;

const BOTTOM_PILLARS = [
  {
    title: "Bring all your context together",
    description:
      "With docs, projects, meetings, and tools together, your team and AI work off the same verified workspace info.",
  },
  {
    title: "Make every workflow connected",
    description:
      "Notion, Linear, Slack, Jira, and Google Workspace stay aligned so decisions never get lost between apps.",
  },
  {
    title: "One workspace, fewer switches",
    description:
      "KeilHQ connects today with Notion, GitHub, and Google Workspace, with more integrations on the way.",
  },
] as const;

export function IntegrationCloud() {
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Only run orbital animations when this section is visible in the viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "100px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldAnimate = isInView && !isPaused;

  return (
    <section className="relative w-full bg-background overflow-hidden py-16 lg:py-20 xl:py-24">
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12 flex flex-col">
        {/* Website-Consistent Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 w-full mb-8 sm:mb-10">
          <div className="max-w-xl text-left">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] text-foreground tracking-tight text-balance">
              Already using Notion, Linear, Slack or a CRM?
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Resume orbiting logos" : "Pause orbiting logos"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border text-[12px] font-medium text-muted-foreground hover:text-foreground transition-[color,border-color,transform] duration-150 active:scale-[0.97] cursor-pointer shrink-0 w-fit"
          >
            {isPaused ? (
              <>
                <Play className="size-3" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="size-3" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        {/* Open Stage directly on bg-background (no heavy boxed container) */}
        <div
          ref={stageRef}
          className="relative w-full h-[500px] sm:h-[560px] flex items-center justify-center"
          style={{ contain: "layout style" }}
        >
          {/* Lightweight Circular Orbit Layer, no nested scaleX or per-tile shadows */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="scale-[0.76] sm:scale-[0.92] lg:scale-100 flex items-center justify-center">
              <div
                className="relative size-[490px] animate-orbit-spin"
                style={{
                  animationPlayState: shouldAnimate ? "running" : "paused",
                  willChange: shouldAnimate ? "transform" : "auto",
                }}
              >
                {ORBIT_LOGOS.map((logo, idx) => {
                  const angle = (360 / ORBIT_LOGOS.length) * idx;
                  return (
                    <div
                      key={logo.name}
                      className="absolute left-1/2 top-1/2 -ml-5 -mt-5 size-10 sm:size-11"
                      style={{
                        transform: `rotate(${angle}deg) translateY(-245px) rotate(-${angle}deg)`,
                      }}
                    >
                      <div
                        className="size-full rounded-md bg-background border border-border flex items-center justify-center p-2 animate-orbit-counter-spin"
                        style={{
                          animationPlayState: shouldAnimate ? "running" : "paused",
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={logo.src}
                          alt={logo.name}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-contain rounded-sm"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Center Workspace Card */}
          <div className="relative z-10 w-[270px] sm:w-[320px] rounded-md border border-border bg-background shadow-sm overflow-hidden">
            <div
              className="h-20 w-full relative overflow-hidden border-b border-border/60"
              style={{
                background:
                  "linear-gradient(135deg, #1D3429 0%, #2B6F6A 55%, #171514 100%)",
              }}
            />

            <div className="p-4 pb-5 flex flex-col gap-3 text-left">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center size-6 rounded-sm bg-copper/15 text-copper">
                  <Home className="size-3.5" />
                </span>
                <span className="font-display text-[15px] font-semibold tracking-tight text-foreground">
                  Acme HQ
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-sm">GTM</span>
                  <span className="px-2 py-0.5 rounded-sm">EPD</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-muted text-foreground font-medium">
                    CX
                  </span>
                </div>
                <SlidersHorizontal className="size-3.5 text-muted-foreground/70" />
              </div>

              <div className="flex flex-col border-t border-border/60 pt-2.5 gap-2">
                <div className="grid grid-cols-[1fr_auto] gap-3 text-[11px] font-medium text-muted-foreground pb-1 border-b border-border/40">
                  <span>Workstream</span>
                  <span>Category</span>
                </div>
                {WORKSPACE_ROWS.map((row) => (
                  <div
                    key={row.title}
                    className="grid grid-cols-[1fr_auto] items-center gap-3 text-[11.5px]"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <FileText className="size-3 text-muted-foreground shrink-0" />
                      <span className="truncate text-foreground/90 font-medium">
                        {row.title}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-sm text-[10.5px] font-medium shrink-0 ${row.tone}`}
                    >
                      {row.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-background to-transparent" />
          </div>

          {/* Right Straddling Prompt Satellite */}
          <div className="hidden md:block absolute right-8 lg:right-24 bottom-[124px] z-20 max-w-[240px] rounded-md border border-border bg-background px-4 py-3 shadow-sm text-left">
            <p className="text-[12px] leading-[1.45] text-foreground">
              Check open tickets across Notion and Linear and prioritize the oldest ones first.
            </p>
          </div>

          {/* Left Straddling Response Satellite */}
          <div className="hidden md:block absolute left-8 lg:left-24 bottom-[52px] z-20 max-w-[250px] rounded-md border border-border bg-card px-4 py-3 shadow-sm text-left">
            <p className="text-[12px] leading-[1.45] text-foreground/90">
              On it, a refund request is flagged urgent, so I&apos;ve queued that task first.
            </p>
          </div>
        </div>

        {/* 3-Column Bottom Section */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-8 mt-6 border-t border-border text-left">
          {BOTTOM_PILLARS.map((pillar) => (
            <div key={pillar.title} className="flex flex-col gap-2">
              <h3 className="font-display text-[15px] sm:text-[16px] font-semibold tracking-tight text-foreground">
                {pillar.title}
              </h3>
              <p className="text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
