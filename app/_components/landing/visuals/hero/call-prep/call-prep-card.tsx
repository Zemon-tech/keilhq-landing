import { ArrowRight } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { CP_LEAD, CP_POINTS } from "@/_components/landing/visuals/showcase/sales/call-prep/data";

/* Listing card version: static and sparse. A lead and a call become a short brief. */
export function CallPrepCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className={`w-[calc(var(--spacing)*44)] shrink-0 border border-border bg-card px-4 py-4 ${R.xl}`}>
          <span className={`grid size-9 place-items-center rounded-full border border-border bg-muted font-semibold text-muted-foreground ${C[12]}`}>AR</span>
          <div className={`mt-3 font-semibold ${C[14]}`}>{CP_LEAD.person}</div>
          <div className={`text-muted-foreground ${C[12]}`}>Call at 3 pm</div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className={`min-w-0 flex-1 border border-border bg-card px-5 py-5 ${R.xl}`}>
          <div className={`font-semibold ${C[16]}`}>Talking points</div>
          <ul className="mt-3 space-y-2.5">
            {CP_POINTS.map((p, i) => (
              <li key={p} className={`flex gap-2.5 ${C[12]}`}>
                <span className="mt-px font-semibold text-muted-foreground">{i + 1}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </CardCanvas>
  );
}
