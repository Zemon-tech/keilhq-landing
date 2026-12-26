import React from "react";
import {
  Flag,
  Video,
} from "lucide-react";
import { R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { DS_HOURS, DS_BLOCKS, DS_TONE, DS_BAR } from "./daily-schedule.data";

/** The day column. `hour` is the hour height in --spacing units. */
export function DsDay({ hour, text, sub }: { hour: number; text: string; sub: string }) {
  return (
    <div className="relative flex-1" style={{ "--h": `calc(var(--spacing)*${hour})` } as React.CSSProperties}>
      {/* Hour lines */}
      {DS_HOURS.map((h, i) => (
        <div key={h} className="absolute inset-x-0 flex" style={{ top: `calc(var(--h)*${i})` }}>
          <span className={`w-16 shrink-0 -translate-y-1/2 pr-3 text-right text-muted-foreground ${sub}`}>
            {h}
            {i < 3 ? " am" : " pm"}
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>
      ))}
      {/* Blocks */}
      <div className="absolute inset-y-0 left-16 right-4">
        {DS_BLOCKS.map((b) => (
          <div
            key={b.title}
            className={`absolute inset-x-1.5 flex gap-2.5 overflow-hidden border px-2.5 py-1.5 ${R.md} ${DS_TONE[b.kind]} ${b.anim ?? ""}`}
            style={{ top: `calc(var(--h)*${b.top} + 2px)`, height: `calc(var(--h)*${b.len} - 4px)` }}
          >
            <span className={`w-1 shrink-0 rounded-full ${DS_BAR[b.kind]}`} />
            <div className={`flex min-w-0 flex-1 ${b.len <= 0.5 ? "items-center gap-2" : "flex-col"}`}>
              <span className={`flex min-w-0 items-center gap-1.5 font-semibold ${text}`}>
                {b.kind === "meeting" && <Video className="size-3.5 shrink-0 text-sky-500/80 dark:text-sky-300/80" strokeWidth={1.8} />}
                {b.kind === "urgent" && <Flag className="size-3.5 shrink-0 text-amber-500/90 dark:text-amber-300/90" strokeWidth={2} />}
                <span className="truncate">{b.title}</span>
              </span>
              {b.change ? (
                <span className={`grid text-muted-foreground ${sub}`}>
                  <span className={`ds-old-${b.change.key} [grid-area:1/1]`}>{b.time}</span>
                  <span className={`ds-new-${b.change.key} [grid-area:1/1]`}>{b.change.to}</span>
                </span>
              ) : (
                <span className={`text-muted-foreground ${sub}`}>{b.time}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
