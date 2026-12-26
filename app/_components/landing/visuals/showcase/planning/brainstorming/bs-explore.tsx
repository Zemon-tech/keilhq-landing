import { CheckCircle2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BS_DOC } from "./_parts";

/* How it works 3: ask Keil AI for more options from workspace docs */
export function BsExplore() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">{BS_DOC}</span>
      </div>
      <div className="space-y-4 px-5 py-5">
        <div className="ml-auto max-w-[88%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
          Suggest two more ideas. Use our past launch notes.
        </div>
        <div>
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <CheckCircle2 className="size-3.5 text-copper" />
            Read Q1 launch retro and Customer interviews
          </div>
          <div className="mt-3 space-y-2">
            {["Add a referral link for each sign-up", "Ask 10 past users for a short quote"].map((t) => (
              <div key={t} className="flex items-center gap-3 rounded-xl border border-orange-400/50 px-3.5 py-2.5">
                <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{t}</span>
                <span className="rounded-md bg-foreground px-2 py-0.5 text-[11px] font-semibold text-background">Add</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
