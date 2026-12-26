import { FileText } from "lucide-react";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { BS_DOC } from "./_parts";

/* What you get 4 (wide panel, no chrome): the decision, the reason and the next step */
export function BsDecisionRecord() {
  return (
    <div className="w-full max-w-[520px] rounded-xl border border-border bg-card px-5 py-5">
      <div className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
        <FileText className="size-3.5 text-sky-500" />
        {BS_DOC} &middot; Decided Fri 5 June
      </div>
      <div className="mt-4 space-y-3.5 text-[13.5px] leading-[1.5]">
        <div>
          <div className="font-semibold text-foreground">What we chose</div>
          <div className="mt-0.5 text-foreground/90">A referral link for each sign-up.</div>
        </div>
        <div>
          <div className="font-semibold text-foreground">Why</div>
          <div className="mt-0.5 text-foreground/90">It worked in the last launch and needs no ad spend.</div>
        </div>
        <div>
          <div className="font-semibold text-foreground">What we&rsquo;ll try next</div>
          <div className="mt-1.5 flex items-center gap-2.5">
            <StatusIcon state="todo" />
            <span className="text-foreground/90">Build the referral link</span>
            <Face name="Harshit" className="size-5" />
          </div>
        </div>
      </div>
    </div>
  );
}
