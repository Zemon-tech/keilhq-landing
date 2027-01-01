"use client";

import React, { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { APP_LOGIN_URL } from "@/_lib/site-content";
import { trackStartFreeClick, trackCtaClick } from "@/_lib/analytics";

interface FinalCtaProps {
  finalCtaTitle?: string;
  finalCtaDescription?: string;
  finalCtaButtonLabel?: string;
  finalCtaButtonLink?: string;
  finalCtaSecondaryButtonLabel?: string;
  finalCtaSecondaryButtonLink?: string;
  finalCtaTrustText?: string;
}

// Symmetric U-shaped heights (%) so outer strips rise high along the sides
// while the center remains open and unobstructed for the CTA copy.
const STRIP_CONFIG = [
  { height: 92, opacity: 0.78, delay: 0.0 },
  { height: 80, opacity: 0.7, delay: 0.03 },
  { height: 68, opacity: 0.62, delay: 0.06 },
  { height: 55, opacity: 0.52, delay: 0.09 },
  { height: 42, opacity: 0.44, delay: 0.12 },
  { height: 30, opacity: 0.36, delay: 0.15 },
  { height: 20, opacity: 0.28, delay: 0.18 },
  { height: 14, opacity: 0.22, delay: 0.21 },
  { height: 20, opacity: 0.28, delay: 0.18 },
  { height: 30, opacity: 0.36, delay: 0.15 },
  { height: 42, opacity: 0.44, delay: 0.12 },
  { height: 55, opacity: 0.52, delay: 0.09 },
  { height: 68, opacity: 0.62, delay: 0.06 },
  { height: 80, opacity: 0.7, delay: 0.03 },
  { height: 92, opacity: 0.78, delay: 0.0 },
] as const;

export function FinalCta({
  finalCtaTitle = "AI Native Operating System for Work",
  finalCtaDescription,
  finalCtaButtonLabel = "Get started",
  finalCtaButtonLink = APP_LOGIN_URL,
  finalCtaSecondaryButtonLabel = "Talk to sales",
  finalCtaSecondaryButtonLink = "mailto:hello@keilhq.in",
  finalCtaTrustText,
}: FinalCtaProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRefs = useRef<(HTMLDivElement | null)[]>([]);

  const updateStrips = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const scrollRunway = Math.max(1, section.offsetHeight - vh);
    // 0 when the sticky viewport first pins at top (rect.top === 0);
    // 1 when the user finishes scrolling through the section's sticky runway.
    const rawProgress = prefersReduced
      ? 1
      : Math.min(1, Math.max(0, -rect.top / scrollRunway));

    for (let i = 0; i < STRIP_CONFIG.length; i++) {
      const el = stripRefs.current[i];
      if (!el) continue;

      if (prefersReduced) {
        el.style.transform = "translate3d(0, 0%, 0)";
        continue;
      }

      const { delay } = STRIP_CONFIG[i];
      const local = Math.min(1, Math.max(0, (rawProgress - delay) / (1 - delay)));
      const eased = 1 - Math.pow(1 - local, 2.5);
      const offsetPct = (1 - eased) * 100;
      el.style.transform = `translate3d(0, ${offsetPct.toFixed(2)}%, 0)`;
    }
  }, []);

  // Sync directly with Lenis smooth scroll ticks
  useLenis(() => {
    updateStrips();
  });

  useEffect(() => {
    updateStrips();
    window.addEventListener("scroll", updateStrips, { passive: true });
    window.addEventListener("resize", updateStrips, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateStrips);
      window.removeEventListener("resize", updateStrips);
    };
  }, [updateStrips]);

  const isExternalPrimary =
    finalCtaButtonLink?.startsWith("http://") ||
    finalCtaButtonLink?.startsWith("https://") ||
    finalCtaButtonLink?.startsWith("//");

  const isExternalSecondary =
    finalCtaSecondaryButtonLink?.startsWith("http://") ||
    finalCtaSecondaryButtonLink?.startsWith("https://") ||
    finalCtaSecondaryButtonLink?.startsWith("//");

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[180dvh] bg-background"
    >
      {/* Sticky full-screen viewport: keeps CTA anchored while strips rise on scroll */}
      <div className="sticky top-0 w-full h-[100dvh] flex flex-col items-center justify-center px-6 sm:px-8 lg:px-12 text-center overflow-hidden">
        {/* Scroll-driven vertical rectangular gradient strips framing the center CTA */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-end w-full gap-1 sm:gap-1.5 [--bar-scale:0.5] sm:[--bar-scale:1]"
        >
          {STRIP_CONFIG.map((strip, idx) => (
            <div
              key={idx}
              ref={(el) => {
                stripRefs.current[idx] = el;
              }}
              className="flex-1 rounded-t-sm will-change-transform"
              style={{
                height: `calc(${strip.height}% * var(--bar-scale))`,
                background: `linear-gradient(to top, color-mix(in srgb, var(--color-marigold) ${Math.round(
                  strip.opacity * 100
                )}%, transparent) 0%, color-mix(in srgb, var(--color-clay) ${Math.round(
                  strip.opacity * 75
                )}%, transparent) 45%, color-mix(in srgb, var(--color-sandstone) ${Math.round(
                  strip.opacity * 45
                )}%, transparent) 78%, transparent 100%)`,
                transform: "translate3d(0, 100%, 0)",
              }}
            />
          ))}
        </div>

        {/* Anchored Centered CTA Copy */}
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center justify-center text-center gap-6">
          <h2 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] font-medium tracking-tight leading-[1.08] text-foreground text-balance">
            {finalCtaTitle}
          </h2>

          {finalCtaDescription && (
            <p className="text-[16px] sm:text-[17px] text-muted-foreground max-w-[54ch] leading-relaxed font-sans -mt-2">
              {finalCtaDescription}
            </p>
          )}

          <div className="flex items-center justify-center gap-3 mt-2 font-display">
            {finalCtaButtonLabel && finalCtaButtonLink && (
              <Link
                href={finalCtaButtonLink}
                target={isExternalPrimary ? "_blank" : undefined}
                rel={isExternalPrimary ? "noopener noreferrer" : undefined}
                onClick={() =>
                  trackStartFreeClick({
                    location: "final_cta_primary",
                    label: finalCtaButtonLabel,
                    href: finalCtaButtonLink,
                  })
                }
                className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold transition-transform duration-150 active:scale-[0.97] shadow-xs"
              >
                {finalCtaButtonLabel}
              </Link>
            )}
            {finalCtaSecondaryButtonLabel && finalCtaSecondaryButtonLink && (
              <Link
                href={finalCtaSecondaryButtonLink}
                target={isExternalSecondary ? "_blank" : undefined}
                rel={isExternalSecondary ? "noopener noreferrer" : undefined}
                onClick={() =>
                  trackCtaClick({
                    location: "final_cta_secondary",
                    label: finalCtaSecondaryButtonLabel,
                    href: finalCtaSecondaryButtonLink,
                  })
                }
                className="px-5 py-2.5 rounded-full bg-secondary hover:bg-secondary/80 text-foreground border border-border/60 text-xs font-semibold transition-transform duration-150 active:scale-[0.97]"
              >
                {finalCtaSecondaryButtonLabel}
              </Link>
            )}
          </div>

          {finalCtaTrustText && (
            <p className="text-[11px] font-sans tracking-wider text-muted-foreground mt-2">
              {finalCtaTrustText}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
