import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { CuView, CU_VIEW } from "./_parts";

export function CuRoutes() {
  const routes: { to: CuView; senders: string[] }[] = [
    { to: "important", senders: ["Maya Lopez", "Ravi Menon"] },
    { to: "newsletters", senders: ["Weekly Digest", "The Hustle"] },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="border-b border-border px-4 py-3 text-[13.5px] font-semibold text-foreground">Where mail goes</div>
      <div className="space-y-3 p-4">
        {routes.map((r) => {
          const { label, Icon, tone } = CU_VIEW[r.to];
          return (
            <div key={r.to} className="rounded-xl border border-border bg-background/60 p-3.5">
              <div className="flex items-center gap-2 text-[12.5px] font-semibold text-foreground">
                <Icon className={`size-3.5 ${tone}`} />
                {label}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {r.senders.map((s) => (
                  <span key={s} className="rounded-md border border-border px-2 py-0.5 text-[11.5px] text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
