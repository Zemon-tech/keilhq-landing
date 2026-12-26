import { ArrowRight, FileText } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { AUR_NEXT, AUR_PROGRESS, AUR_TITLE } from "./ai-reports-data";

/* Listing card version: static and sparse. A question becomes a short report. */
export function AiReportsCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className={`w-[calc(var(--spacing)*44)] shrink-0 border border-border bg-card px-4 py-4 ${R.xl}`}>
          <span className={`grid size-9 place-items-center rounded-lg bg-sky-400/15 text-sky-600 dark:text-sky-300`}>
            <FileText className="size-4.5" strokeWidth={1.8} />
          </span>
          <div className={`mt-3 font-semibold ${C[14]}`}>What changed?</div>
          <div className={`text-muted-foreground ${C[12]}`}>Last 7 days</div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className={`min-w-0 flex-1 border border-border bg-card px-5 py-5 ${R.xl}`}>
          <div className={`font-semibold ${C[14]}`}>{AUR_TITLE}</div>
          <span className={`mt-3 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2 py-0.5 text-emerald-600 dark:text-emerald-300 ${C[12]}`}>Progress</span>
          <div className={`mt-1.5 ${C[12]}`}>{AUR_PROGRESS[0]}</div>
          <span className={`mt-3 inline-block rounded-full border border-sky-400/30 bg-sky-400/15 px-2 py-0.5 text-sky-600 dark:text-sky-300 ${C[12]}`}>Next steps</span>
          <div className={`mt-1.5 ${C[12]}`}>{AUR_NEXT[0]}</div>
        </div>
      </div>
    </CardCanvas>
  );
}
