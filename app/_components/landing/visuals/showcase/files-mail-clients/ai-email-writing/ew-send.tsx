import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { EwDraft } from "./_parts";

/* How it works 4: last edits, then send from KeilHQ */
export function EwSend() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[500px]`}>
      <div className="space-y-2 border-b border-border px-5 py-3 text-[12.5px]">
        <div className="flex gap-3">
          <span className="w-12 text-muted-foreground">To</span>
          <span className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-medium text-foreground">Maya Lopez</span>
        </div>
        <div className="flex gap-3">
          <span className="w-12 text-muted-foreground">Subject</span>
          <span className="text-foreground">Re: Homepage feedback</span>
        </div>
      </div>
      <EwDraft facts={false} className="px-5 py-4" />
      <div className="flex items-center gap-2 border-t border-border px-5 py-3">
        <span className="rounded-md bg-foreground px-3.5 py-1.5 text-[12px] font-semibold text-background">Send</span>
        <span className="rounded-md border border-border px-3 py-1.5 text-[12px] text-muted-foreground">Save draft</span>
      </div>
    </div>
  );
}
