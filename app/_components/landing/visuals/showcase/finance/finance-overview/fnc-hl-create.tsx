import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FncHead, FncPaper, FncTag } from "./_parts";

/* Outcome 1: an invoice ready to bill */
export function FncHlCreate() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <FncHead left="New invoice" right="Ready to bill" />
      <div className="flex items-center gap-4 px-5 py-6">
        <div className="min-w-0 flex-1">
          <FncPaper className="-rotate-2" />
        </div>
        <div className="w-[120px] shrink-0 space-y-2">
          <div className="text-[11px] text-muted-foreground">Template</div>
          <div className="text-[13px] font-semibold text-foreground">Project milestone</div>
          <FncTag tone="draft">Draft</FncTag>
          <div className="pt-2 text-[11px] text-muted-foreground">Terms</div>
          <div className="text-[13px] font-medium text-foreground">Net 15</div>
        </div>
      </div>
    </div>
  );
}