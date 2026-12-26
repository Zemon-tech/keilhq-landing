import type { ReactNode } from "react";
import { Globe, Sparkles } from "lucide-react";
import { PR_TONE, initials, type PrTone } from "./data";

export const PR_WRAP = "mx-auto w-full max-w-[420px] min-h-[300px]";

export function PrTile({ name, tone, className = "size-9" }: { name: string; tone: PrTone; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg text-[11.5px] font-semibold ${PR_TONE[tone]} ${className}`}>
      {initials(name)}
    </span>
  );
}

export function PrPerson({ name, className = "size-8" }: { name: string; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full border border-border bg-muted text-[11px] font-semibold text-muted-foreground ${className}`}>
      {initials(name)}
    </span>
  );
}

export function PrSource({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex max-w-full items-center gap-1 text-[11px] text-muted-foreground">
      <Globe className="size-3 shrink-0" strokeWidth={1.8} />
      <span className="truncate">{children}</span>
    </span>
  );
}

export function PrPill({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "sky" | "emerald" | "amber" | "violet" }) {
  const tones = {
    muted: "border-border bg-muted text-muted-foreground",
    sky: "border-sky-400/30 bg-sky-400/10 text-sky-600 dark:text-sky-300",
    emerald: "border-emerald-400/30 bg-emerald-400/10 text-emerald-600 dark:text-emerald-300",
    amber: "border-amber-400/30 bg-amber-400/10 text-amber-600 dark:text-amber-300",
    violet: "border-violet-400/30 bg-violet-400/10 text-violet-600 dark:text-violet-300",
  };
  return <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${tones[tone]}`}>{children}</span>;
}

export function PrHeader({ title, meta }: { title: string; meta?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border px-4 py-3">
      <span className="text-[13.5px] font-semibold text-foreground">{title}</span>
      {meta ? <span className="text-[11.5px] text-muted-foreground">{meta}</span> : null}
    </div>
  );
}

export function PrAsk({ children }: { children: ReactNode }) {
  return (
    <div className="ml-auto max-w-[85%] rounded-xl rounded-br-sm border border-border bg-muted px-3.5 py-2.5 text-[13px] text-foreground">{children}</div>
  );
}

export function PrReplyTag() {
  return (
    <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
      <Sparkles className="size-3.5" strokeWidth={1.8} />
      KeilHQ AI
    </div>
  );
}
