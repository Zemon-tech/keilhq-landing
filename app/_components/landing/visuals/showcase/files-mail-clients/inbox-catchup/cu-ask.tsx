import { CheckCircle2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

export function CuAsk() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Mailbox</span>
      </div>
      <div className="space-y-4 px-5 py-5">
        <div className="ml-auto max-w-[88%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
          What did I miss this week? Flag anything I should reply to.
        </div>
        <div>
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <CheckCircle2 className="size-3.5 text-copper" />
            Read 21 new emails
          </div>
          <p className="mt-2.5 text-[13.5px] leading-[1.55] text-foreground">
            3 are from clients and 2 may need a reply. The other 18 are newsletters and notifications.
          </p>
        </div>
      </div>
      <div className="mx-5 mb-5 rounded-xl border border-border px-4 py-3 text-[13px] text-muted-foreground">Ask anything&hellip;</div>
    </div>
  );
}
