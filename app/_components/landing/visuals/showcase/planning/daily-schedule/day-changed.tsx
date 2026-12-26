import { Clock } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { DayRow } from "./_parts";

/* Outcome 2: what changed when the call ran over */
export function DayChanged() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Plan updated</span>
        <KeilAiTag />
      </div>
      <div className="flex items-center gap-2 border-b border-border bg-amber-300/[0.05] px-4 py-2.5 text-[12px] text-muted-foreground">
        <Clock className="size-3.5 shrink-0" />
        Client call ran 30 minutes over
      </div>
      <div className="divide-y divide-border">
        <DayRow
          time="1:00"
          title="Review the Acme proposal"
          kind="urgent"
          note={<span className="text-[11px] text-muted-foreground">New</span>}
        />
        <DayRow
          time="4:00"
          title="Write the blog draft"
          kind="task"
          note={<span className="text-[11px] text-muted-foreground line-through">12:00</span>}
        />
        <DayRow
          time="Wed"
          title="Update the roadmap"
          kind="task"
          note={<span className="text-[11px] text-muted-foreground">Tomorrow</span>}
        />
      </div>
    </div>
  );
}
