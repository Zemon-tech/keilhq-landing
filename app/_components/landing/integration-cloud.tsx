"use client";

import React, { useState, useEffect, useRef } from "react";
import { Pause, Play, Home, SlidersHorizontal, FileText } from "lucide-react";

interface OrbitLogo {
  name: string;
  src: string;
}

interface OrbitRing {
  id: string;
  diameter: number;
  radius: number;
  duration: string;
  reverse?: boolean;
  logos: OrbitLogo[];
}

const ORBIT_RINGS: OrbitRing[] = [
  {
    id: "inner",
    diameter: 468,
    radius: 234,
    duration: "42s",
    reverse: false,
    logos: [
      { name: "Notion", src: "/integrations/notion.png" },
      { name: "Linear", src: "/integrations/linear.jpeg" },
      { name: "Slack", src: "/integrations/slack.png" },
      { name: "Jira", src: "/integrations/atlassianjira.png" },
      { name: "GitHub", src: "/integrations/github.png" },
      { name: "Gmail", src: "/integrations/gmail.png" },
      { name: "Google Calendar", src: "/integrations/gcal.png" },
    ],
  },
  {
    id: "outer",
    diameter: 720,
    radius: 360,
    duration: "58s",
    reverse: true,
    logos: [
      { name: "Google Drive", src: "/integrations/gdrive.png" },
      { name: "Google Docs", src: "/integrations/gdocs.png" },
      { name: "Google Sheets", src: "/integrations/gsheets.png" },
      { name: "Google Slides", src: "/integrations/gslides.png" },
      { name: "Google Meet", src: "/integrations/gmeet.png" },
      { name: "OneDrive", src: "/integrations/mdrive.png" },
      { name: "Microsoft Word", src: "/integrations/mword.png" },
      { name: "Microsoft Excel", src: "/integrations/msheets.png" },
      { name: "Microsoft PowerPoint", src: "/integrations/mslides.png" },
      { name: "Zoho Mail", src: "/integrations/zoho-mail.png" },
      { name: "Gamma", src: "/integrations/gamma-ai.png" },
    ],
  },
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
    <section className="relative w-full bg-background overflow-hidden py-12 lg:py-16">
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12 flex flex-col">
        {/* Website-Consistent Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 w-full mb-4 sm:mb-6">
          <div className="max-w-xl text-left">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] text-foreground tracking-tight text-balance">
              Already using Notion, Linear, Slack or a CRM?
            </h2>
          </div>
        </div>

        {/* Open Stage directly on bg-background (no heavy boxed container) */}
        <div
          ref={stageRef}
          className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] flex items-center justify-center overflow-hidden"
          style={{ contain: "layout style" }}
        >
          {/* Concentric Circular Orbit Layers */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none translate-x-14 sm:translate-x-0"
          >
            <div className="relative scale-[0.62] sm:scale-[0.74] lg:scale-[0.92] flex items-center justify-center">
              {ORBIT_RINGS.map((ring) => {
                const ringAnimationClass = ring.reverse
                  ? "animate-orbit-counter-spin"
                  : "animate-orbit-spin";
                const tileAnimationClass = ring.reverse
                  ? "animate-orbit-spin"
                  : "animate-orbit-counter-spin";

                return (
                  <div
                    key={ring.id}
                    className={`absolute rounded-full border border-border/50 ${ringAnimationClass}`}
                    style={{
                      width: `${ring.diameter}px`,
                      height: `${ring.diameter}px`,
                      animationDuration: ring.duration,
                      animationPlayState: shouldAnimate ? "running" : "paused",
                      willChange: shouldAnimate ? "transform" : "auto",
                    }}
                  >
                    {ring.logos.map((logo, idx) => {
                      const angle = (360 / ring.logos.length) * idx;
                      return (
                        <div
                          key={logo.name}
                          className="absolute left-1/2 top-1/2 -ml-6 -mt-6 sm:-ml-7 sm:-mt-7 size-12 sm:size-14"
                          style={{
                            transform: `rotate(${angle}deg) translateY(-${ring.radius}px) rotate(-${angle}deg)`,
                          }}
                        >
                          <div
                            className={`size-full rounded-lg bg-background border border-border flex items-center justify-center p-2 sm:p-2.5 ${tileAnimationClass}`}
                            style={{
                              animationDuration: ring.duration,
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
                );
              })}
            </div>
          </div>

          {/* Center Workspace Card */}
          <div className="relative z-10 translate-x-14 sm:translate-x-0 w-[285px] sm:w-[320px] rounded-md border border-border bg-background shadow-sm overflow-hidden">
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
          {/* Progressive Blur Bottom Transition */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-16 z-25"
            style={{
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              maskImage: "linear-gradient(to top, black 20%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to top, black 20%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-16 z-25 bg-gradient-to-t from-background via-background/80 to-transparent"
          />
        </div>

        {/* 3-Column Bottom Section (completely opaque below the stage) */}
        <div className="relative z-30 bg-background w-full grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12 pt-4 sm:pt-5 text-left">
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
