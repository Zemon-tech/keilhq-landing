import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { CuView, CU_VIEW } from "./_parts";

export function CuCounts() {
  const rows: { v: CuView; n: number; note: string }[] = [
    { v: "important", n: 3, note: "From clients" },
    { v: "newsletters", n: 12, note: "To read later" },
    { v: "notifications", n: 6, note: "From your tools" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">This week</span>
        <KeilAiTag />
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => {
          const { label, Icon, tone } = CU_VIEW[r.v];
          return (
            <div key={r.v} className="flex items-center gap-3 px-4 py-3.5">
              <Icon className={`size-4 shrink-0 ${tone}`} />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-medium text-foreground">{label}</div>
                <div className="text-[11.5px] text-muted-foreground">{r.note}</div>
              </div>
              <span className="font-display text-[22px] font-semibold text-foreground">{r.n}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
