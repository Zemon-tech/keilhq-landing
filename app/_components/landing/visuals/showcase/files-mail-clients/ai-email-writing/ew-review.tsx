import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { EW_SOURCES, EwDraft, EwToneTag } from "./_parts";

/* How it works 3: review the draft, with each fact tied to its source */
export function EwReview() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[500px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Draft reply</span>
        <EwToneTag />
      </div>
      <EwDraft className="px-5 py-4" />
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border px-5 py-3">
        {EW_SOURCES.map((s) => (
          <span key={s.n} className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
            <span className="grid size-4 place-items-center rounded-full bg-sky-400/15 text-[9px] font-semibold text-sky-600 dark:text-sky-300">{s.n}</span>
            {s.name}
          </span>
        ))}
      </div>
    </div>
  );
}
