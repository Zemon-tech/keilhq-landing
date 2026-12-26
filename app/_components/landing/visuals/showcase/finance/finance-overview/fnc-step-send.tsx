import { FileText } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FncField, FncHead } from "./_parts";

/* Step 2: review and email the PDF */
export function FncStepSend() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <FncHead left="Send invoice" right="INV-0042" />
      <div className="space-y-3 px-4 py-4">
        <FncField label="To" value="accounts@acmelabs.in" />
        <FncField label="Subject" value="Invoice INV-0042 from Studio Co" />
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-md border border-rose-400/30 bg-rose-400/15 text-rose-600 dark:text-rose-300">
            <FileText className="size-4" />
          </span>
          <span className="flex-1 text-[13px] font-medium text-foreground">INV-0042.pdf</span>
          <span className="text-[11.5px] text-muted-foreground">PDF</span>
        </div>
        <div className="flex justify-end">
          <span className="rounded-md bg-foreground px-3.5 py-1.5 text-[12.5px] font-semibold text-background">Send invoice</span>
        </div>
      </div>
    </div>
  );
}