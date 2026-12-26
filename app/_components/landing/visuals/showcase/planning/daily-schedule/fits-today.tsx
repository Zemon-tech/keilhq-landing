import { CheckCircle2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";

/* Outcome 3: what still fits today and what can move */
export function FitsToday() {
  const fits = ["Review the Acme proposal", "Design review", "Write the blog draft"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Still fits today</span>
        <span className="text-[11.5px] text-muted-foreground">3 of 4</span>
      </div>
      <div className="space-y-2.5 px-4 py-3.5">
        {fits.map((f) => (
          <div key={f} className="flex items-center gap-2.5 text-[13.5px] text-foreground">
            <CheckCircle2 className="size-4 shrink-0 text-copper" />
            <span className="truncate">{f}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-border px-4 py-3.5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Can move</div>
        <div className="mt-2.5 flex items-center gap-2.5 text-[13.5px] text-foreground">
          <StatusIcon state="todo" />
          <span className="min-w-0 flex-1 truncate">Update the roadmap</span>
          <span className="text-[11.5px] text-muted-foreground">Wed 10</span>
        </div>
      </div>
    </div>
  );
}
