import { Inbox, Plus } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { CuView, CU_VIEW } from "./_parts";

export function CuCreateView() {
  const views: CuView[] = ["important", "newsletters", "notifications"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Views</span>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1 text-[11.5px] font-semibold text-background">
          <Plus className="size-3" strokeWidth={2.6} />
          New view
        </span>
      </div>
      <div className="space-y-1 p-3">
        {views.map((v) => {
          const { label, Icon, tone } = CU_VIEW[v];
          return (
            <div key={v} className="flex items-center gap-3 rounded-lg px-3 py-2.5">
              <Icon className={`size-4 shrink-0 ${tone}`} />
              <span className="text-[13.5px] font-medium text-foreground">{label}</span>
            </div>
          );
        })}
        <div className="flex items-center gap-3 rounded-lg border border-foreground/30 bg-background/60 px-3 py-2.5">
          <Inbox className="size-4 shrink-0 text-rose-400" />
          <span className="text-[13.5px] text-foreground">Clients</span>
          <span className="h-4 w-0.5 bg-foreground" />
        </div>
      </div>
    </div>
  );
}
