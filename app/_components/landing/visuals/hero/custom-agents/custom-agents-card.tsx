import { ArrowRight, Bot, Globe } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { CAG_NAME, CAG_ROWS } from "./custom-agents.data";

/* Listing card version: static and sparse. An agent with one tool, and the sourced result it returns. */
export function CustomAgentsCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 items-center gap-5 px-8">
        <div className={`w-[calc(var(--spacing)*48)] shrink-0 border border-border bg-card px-4 py-4 ${R.xl}`}>
          <span className={`grid size-10 place-items-center bg-sky-400/15 text-sky-600 dark:text-sky-300 ${R.md}`}>
            <Bot className="size-5" strokeWidth={1.7} />
          </span>
          <div className={`mt-3 font-semibold ${C[14]}`}>{CAG_NAME}</div>
          <div className={`mt-2 inline-flex items-center gap-1.5 border border-sky-400/30 bg-sky-400/15 px-2 py-1 text-sky-600 dark:text-sky-300 ${R.md} ${C[12]}`}>
            <Globe className="size-3.5" strokeWidth={1.8} />
            Web search
          </div>
        </div>
        <ArrowRight className="size-7 shrink-0 text-muted-foreground" strokeWidth={1.6} />
        <div className={`min-w-0 flex-1 border border-border bg-card px-5 py-5 ${R.xl}`}>
          <div className={`font-semibold ${C[16]}`}>Pricing comparison</div>
          <ul className="mt-3 space-y-2.5">
            {CAG_ROWS.map((r) => (
              <li key={r.name} className={`flex justify-between gap-2 ${C[12]}`}>
                <span className="truncate">{r.name}</span>
                <span className="font-semibold">{r.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </CardCanvas>
  );
}
