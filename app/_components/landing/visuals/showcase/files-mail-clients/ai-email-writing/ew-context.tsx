import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { EW_SOURCES } from "./_parts";

/* Highlight 2: the details already pulled in from the workspace */
export function EwContext() {
  const notes = ["2 tasks shipped this week", "Maya asked about the pricing link", "First draft due Friday"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Pulled in for this draft</span>
        <KeilAiTag />
      </div>
      <div className="divide-y divide-border">
        {EW_SOURCES.map((s, i) => (
          <div key={s.name} className="flex items-center gap-3 px-4 py-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border bg-muted/60 text-muted-foreground">
              <s.Icon className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-foreground">{s.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{notes[i]}</div>
            </div>
            <span className="text-[11px] text-muted-foreground">{s.kind}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
