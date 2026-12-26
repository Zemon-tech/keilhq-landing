import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* How it works 1: tell Keil AI what the email needs to do */
export function EwAsk() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Mailbox</span>
      </div>
      <div className="space-y-4 px-5 py-5">
        <div className="rounded-xl border border-border bg-background/60 px-3.5 py-2.5">
          <div className="text-[11px] text-muted-foreground">Replying to</div>
          <div className="mt-0.5 text-[13px] font-medium text-foreground">Maya Lopez &middot; Homepage feedback</div>
        </div>
        <div className="ml-auto max-w-[88%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
          Reply to Maya with a short update on what shipped this week.
        </div>
      </div>
      <div className="mx-5 mb-5 flex items-center gap-3 rounded-xl border border-border px-4 py-3">
        <span className="flex-1 text-[13px] text-muted-foreground">Ask anything&hellip;</span>
      </div>
    </div>
  );
}
