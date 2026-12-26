import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { SenderRow } from "./_parts";

export function CuReviewFirst() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Review first</span>
        <KeilAiTag />
      </div>
      <div className="divide-y divide-border">
        <SenderRow flag from="Maya Lopez" subject="Asks to move the pricing link" />
        <SenderRow flag from="Ravi Menon" subject="Question about the November invoice" />
        <SenderRow from="Dana Reed" subject="Kickoff notes. No reply needed." tone="text-muted-foreground" />
      </div>
    </div>
  );
}
