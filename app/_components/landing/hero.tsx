"use client";

import React from "react";
import { CustomerLogos } from "@/_components/landing/customer-logos";
import { ProductShot } from "@/_components/landing/product-shot";

/** The hero used by every page with a hero image: copy, then the image (or a
 *  custom visual passed as children). At least one screen tall. The "Trusted
 *  by" logos are for the homepage only. */
interface HeroProps {
  eyebrow?: React.ReactNode;
  heroTitle?: string;
  heroSubtitle?: string;
  announcementEnabled?: boolean;
  announcementText?: string;
  announcementLink?: string;
  heroLightImage?: string;
  heroDarkImage?: string;
  heroAlt?: string;
  crop?: "window" | "screen" | "none";
  trustedBy?: boolean;
  children?: React.ReactNode;
}

export function Hero({
  eyebrow,
  heroTitle = "One workspace to build, manage, and grow your business.",
  heroSubtitle = "KeilHQ brings docs, projects, meetings, chat, CRM, and finance together, so your team and AI work from the same context.",
  announcementEnabled = false,
  announcementText = "",
  announcementLink = "",
  heroLightImage = "/mockups/home-hero-light.png",
  heroDarkImage = "/mockups/home-hero-dark.png",
  heroAlt,
  crop,
  trustedBy = false,
  children,
}: HeroProps) {
  return (
    <section className="relative w-full min-h-[100svh] bg-background flex flex-col items-center overflow-hidden pt-24 pb-10">
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 text-center flex flex-col items-center gap-5">
        {announcementEnabled && announcementText && (
          <a
            href={announcementLink || "#"}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-muted text-[13px] font-medium text-foreground hover:bg-muted/80 transition-colors duration-150"
          >
            {announcementText}
          </a>
        )}

        {eyebrow && <div className="type-eyebrow">{eyebrow}</div>}

        <h1 data-speakable="hero" className="type-h1 max-w-[1100px]">
          {heroTitle}
        </h1>

        {heroSubtitle && <p className="type-lead max-w-[66ch]">{heroSubtitle}</p>}
      </div>

      <div className="relative z-10 site-container mt-8 sm:mt-12">
        {children ?? (
          <ProductShot
            lightSrc={heroLightImage}
            darkSrc={heroDarkImage}
            alt={heroAlt ?? `${heroTitle} - AI-powered workspace`}
            crop={crop}
            priority
          />
        )}
      </div>

      {trustedBy && (
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 pt-12 flex flex-col items-center gap-5">
          <p className="type-eyebrow">Trusted by</p>
          <CustomerLogos />
        </div>
      )}
    </section>
  );
}
