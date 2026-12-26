import { FolderKanban, UserRound } from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";

/* Listing card version: static and sparse. A project budget and a teammate budget, each with what is left. */
function Row({ name, sub, left, pct, tone, Icon }: { name: string; sub: string; left: string; pct: number; tone: string; Icon: typeof FolderKanban }) {
  return (
    <div className={`border border-border bg-card px-5 py-4 ${R.xl}`}>
      <div className="flex items-center gap-4">
        <span className={`grid size-10 shrink-0 place-items-center ${tone} ${R.lg}`}>
          <Icon className="size-5" strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <div className={`truncate font-semibold ${C[16]}`}>{name}</div>
          <div className={`truncate text-muted-foreground ${C[12]}`}>{sub}</div>
        </div>
        <div className="shrink-0 text-right">
          <div className={`font-semibold ${C[18]}`}>{left}</div>
          <div className={`text-muted-foreground ${C[12]}`}>left</div>
        </div>
      </div>
      <span className="mt-3 block h-2 w-full overflow-hidden rounded-full bg-muted">
        <span className="block h-full rounded-full bg-sky-500/70" style={{ width: `${pct}%` }} />
      </span>
    </div>
  );
}

export function TeamBudgetsCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 flex-col justify-center gap-4 px-10">
        <Row name="Website redesign" sub={"Project \u00b7 \u20b91,50,000"} left={"\u20b983,500"} pct={44} Icon={FolderKanban} tone="bg-sky-400/15 text-sky-600 dark:text-sky-300" />
        <Row name="Saanvi" sub={"Travel \u00b7 \u20b940,000"} left={"\u20b921,500"} pct={46} Icon={UserRound} tone="bg-violet-400/15 text-violet-600 dark:text-violet-300" />
      </div>
    </CardCanvas>
  );
}
