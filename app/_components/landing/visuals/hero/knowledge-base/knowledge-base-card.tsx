import { ArrowRight } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { KBS_ANSWER, KBS_QUESTION, KBS_SOURCES } from "@/_components/landing/visuals/showcase/files-mail-clients/knowledge-base/data";

/* Listing card version: static and sparse. A question becomes an answer with sources. */
export function KnowledgeBaseCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 flex-col justify-center gap-4 px-8">
        <div className={`border border-border bg-card px-4 py-3 ${R.xl}`}>
          <div className={`font-semibold ${C[14]}`}>{KBS_QUESTION}</div>
        </div>
        <div className="flex items-start gap-4">
          <ArrowRight className="mt-4 size-6 shrink-0 text-muted-foreground" strokeWidth={1.6} />
          <div className={`min-w-0 flex-1 border border-border bg-card px-5 py-4 ${R.xl}`}>
            <p className={`leading-snug ${C[12]}`}>{KBS_ANSWER[0]}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {KBS_SOURCES.map((s) => (
                <span key={s.key} className={`inline-flex items-center gap-1.5 border px-2 py-1 ${s.tone} ${R.md} ${C[12]}`}>
                  <s.icon className="size-3" strokeWidth={1.8} />
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </CardCanvas>
  );
}