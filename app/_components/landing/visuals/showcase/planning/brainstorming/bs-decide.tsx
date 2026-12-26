import { CheckCircle2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { BsDocHeader, BsPeople } from "./_parts";

/* How it works 4: the decision and next step, in the same doc */
export function BsDecide() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <BsDocHeader right={<BsPeople />} />
      <div className="space-y-4 px-6 py-5">
        <div>
          <div className="text-[14px] font-semibold text-foreground">Decision</div>
          <div className="mt-2 flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-copper" />
            <span className="text-[13.5px] leading-[1.5] text-foreground">Try the referral link in launch week.</span>
          </div>
        </div>
        <div>
          <div className="text-[14px] font-semibold text-foreground">Next step</div>
          <div className="mt-2 flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-2.5">
            <StatusIcon state="todo" />
            <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">Build the referral link</span>
            <Face name="Harshit" className="size-5" />
            <span className="text-[11px] text-muted-foreground">Fri 12</span>
          </div>
        </div>
      </div>
    </div>
  );
}
