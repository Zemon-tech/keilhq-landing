"use client";

import React from "react";
import { APP_URL } from "@/_lib/site-content";
import { trackCtaClick } from "@/_lib/analytics";
import { PLATFORM_NAMES } from "@/_lib/desktop-release";
import { DownloadLink, useRelease } from "./release";

const PILL = "min-h-11 items-center justify-center rounded-full px-6 font-display text-[15px] font-medium transition-[background-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none";
export function HeroActions() {
  const { platform, primaryAsset } = useRelease();
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <DownloadLink asset={primaryAsset} location="download_hero"
        className={`${PILL} hidden bg-[#0b0c0e] text-white hover:bg-[#25272e] focus-visible:outline-[#0b0c0e] md:inline-flex`}>
        Download for {PLATFORM_NAMES[platform]}
      </DownloadLink>
      <a href={APP_URL} target="_blank" rel="noopener noreferrer"
        onClick={() => trackCtaClick({ location: "download_hero", label: "try_on_web", href: APP_URL })}
        className={`inline-flex ${PILL} bg-[#0b0c0e] text-white hover:bg-[#25272e] focus-visible:outline-[#0b0c0e] md:bg-[#0b0c0e]/[0.07] md:text-[#0b0c0e] md:hover:bg-[#0b0c0e]/[0.12]`}>
        Try on web
      </a>
      <a href="#downloads" className={`inline-flex ${PILL} bg-[#0b0c0e]/[0.07] text-[#0b0c0e] hover:bg-[#0b0c0e]/[0.12] focus-visible:outline-[#0b0c0e] md:hidden`}>
        Desktop downloads
      </a>
    </div>
  );
}
