import { Newspaper } from "lucide-react";

export function CuReadingWide() {
  const groups: { name: string; rows: { from: string; subject: string }[] }[] = [
    {
      name: "This week",
      rows: [
        { from: "Weekly Digest", subject: "Five launch ideas worth stealing" },
        { from: "Product Hunt", subject: "Today\u2019s top products" },
        { from: "The Hustle", subject: "Why small teams ship faster" },
      ],
    },
    { name: "Earlier", rows: [{ from: "Weekly Digest", subject: "How three teams cut meetings" }] },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <Newspaper className="size-4 text-violet-400" />
        <span className="font-display text-[15px] font-semibold text-foreground">Newsletters</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">12 to read</span>
      </div>
      <div className="space-y-3">
        {groups.map((g) => (
          <div key={g.name}>
            <div className="px-1 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{g.name}</div>
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {g.rows.map((r) => (
                <div key={r.subject} className="flex items-center gap-3 px-4 py-2.5">
                  <span className="size-1.5 shrink-0 rounded-full bg-violet-400/70" />
                  <span className="w-28 shrink-0 truncate text-[12.5px] font-medium text-foreground">{r.from}</span>
                  <span className="min-w-0 flex-1 truncate text-[12.5px] text-muted-foreground">{r.subject}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
