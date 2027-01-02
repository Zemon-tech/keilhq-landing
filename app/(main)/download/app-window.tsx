import React from "react";
import { ChevronLeft, ChevronRight, House, Plus, Search, X } from "lucide-react";
import { cn } from "@/_lib/utils";
import { ScreenshotImage } from "@/_components/landing/screenshot-image";
import type { Shot } from "./images";

export function AppWindow({ shot, tab = "Home", showToolbar = true, eager, className }: {
  shot: Shot; tab?: string; showToolbar?: boolean; eager?: boolean; className?: string;
}) {
  return (
    <div className={cn("@container overflow-hidden rounded-[10px] bg-[#f4f5f6] dark:bg-[#111214]", className)}>
      {showToolbar && <div aria-hidden="true" className="flex h-[3.9cqw] min-h-[18px] max-h-11 items-center gap-[1.2cqw] px-[1.3cqw] text-[#6B6F76] dark:text-[#8A8F98]">
        <div className="flex gap-[0.7cqw]">
          {["#ff5f57", "#febc2e", "#28c840"].map(color => (
            <span key={color} className="size-[1.1cqw] max-h-3 max-w-3 rounded-full" style={{ background: color }} />
          ))}
        </div>
        <ChevronLeft className="ml-[1cqw] size-[1.5cqw] max-h-4 max-w-4" />
        <ChevronRight className="size-[1.5cqw] max-h-4 max-w-4" />
        <div className="flex h-[70%] w-[21%] items-center gap-[0.7cqw] rounded-md bg-black/[0.06] dark:bg-white/[0.08] px-[1cqw] text-[min(1.15cqw,12px)] font-medium text-[#0D0E10] dark:text-[#e4e4e7]">
          <House className="size-[1.3cqw] max-h-3.5 max-w-3.5" />{tab}
          <X className="ml-auto size-[1.1cqw] max-h-3 max-w-3 text-[#8A8F98]" />
        </div>
        <Plus className="size-[1.5cqw] max-h-4 max-w-4" />
        <div className="ml-auto flex items-center gap-[0.5cqw] rounded-md border border-black/10 dark:border-white/10 px-[0.8cqw] py-[0.3cqw] text-[min(1cqw,11px)]">
          <Search className="size-[1.2cqw] max-h-3.5 max-w-3.5" />⌘K
        </div>
      </div>}
      {shot.lightSrc && (
        <div className="relative aspect-[1440/811] overflow-hidden dark:hidden">
          <ScreenshotImage src={shot.lightSrc} alt={shot.alt} width={1704} height={949}
            priority={eager}
            className="absolute left-[-9.1667%] top-[-8.508%] h-auto w-[118.3333%] max-w-none" />
        </div>
      )}
      <ScreenshotImage src={shot.src} alt={shot.alt} width={shot.width} height={shot.height}
        priority={eager} className={cn("h-auto w-full", shot.lightSrc && "hidden dark:block")} />
    </div>
  );
}
