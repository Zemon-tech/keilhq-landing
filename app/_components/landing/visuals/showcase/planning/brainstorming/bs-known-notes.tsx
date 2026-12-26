import { FileText } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* Outcome 2: AI that already knows the workspace notes */
export function BsKnownNotes() {
  const sources = ["Q1 launch retro", "Pricing research", "Customer interviews"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="text-[11.5px] text-muted-foreground">Read 3 docs</span>
      </div>
      <div className="px-4 py-3.5">
        <p className="text-[13.5px] leading-[1.55] text-foreground">
          Your retro says referrals worked in the last launch. Try a referral link for each sign-up.
        </p>
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {sources.map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2 py-1 text-[11px] text-muted-foreground">
              <FileText className="size-3" />
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
