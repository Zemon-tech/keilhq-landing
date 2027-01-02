"use client";

import { ChevronDown } from "lucide-react";
import { AssetKey, PLATFORM_NAMES, Platform, RELEASES_URL, formatSize } from "@/_lib/desktop-release";
import { BACKGROUNDS } from "./images";
import { AppleIcon, LinuxIcon, WindowsIcon } from "./platform-icons";
import { DownloadLink, useRelease } from "./release";

const CARDS: {
  platform: Platform;
  Icon: React.ComponentType<{ className?: string }>;
  arch: string;
  downloads: { asset: AssetKey; label: string }[];
}[] = [
  { platform: "mac", Icon: AppleIcon, arch: "Apple Silicon (arm64) and Intel (x64)",
    downloads: [{ asset: "macArm", label: "Apple Silicon DMG" }, { asset: "macIntel", label: "Intel DMG" }] },
  { platform: "windows", Icon: WindowsIcon, arch: "64-bit Intel and AMD (x64)",
    downloads: [{ asset: "windows", label: "Windows EXE" }] },
  { platform: "linux", Icon: LinuxIcon, arch: "64-bit Intel and AMD (x64)",
    downloads: [{ asset: "appImage", label: "AppImage" }, { asset: "deb", label: "Debian / Ubuntu DEB" }] },
];

export function PlatformCards() {
  const { state, retry } = useRelease();
  return <>
    <ul className="mt-12 grid items-stretch gap-5 md:grid-cols-3">
      {CARDS.map(({ platform, Icon, arch, downloads }) => (
        <li key={platform} className="relative flex flex-col rounded-2xl border border-border bg-card p-3 has-[:open]:z-20">
          <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BACKGROUNDS.panel} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-center" />
            <span className="relative flex size-24 items-center justify-center rounded-2xl bg-[#131417] text-[#F7F4EE]">
              <Icon className="size-11" />
            </span>
          </div>
          <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
            <h3 className="type-h3">KeilHQ for {PLATFORM_NAMES[platform]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{arch}</p>
            <details name="desktop-download" className="group relative mt-auto pt-6">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground [&::-webkit-details-marker]:hidden">
                Download for {PLATFORM_NAMES[platform]}
                <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="absolute inset-x-0 top-full z-30 mt-2 flex flex-col gap-1 rounded-xl border border-border bg-background p-1 shadow-lg">
                {downloads.map(({ asset, label }) => {
                  const size = state.status === "ready" ? state.release.assets[asset]?.size : undefined;
                  return <DownloadLink key={asset} asset={asset} location="download_cards"
                    className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted focus-visible:outline-2">
                    <span>{label}</span>
                    {size && <span className="text-xs text-muted-foreground">{formatSize(size)}</span>}
                  </DownloadLink>;
                })}
              </div>
            </details>
          </div>
        </li>
      ))}
    </ul>
    <p aria-live="polite" className="mt-6 text-center text-sm text-muted-foreground">
      {state.status === "error" ? <>We could not load the latest release. Downloads open GitHub. <button type="button" onClick={retry} className="cursor-pointer underline">Try again</button></> :
        <>{state.status === "ready" ? `Latest release ${state.release.version}. ` : "Checking the latest release. "}
          <a href={RELEASES_URL} className="text-foreground underline underline-offset-4">All files on GitHub</a></>}
    </p>
  </>;
}
