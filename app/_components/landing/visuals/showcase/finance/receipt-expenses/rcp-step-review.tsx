import { Pencil } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { RcpPaper } from "./_parts";

/* How it works 3: check the details and fix anything that is off */
export function RcpStepReview() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[500px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Check the details</span>
        <span className="text-[11.5px] text-muted-foreground">Edit anything before saving</span>
      </div>
      <div className="flex gap-4 p-5">
        <RcpPaper className="w-[130px] shrink-0 self-start" lines={[["Notebooks x4", "600"]]} />
        <div className="min-w-0 flex-1 space-y-2.5">
          {[
            ["Vendor", "Stationery shop"],
            ["Date", "9 Apr 2026"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-border bg-background/60 px-3 py-2">
              <div className="text-[10px] text-muted-foreground">{k}</div>
              <div className="text-[13px] text-foreground">{v}</div>
            </div>
          ))}
          <div className="rounded-lg border border-foreground/40 bg-background px-3 py-2">
            <div className="flex items-center justify-between text-[10px] text-muted-foreground">
              Total
              <Pencil className="size-3" />
            </div>
            <div className="text-[13px] text-foreground">
              {"\u20b9"}1,250<span className="ml-px inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-foreground" />
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border px-5 py-3">
        <span className="inline-block rounded-md bg-foreground px-3.5 py-1.5 text-[12px] font-semibold text-background">Save expense</span>
      </div>
    </div>
  );
}
