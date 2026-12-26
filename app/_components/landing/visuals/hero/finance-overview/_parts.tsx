import React from "react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";

export const FNC_TONES = {
  draft: "border-border bg-muted text-muted-foreground",
  sent: "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300",
  partly: "border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300",
  paid: "border-emerald-400/30 bg-emerald-400/15 text-emerald-600 dark:text-emerald-300",
  overdue: "border-rose-400/30 bg-rose-400/15 text-rose-600 dark:text-rose-300",
} as const;

export function FncPill({ tone, children }: { tone: keyof typeof FNC_TONES; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap border px-2 py-0.5 font-medium ${R.md} ${T[11]} ${FNC_TONES[tone]}`}>
      {children}
    </span>
  );
}
