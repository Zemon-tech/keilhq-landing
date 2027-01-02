import React from "react";
import { CustomerLogos } from "@/_components/landing/customer-logos";
import type { StageColor } from "./screenshot-stage";
import { MobileHeroShot } from "./mobile-hero-shot";
import { StagedProductShot } from "./staged-product-shot";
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
  staged?: boolean;
  stageColor?: StageColor;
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
  staged = false,
  stageColor,
  children,
}: HeroProps) {
  return (
    <section className={`relative w-full bg-background flex flex-col items-center overflow-hidden pb-10 ${staged ? "pt-[104px] sm:pt-32 lg:pt-36" : "min-h-[100svh] pt-24"}`}>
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

        <h1 data-speakable="hero" className={`type-h1 max-w-[1100px] ${trustedBy && staged ? "max-sm:!text-[clamp(2rem,9.7vw,3rem)] max-sm:!leading-[1.07]" : ""}`}>
          {heroTitle}
        </h1>

        {heroSubtitle && <p className={`type-lead max-w-[66ch] ${trustedBy && staged ? "max-sm:!text-[14px] max-sm:!leading-[1.5]" : ""}`}>{heroSubtitle}</p>}
      </div>

      {staged && (
        <div className="relative z-10 mt-8 w-full sm:hidden">
          <div className="overflow-hidden bg-[#242650] bg-[url('/download/bg-panel.webp')] bg-cover bg-center pb-5 pt-5"><MobileHeroShot lightSrc={heroLightImage} darkSrc={heroDarkImage} alt={heroAlt ?? "KeilHQ workspace preview"} /></div>
        </div>
      )}
      <div className={`relative z-10 site-container mt-8 sm:mt-12 ${staged ? "hidden sm:block" : ""}`}>
        {children ?? (staged ? (
          <StagedProductShot lightSrc={heroLightImage} darkSrc={heroDarkImage}
            alt={heroAlt ?? `${heroTitle} workspace preview`} color={stageColor} priority />
        ) : (
          <ProductShot
            lightSrc={heroLightImage}
            darkSrc={heroDarkImage}
            alt={heroAlt ?? `${heroTitle} - AI-powered workspace`}
            crop={crop}
            priority
          />
        ))}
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
