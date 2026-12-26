import { ArrowRight, Bug } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { STK_NEW, STK_TASK, STK_TONE } from "@/_components/landing/visuals/showcase/files-mail-clients/support-tickets/data";

/* Listing card version: static and sparse. A ticket links to a bug task, then is resolved. */
export function SupportTicketsCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 flex-col justify-center gap-5 px-8">
        <div className="flex items-center gap-5">
          <div className={`min-w-0 flex-1 border border-border bg-card px-4 py-4 ${R.xl}`}>
            <div className={`text-muted-foreground ${C[12]}`}>{STK_NEW.id} &middot; {STK_NEW.customer}</div>
            <div className={`mt-1.5 font-semibold ${C[14]}`}>{STK_NEW.subject}</div>
            <span className={`mt-3 inline-flex rounded-full border px-2.5 py-0.5 font-medium ${C[12]} ${STK_TONE["In progress"]}`}>In progress</span>
          </div>
          <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
          <div className={`flex w-[calc(var(--spacing)*52)] shrink-0 items-center gap-3 border border-border bg-card px-4 py-4 ${R.xl}`}>
            <span className={`grid size-9 shrink-0 place-items-center bg-rose-400/15 text-rose-600 dark:text-rose-300 ${R.md}`}>
              <Bug className="size-5" strokeWidth={1.7} />
            </span>
            <div className="min-w-0">
              <div className={`font-semibold ${C[14]}`}>Bug task</div>
              <div className={`text-muted-foreground ${C[12]}`}>{STK_TASK.issue}</div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`rounded-full border px-3 py-1 font-medium ${C[12]} ${STK_TONE.Resolved}`}>Resolved</span>
          <span className={`text-muted-foreground ${C[12]}`}>Reply sent to the customer</span>
        </div>
      </div>
    </CardCanvas>
  );
}