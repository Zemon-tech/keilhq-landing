import type { ReactNode } from "react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

export const DWF_WRAP = `${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`;
export const DWF_WRAP_STEP = `${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`;

export type DwfTone = "muted" | "sky" | "emerald" | "amber" | "violet";

const TONES: Record<DwfTone, string> = {
  muted: "border-border bg-muted text-muted-foreground",
  sky: "border-sky-400/30 bg-sky-400/10 text-sky-600 dark:text-sky-300",
  emerald: "border-emerald-400/30 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300",
  amber: "border-amber-400/30 bg-amber-400/10 text-amber-600 dark:text-amber-300",
  violet: "border-violet-400/30 bg-violet-400/10 text-violet-600 dark:text-violet-300",
};

export function DwfPill({ children, tone = "muted" }: { children: ReactNode; tone?: DwfTone }) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${TONES[tone]}`}>
      {children}
    </span>
  );
}

export function DwfTile({ tone, children, className = "size-8" }: { tone: DwfTone; children: ReactNode; className?: string }) {
  return <span className={`grid shrink-0 place-items-center rounded-lg border ${TONES[tone]} ${className}`}>{children}</span>;
}

export function DwfHeader({ title, meta }: { title: string; meta?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
      <span className="truncate text-[13.5px] font-semibold text-foreground">{title}</span>
      {meta ? <span className="shrink-0 text-[11.5px] text-muted-foreground">{meta}</span> : null}
    </div>
  );
}
