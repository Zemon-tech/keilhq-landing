import { CheckCircle2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BsDocHeader, BsPeople } from "./_parts";

/* Outcome 3: the idea the team agreed to try */
export function BsAgreed() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <BsDocHeader />
      <div className="px-4 py-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Decision</div>
        <div className="mt-2 flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-copper" />
          <span className="text-[14px] font-medium leading-[1.45] text-foreground">Try the referral link in launch week</span>
        </div>
        <div className="mt-4 flex items-center gap-2 text-[12px] text-muted-foreground">
          <span>Agreed by</span>
          <BsPeople />
        </div>
      </div>
    </div>
  );
}
