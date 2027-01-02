"use client";

import { APP_URL } from "@/_lib/site-content";
import { trackCtaClick } from "@/_lib/analytics";
import { DownloadLink, useRelease } from "./release";

const PILL =
  "min-h-11 items-center justify-center rounded-full px-6 font-display text-[15px] font-medium transition-[background-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function CtaActions() {
  const { primaryAsset } = useRelease();
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <DownloadLink asset={primaryAsset} location="download_final_cta" className={`${PILL} hidden bg-white text-[#0b0c0e] hover:bg-white/90 md:inline-flex`}>
        Download KeilHQ
      </DownloadLink>
      <a
        href={APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCtaClick({ location: "download_final_cta", label: "open_web_app", href: APP_URL })}
        className={`${PILL} inline-flex bg-white text-[#0b0c0e] hover:bg-white/90 md:bg-white/15 md:text-white md:hover:bg-white/25`}
      >
        Try on web
      </a>
      <a href="#downloads" className={`${PILL} inline-flex bg-white/15 text-white hover:bg-white/25 md:hidden`}>
        Desktop downloads
      </a>
    </div>
  );
}
