import { ArrowRight, FileText, Sparkles } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { INT_FORMAT, INT_SKILL } from "@/_components/landing/visuals/showcase/project-work/intelligence/data";

/* Listing card version: static and sparse. A saved skill is used in chat. */
export function IntelligenceCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className={`w-[calc(var(--spacing)*50)] shrink-0 border border-border bg-card px-4 py-4 ${R.xl}`}>
          <span className={`grid size-9 place-items-center bg-rose-400/15 text-rose-600 dark:text-rose-300 ${R.md}`}>
            <FileText className="size-4.5" strokeWidth={1.7} />
          </span>
          <div className={`mt-3 font-semibold ${C[14]}`}>{INT_SKILL}</div>
          <div className={`text-muted-foreground ${C[12]}`}>Shared skill</div>
          <div className="mt-3 flex -space-x-1.5">
            <Face name="Shashi" className="size-5 ring-2 ring-card" />
            <Face name="Harshit" className="size-5 ring-2 ring-card" />
            <Face name="Saanvi" className="size-5 ring-2 ring-card" />
          </div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className={`min-w-0 flex-1 border border-border bg-card px-5 py-5 ${R.xl}`}>
          <div className={`flex items-center gap-2 font-semibold ${C[14]}`}>
            <Sparkles className="size-4 text-muted-foreground" strokeWidth={1.8} />
            In chat
          </div>
          <div className={`mt-3 inline-block border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-sky-600 dark:text-sky-300 ${R.md} ${C[12]}`}>
            @{INT_SKILL}
          </div>
          <ul className="mt-3 space-y-2">
            {INT_FORMAT.slice(0, 3).map((p) => (
              <li key={p} className={`text-muted-foreground ${C[12]}`}>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </CardCanvas>
  );
}
