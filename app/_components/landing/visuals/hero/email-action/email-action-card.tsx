import { ArrowRight, CalendarDays, CheckSquare, FileText, Mail } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { ETA_DOC, ETA_EVENT, ETA_MAIL, ETA_TASK } from "@/_components/landing/visuals/showcase/files-mail-clients/email-to-action/data";

/* Listing card version: static and sparse. One email becomes a task, an event and a document. */
export function EmailActionCard() {
  const rows = [
    { icon: CheckSquare, tile: "bg-sky-400/15 text-sky-600 dark:text-sky-300", label: ETA_TASK.title, sub: `Due ${ETA_TASK.due}` },
    { icon: CalendarDays, tile: "bg-amber-400/15 text-amber-600 dark:text-amber-300", label: ETA_EVENT.title, sub: `${ETA_EVENT.day}, 3:30 pm` },
    { icon: FileText, tile: "bg-violet-400/15 text-violet-600 dark:text-violet-300", label: ETA_DOC.title, sub: "Decision saved" },
  ];
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className={`w-[calc(var(--spacing)*40)] shrink-0 border border-border bg-card px-4 py-4 ${R.xl}`}>
          <span className="grid size-9 place-items-center rounded-full bg-muted text-muted-foreground">
            <Mail className="size-4.5" strokeWidth={1.7} />
          </span>
          <div className={`mt-3 font-semibold ${C[14]}`}>{ETA_MAIL.from}</div>
          <div className={`mt-0.5 text-muted-foreground ${C[12]}`}>{ETA_MAIL.org}</div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className="min-w-0 flex-1 space-y-3">
          {rows.map((r) => (
            <div key={r.label} className={`flex items-center gap-3 border border-border bg-card px-3.5 py-3 ${R.xl}`}>
              <span className={`grid size-9 shrink-0 place-items-center ${R.lg} ${r.tile}`}>
                <r.icon className="size-4.5" strokeWidth={1.7} />
              </span>
              <div className="min-w-0 flex-1">
                <div className={`truncate font-semibold ${C[12]}`}>{r.label}</div>
                <div className={`truncate text-muted-foreground ${C[12]}`}>{r.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CardCanvas>
  );
}
