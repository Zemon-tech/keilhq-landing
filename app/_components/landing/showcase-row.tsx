import type { ReactNode } from "react";
import { cn } from "@/_lib/utils";

export function ShowcaseRow({ title, description, visual, children, reverse = false, className }: {
  title: ReactNode;
  description?: string;
  children?: ReactNode;
  visual: ReactNode;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <section className={cn(
      "site-container grid gap-8 lg:items-end lg:gap-14",
      visual && (reverse
        ? "lg:grid-cols-[minmax(0,2.6fr)_minmax(0,1fr)]"
        : "lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"),
      className,
    )}>
      <div className={cn("min-w-0 lg:pb-8", reverse && "lg:col-start-2 lg:row-start-1")}>
        <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.25rem)] leading-[1.15] font-medium tracking-[-0.025em] text-balance">
          {title}
        </h2>
        {description && <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>}
        {children}
      </div>
      {visual && <div className={cn("min-w-0", reverse && "lg:col-start-1 lg:row-start-1")}>{visual}</div>}
    </section>
  );
}
