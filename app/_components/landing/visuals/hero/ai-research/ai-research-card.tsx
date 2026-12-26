import { ArrowRight, FileText } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { AIR_DOC, AIR_TASKS } from "@/_components/landing/visuals/showcase/project-work/ai-research/data";

/* Listing card version: static and sparse. A chat message becomes a document and tasks. */
export function AiResearchCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className={`w-[calc(var(--spacing)*44)] shrink-0 border border-border bg-muted px-4 py-4 ${R.xl}`}>
          <div className={`leading-snug ${C[14]}`}>Create a plan and tasks for the launch</div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className={`min-w-0 flex-1 border border-border bg-card px-4 py-4 ${R.xl}`}>
          <div className="flex items-center gap-2.5">
            <span className={`grid size-9 shrink-0 place-items-center bg-sky-400/15 text-sky-600 dark:text-sky-300 ${R.md}`}>
              <FileText className="size-4.5" strokeWidth={1.7} />
            </span>
            <span className={`truncate font-semibold ${C[14]}`}>{AIR_DOC.title}</span>
          </div>
          <ul className="mt-3 space-y-2.5 border-t border-border pt-3">
            {AIR_TASKS.map((t) => (
              <li key={t.id} className={`flex items-center gap-2.5 ${C[12]}`}>
                <Face name={t.owner} className="size-6" />
                <span className="min-w-0 flex-1 truncate">{t.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </CardCanvas>
  );
}
