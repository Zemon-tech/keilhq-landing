"use client";

import React from "react";
import Image from "next/image";
import { WAITLIST_URL } from "@/lib/waitlist";
import { trackStartFreeClick, trackCtaClick } from "@/lib/analytics";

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
  heroTitle = "Everything your team needs to work. Together.",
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
          className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-foreground text-balance animate-fade-rise"
        >
          {heroTitle}
        </h1>

        <p className="text-[16px] sm:text-[17px] font-normal text-muted-foreground leading-[1.5] max-w-[66ch] text-pretty animate-fade-rise animate-delay-100">
          {heroSubtitle}
        </p>

        {announcementEnabled && announcementText && (
          <a
            href={announcementLink || "#"}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-muted text-[13px] font-medium text-foreground hover:bg-muted/80 transition-colors duration-150 animate-fade-rise animate-delay-150"
          >
            {announcementText}
          </a>
        )}

        {/* Centered Pill CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-1 animate-fade-rise animate-delay-200">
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
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 mt-10 sm:mt-14 animate-fade-rise animate-delay-300">
        <div className="relative w-full rounded-lg overflow-hidden">
          {heroLightImage && heroDarkImage && heroLightImage !== heroDarkImage ? (
            <>
              <Image
                src={heroLightImage}
                alt={`${heroTitle} — AI-powered workspace`}
                width={1600}
                height={1000}
                className="w-full h-auto object-cover object-top dark:hidden rounded-lg"
                priority
              />
              <Image
                src={heroDarkImage}
                alt={`${heroTitle} — AI-powered workspace`}
                width={1600}
                height={1000}
                className="w-full h-auto object-cover object-top hidden dark:block rounded-lg"
                priority
              />
            </>
          ) : (
            <Image
              src={heroImage || heroDarkImage || heroLightImage || "/mockups/home-hero-dark.png"}
              alt={`${heroTitle} — AI-powered workspace`}
              width={1600}
              height={1000}
              className="w-full h-auto object-cover object-top rounded-lg"
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
}
