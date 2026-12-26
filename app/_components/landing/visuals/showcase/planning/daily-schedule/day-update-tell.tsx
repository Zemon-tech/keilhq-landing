import { Video } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { DAY_TONE, YouSaid } from "./_parts";

/* How it works 2: tell Keil AI what changed */
export function DayUpdateTell() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">12:30 pm</span>
      </div>
      <div className="space-y-3 px-5 py-5">
        <div className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 ${DAY_TONE.meeting}`}>
          <Video className="size-3.5 shrink-0 text-sky-500/80 dark:text-sky-300/80" />
          <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">Client call with Acme</span>
          <span className="text-[11.5px] text-muted-foreground">
            10:30 to <span className="line-through">12:00</span> 12:30
          </span>
        </div>
        <YouSaid>My client call ran 30 minutes over, and I need to review a proposal before 3.</YouSaid>
      </div>
      <div className="mx-5 mb-5 rounded-xl border border-border px-4 py-3 text-[13px] text-muted-foreground">
        Ask anything&hellip;
      </div>
    </div>
  );
}
