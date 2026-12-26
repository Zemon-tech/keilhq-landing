import { FileText, Mail } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FncHead, FncTag } from "./_parts";

/* Outcome 2: the invoice leaves from the workspace */
export function FncHlSend() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <FncHead left="INV-0042" right="Acme Labs" />
      <div className="space-y-4 px-5 py-6">
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3.5 py-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md border border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300">
            <Mail className="size-4.5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-semibold text-foreground">Emailed to the client</div>
            <div className="truncate text-[11.5px] text-muted-foreground">accounts@acmelabs.in</div>
          </div>
          <FncTag tone="sent">Sent</FncTag>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3.5 py-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md border border-rose-400/30 bg-rose-400/15 text-rose-600 dark:text-rose-300">
            <FileText className="size-4.5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-semibold text-foreground">INV-0042.pdf</div>
            <div className="text-[11.5px] text-muted-foreground">PDF invoice attached</div>
          </div>
          <span className="text-[13px] font-semibold text-foreground">{"\u20b9"}1,20,000</span>
        </div>
      </div>
    </div>
  );
}