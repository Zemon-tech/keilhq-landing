import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { DayKind, DAY_TONE } from "./_parts";

/* What you get 3: the day before and after the change */
export function BeforeAfterDay() {
  const cols: { label: string; items: { title: string; kind: DayKind }[] }[] = [
    { label: "Before", items: [{ title: "Call", kind: "meeting" }, { title: "Blog draft", kind: "task" }, { title: "Roadmap", kind: "task" }] },
    { label: "After", items: [{ title: "Call", kind: "meeting" }, { title: "Proposal", kind: "urgent" }, { title: "Blog draft", kind: "task" }] },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">This afternoon</span>
        <KeilAiTag label="Revised" />
      </div>
      <div className="grid grid-cols-2 gap-3 px-4 py-4">
        {cols.map((c) => (
          <div key={c.label}>
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{c.label}</div>
            <div className="mt-2.5 space-y-2">
              {c.items.map((it) => (
                <div key={it.title} className={`truncate rounded-md border px-2.5 py-2 text-[12.5px] font-medium text-foreground ${DAY_TONE[it.kind]}`}>
                  {it.title}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
