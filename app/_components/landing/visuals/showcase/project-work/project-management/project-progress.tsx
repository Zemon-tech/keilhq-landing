import {
  Sparkles,
} from "lucide-react";

export function ProjectProgress() {
  // Tunables: edit these to change what the card shows.
  const done = 24;
  const total = 35;
  const percent = Math.round((done / total) * 100);
  const bars = [
    { label: "Build the project board", from: 0, to: 62, tone: "bg-copper/25 border-copper/50" },
    { label: "Review the pricing page", from: 28, to: 78, tone: "bg-sky-500/20 border-sky-500/50" },
    { label: "Share the weekly update", from: 52, to: 96, tone: "bg-violet-500/20 border-violet-500/50" },
  ];
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-display text-[16px] font-semibold text-foreground">
          Development
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-copper/30 bg-copper/10 px-2.5 py-0.5 text-[11px] font-medium text-copper">
          <span className="size-1.5 rounded-full bg-copper" />
          On track
        </span>
      </div>

      <div className="rounded-xl border border-border bg-background/60 p-4">
        <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10.5px] font-medium text-violet-600 dark:text-violet-400">
          <Sparkles className="size-3" />
          AI Summary
        </span>
        <p className="mt-2.5 text-[14px] leading-[1.55] text-foreground">
          Development is on track. {done} of {total} tasks are done, and nothing
          is blocked. The pricing page review is due Friday.
        </p>
      </div>

      <div className="flex items-end gap-5">
        <div>
          <div className="font-display text-[36px] font-semibold leading-none tracking-[-0.03em] text-foreground">
            {percent}%
          </div>
          <div className="mt-1.5 text-[12px] text-muted-foreground">
            {done} of {total} tasks done
          </div>
        </div>
        <div className="mb-1.5 h-2 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-copper" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="space-y-2.5 pt-1">
        {bars.map((b) => (
          <div key={b.label} className="relative h-8 rounded-md bg-muted/40">
            <div
              className={`absolute inset-y-0 flex items-center overflow-hidden rounded-md border px-2.5 ${b.tone}`}
              style={{ left: `${b.from}%`, width: `${b.to - b.from}%` }}
            >
              <span className="truncate text-[11.5px] font-medium text-foreground">
                {b.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
