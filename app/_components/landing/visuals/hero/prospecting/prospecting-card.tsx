import { ArrowDown, Sparkles } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { PR_LEADS, PR_TONE, initials } from "@/_components/landing/visuals/showcase/sales/prospecting/data";

/* Listing card version: static and sparse. A description becomes a short list of leads. */
export function ProspectingCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 flex-col justify-center gap-4 px-10">
        <div className={`flex items-center gap-3 border border-border bg-card px-5 py-4 ${R.xl}`}>
          <Sparkles className="size-4 shrink-0 text-muted-foreground" />
          <span className={`truncate ${C[14]}`}>Founders of B2B software companies in India</span>
        </div>
        <ArrowDown className="mx-auto size-5 text-muted-foreground" strokeWidth={1.6} />
        <div className="space-y-2.5">
          {PR_LEADS.slice(0, 3).map((l) => (
            <div key={l.name} className={`flex items-center gap-3 border border-border bg-card px-4 py-3 ${R.lg}`}>
              <span className={`grid size-8 shrink-0 place-items-center font-semibold ${R.md} ${C[12]} ${PR_TONE[l.tone]}`}>{initials(l.name)}</span>
              <div className="min-w-0 flex-1">
                <div className={`truncate font-semibold ${C[14]}`}>{l.name}</div>
                <div className={`truncate text-muted-foreground ${C[12]}`}>{l.person}, {l.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CardCanvas>
  );
}
