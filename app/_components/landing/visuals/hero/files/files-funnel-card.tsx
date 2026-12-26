import {
  Check,
  FolderKanban,
} from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { type FmType } from "./files.data";
import { FmTile } from "./_parts";

/* Listing card version: static and sparse. Three files, the funnel, one folder. */
export function FilesFunnelCard() {
  const files: FmType[] = ["ppt", "mp4", "pdf"];
  return (
    <CardCanvas>
      <div className="relative flex flex-1 items-center gap-6 px-9">
        <div className="flex flex-col gap-4">
          {files.map((t) => (
            <FmTile key={t} type={t} className="size-14" />
          ))}
        </div>
        <div className="relative h-[calc(var(--spacing)*70)] flex-1">
          <svg viewBox="0 0 80 106" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
            <path d="M0 0 L52 40 L80 44 L80 62 L52 66 L0 106 Z" className="fill-card stroke-border" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="absolute left-[38%] top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-foreground">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq-white.svg" alt="" className="size-7 dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq.svg" alt="" className="hidden size-7 dark:block" />
          </span>
        </div>
        <div className={`flex w-[calc(var(--spacing)*44)] flex-col gap-2 border border-border bg-card p-5 ${R.xl}`}>
          <FolderKanban className="size-7 text-muted-foreground" strokeWidth={1.6} />
          <span className={`mt-1 font-semibold ${C[18]}`}>Sales</span>
          <span className={`inline-flex items-center gap-1.5 text-copper ${C[14]}`}>
            <Check className="size-4" strokeWidth={2.6} />3 indexed
          </span>
        </div>
      </div>
    </CardCanvas>
  );
}
