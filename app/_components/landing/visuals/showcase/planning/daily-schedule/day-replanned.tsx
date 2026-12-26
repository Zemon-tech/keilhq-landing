import { CalendarDays } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { DayRow } from "./_parts";

/* How it works 3: the updated schedule, with what moved */
export function DayReplanned() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Rest of today</span>
        <KeilAiTag label="Updated" />
      </div>
      <div className="divide-y divide-border">
        <DayRow time="1:00" title="Review the Acme proposal" kind="urgent" note={<StatusPill label="New" tone="review" />} />
        <DayRow time="3:00" title="Design review" kind="meeting" />
        <DayRow
          time="4:00"
          title="Write the blog draft"
          kind="task"
          note={<span className="text-[11px] text-muted-foreground">Moved from 12:00</span>}
        />
      </div>
      <div className="flex items-center gap-2.5 border-t border-border px-5 py-3 text-[12.5px] text-muted-foreground">
        <CalendarDays className="size-3.5 shrink-0" />
        <span className="min-w-0 flex-1 truncate">Update the roadmap moved to Wed 10</span>
      </div>
    </div>
  );
}
