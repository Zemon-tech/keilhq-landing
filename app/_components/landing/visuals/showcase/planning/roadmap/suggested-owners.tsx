import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

/* What you get 2: suggested owners shown beside their current load */
export function SuggestedOwners() {
  const rows: { title: string; who: Member; load: string }[] = [
    { title: "Visual design", who: "Shashi", load: "2 tasks" },
    { title: "Contact page", who: "Harshit", load: "2 tasks" },
    { title: "Page copy", who: "Shivang", load: "1 task" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Suggested owners</span>
        <KeilAiTag />
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <span className="rounded-full border border-dashed border-copper/60 p-0.5">
              <Face name={r.who} className="size-6" />
            </span>
            <span className="w-14 shrink-0 text-right text-[11px] text-muted-foreground">{r.load}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
