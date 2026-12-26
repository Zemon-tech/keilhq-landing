import { Flag } from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { DAY_TONE, DayRow } from "./_parts";

/* What you get 4 (wide panel, no chrome): the next task, with what comes after */
export function NextTask() {
  return (
    <div className="w-full max-w-[520px]">
      <div className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Up next at 1:00 pm</div>
      <div className={`mt-2.5 rounded-xl border p-4 ${DAY_TONE.urgent}`}>
        <div className="flex items-center gap-2">
          <Flag className="size-4 shrink-0 text-amber-500/90 dark:text-amber-300/90" />
          <span className="min-w-0 flex-1 truncate font-display text-[16px] font-semibold text-foreground">Review the Acme proposal</span>
          <span className="text-[12px] text-muted-foreground">1h 30m</span>
        </div>
        <div className="mt-2 flex items-center gap-3 text-[12px] text-muted-foreground">
          <span>Due before 3:00</span>
          <span>&middot;</span>
          <span className="inline-flex items-center gap-1.5">
            <Face name="Shashi" className="size-4" />
            From Shashi
          </span>
        </div>
      </div>
      <div className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">After that</div>
      <div className="mt-2.5 divide-y divide-border rounded-xl border border-border bg-card">
        <DayRow time="3:00" title="Design review" kind="meeting" />
        <DayRow time="4:00" title="Write the blog draft" kind="task" />
      </div>
    </div>
  );
}
