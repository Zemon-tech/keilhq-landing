"use client";

import React from "react";
import Image from "next/image";
import { WAITLIST_URL } from "@/_lib/site-content";
import { trackStartFreeClick, trackCtaClick } from "@/_lib/analytics";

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
  heroTitle = "One workspace to build, manage, and grow your business.",
  heroSubtitle = "KeilHQ brings docs, projects, meetings, chat, CRM, and finance together, so your team and AI work from the same context.",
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
    <section className="relative w-full bg-background flex flex-col items-center page-hero overflow-hidden">
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 text-center flex flex-col items-center gap-5">
        {announcementEnabled && announcementText && (
          <a
            href={announcementLink || "#"}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-muted text-[13px] font-medium text-foreground hover:bg-muted/80 transition-colors duration-150"
          >
            {announcementText}
          </a>
        )}

        <h1
          data-speakable="hero"
          className="type-h1"
        >
          {heroTitle}
        </h1>

        <p className="type-lead max-w-[66ch]">
          {heroSubtitle}
        </p>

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
              className="btn-pill-primary"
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
              className="btn-pill-secondary"
            >
              {heroSecondaryCtaLabel}
            </a>
          )}
        </div>
      </div>

      {/* Hero Product Mockup */}
      <div className="relative z-10 site-container mt-8 sm:mt-12">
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
