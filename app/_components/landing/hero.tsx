"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WAITLIST_URL } from "@/_lib/site-content";
import { trackStartFreeClick, trackCtaClick } from "@/_lib/analytics";

const ROLLING_WORDS = ["build", "grow", "manage", "scale", "run"] as const;
const ROLL_INTERVAL_MS = 2600;
const ROLL_EASE = [0.22, 1, 0.36, 1] as const;

function RollingWord() {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [measuredWidth, setMeasuredWidth] = useState<number | null>(null);
  const measureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setIndex((prev) => (prev + 1) % ROLLING_WORDS.length);
    }, ROLL_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const currentWord = ROLLING_WORDS[index];

  useEffect(() => {
    if (!measureRef.current) return;
    setMeasuredWidth(measureRef.current.getBoundingClientRect().width);
  }, [currentWord]);

  if (prefersReducedMotion) {
    return <span>build</span>;
  }

  return (
    <>
      {/* Hidden sizer for smooth inline width interpolation without layout jumps */}
      <span
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none fixed -top-[9999px] left-0 whitespace-nowrap font-display text-[clamp(1.875rem,5.5vw,4.25rem)] font-semibold tracking-[-0.03em] leading-[1.06] invisible"
      >
        {currentWord}
      </span>

      <motion.span
        aria-hidden="true"
        className="relative inline-flex justify-center overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
        animate={measuredWidth !== null ? { width: measuredWidth } : undefined}
        transition={{ duration: 0.42, ease: ROLL_EASE }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={currentWord}
            initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.42, ease: ROLL_EASE }}
            className="inline-block whitespace-nowrap will-change-transform"
          >
            {currentWord}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </>
  );
}

interface HeroProps {
  heroTitle?: string;
  heroSubtitle?: string;
  heroCtaLabel?: string;
  heroCtaLink?: string;
  heroSecondaryCtaLabel?: string;
  heroSecondaryCtaLink?: string;
  announcementEnabled?: boolean;
  announcementText?: string;
  announcementLink?: string;
  heroImage?: string;
  heroLightImage?: string;
  heroDarkImage?: string;
}

export function Hero({
  heroTitle = "Space for agents and humans to build business together.",
  heroSubtitle = "Docs, projects, CRM, chat, meetings and more, all connected, with AI that works across your workspace.",
  heroCtaLabel = "Start free",
  heroCtaLink = WAITLIST_URL,
  heroSecondaryCtaLabel = "See how it works",
  heroSecondaryCtaLink = "#connected-work",
  announcementEnabled = false,
  announcementText = "",
  announcementLink = "",
  heroImage,
  heroLightImage = "/mockups/home-hero-light.png",
  heroDarkImage = "/mockups/home-hero-dark.png",
}: HeroProps) {
  return (
    <section className="relative w-full bg-background flex flex-col items-center pt-28 sm:pt-36 lg:pt-40 pb-12 lg:pb-20 overflow-hidden">
      <div className="relative z-10 w-full max-w-[1000px] mx-auto px-6 text-center flex flex-col items-center gap-5">
        <h1
          data-speakable="hero"
          className="font-display text-[clamp(1.875rem,5.5vw,4.25rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-foreground text-balance"
        >
          {heroTitle.includes(" build ") ? (
            <>
              <span className="sr-only">{heroTitle}</span>
              <span aria-hidden="true">
                {heroTitle.slice(0, heroTitle.indexOf(" build ") + 1)}
                <RollingWord />
                {heroTitle.slice(heroTitle.indexOf(" build ") + " build".length)}
              </span>
            </>
          ) : (
            heroTitle
          )}
        </h1>

        <p className="text-[15px] sm:text-[17px] font-normal text-muted-foreground leading-[1.5] max-w-[66ch] text-pretty">
          {heroSubtitle}
        </p>

        {announcementEnabled && announcementText && (
          <a
            href={announcementLink || "#"}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-muted text-[13px] font-medium text-foreground hover:bg-muted/80 transition-colors duration-150"
          >
            {announcementText}
          </a>
        )}

        {/* Centered Pill CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
          {heroCtaLabel && heroCtaLink && (
            <a
              href={heroCtaLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackStartFreeClick({
                  location: "hero_primary",
                  label: heroCtaLabel,
                  href: heroCtaLink,
                })
              }
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-primary-foreground hover:opacity-90 text-[14px] font-medium transition-[transform,opacity] duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap"
            >
              {heroCtaLabel}
            </a>
          )}
          {heroSecondaryCtaLabel && heroSecondaryCtaLink && (
            <a
              href={heroSecondaryCtaLink}
              onClick={() =>
                trackCtaClick({
                  location: "hero_secondary",
                  label: heroSecondaryCtaLabel,
                  href: heroSecondaryCtaLink,
                })
              }
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-muted hover:bg-muted/80 text-foreground text-[14px] font-medium transition-[transform,background-color] duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap"
            >
              {heroSecondaryCtaLabel}
            </a>
          )}
        </div>
      </div>

      {/* Hero Product Mockup */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 mt-10 sm:mt-14">
        <div className="relative w-full rounded-sm overflow-hidden">
          {heroLightImage && heroDarkImage && heroLightImage !== heroDarkImage ? (
            <>
              <Image
                src={heroLightImage}
                alt={`${heroTitle} - AI-powered workspace`}
                width={1600}
                height={1000}
                className="w-full h-auto object-cover object-top dark:hidden rounded-sm"
                priority
              />
              <Image
                src={heroDarkImage}
                alt={`${heroTitle} - AI-powered workspace`}
                width={1600}
                height={1000}
                className="w-full h-auto object-cover object-top hidden dark:block rounded-sm"
                priority
              />
            </>
          ) : (
            <Image
              src={heroImage || heroDarkImage || heroLightImage || "/mockups/home-hero-dark.png"}
              alt={`${heroTitle} - AI-powered workspace`}
              width={1600}
              height={1000}
              className="w-full h-auto object-cover object-top rounded-sm"
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
}
