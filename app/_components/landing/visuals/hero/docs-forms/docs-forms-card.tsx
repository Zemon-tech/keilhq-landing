import { ArrowRight, Eye, FileText } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";

/* Listing card version: static and sparse. A shared page turns into views and feedback. */
export function DocsFormsCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className={`min-w-0 flex-1 border border-border bg-card px-5 py-5 ${R.xl}`}>
          <FileText className="size-5 text-muted-foreground" strokeWidth={1.6} />
          <div className={`mt-3 font-semibold ${C[16]}`}>Onboarding revamp spec</div>
          <div className="mt-3 space-y-2">
            <div className="h-1.5 w-full rounded-full bg-muted" />
            <div className="h-1.5 w-5/6 rounded-full bg-muted" />
            <div className="h-1.5 w-2/3 rounded-full bg-muted" />
          </div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className="flex w-[calc(var(--spacing)*52)] shrink-0 flex-col gap-3">
          <div className={`border border-border bg-card px-4 py-3.5 ${R.xl}`}>
            <div className={`flex items-center gap-1.5 text-muted-foreground ${C[12]}`}>
              <Eye className="size-4" strokeWidth={1.7} />
              Views
            </div>
            <div className={`mt-1 font-semibold ${C[18]}`}>24</div>
          </div>
          <div className={`border border-border bg-card px-4 py-3.5 ${R.xl}`}>
            <div className={`text-muted-foreground ${C[12]}`}>Feedback</div>
            <div className={`mt-1 font-semibold ${C[18]}`}>3 new</div>
          </div>
        </div>
      </div>
    </CardCanvas>
  );
}
