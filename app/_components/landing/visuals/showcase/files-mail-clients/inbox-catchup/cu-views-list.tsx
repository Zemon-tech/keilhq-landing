import { Plus } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { CuView, CU_VIEW } from "./_parts";

export function CuViewsList() {
  const rows: { v: CuView; n: number }[] = [
    { v: "important", n: 3 },
    { v: "clients", n: 5 },
    { v: "newsletters", n: 12 },
    { v: "conversations", n: 4 },
    { v: "notifications", n: 6 },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Views</span>
        <Plus className="size-3.5 text-muted-foreground" />
      </div>
      <div className="space-y-0.5 p-2.5">
        {rows.map((r, i) => {
          const { label, Icon, tone } = CU_VIEW[r.v];
          return (
            <div
              key={r.v}
              className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 ${i === 0 ? "border-border bg-muted" : "border-transparent"}`}
            >
              <Icon className={`size-4 shrink-0 ${tone}`} />
              <span className="flex-1 text-[13.5px] text-foreground">{label}</span>
              <span className="text-[11.5px] text-muted-foreground">{r.n}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
