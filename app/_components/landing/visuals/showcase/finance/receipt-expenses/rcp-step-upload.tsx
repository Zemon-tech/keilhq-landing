import { Check, ChevronDown, ImageIcon } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* How it works 2: add the image to a finance book */
export function RcpStepUpload() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="border-b border-border px-5 py-3 text-[13.5px] font-semibold text-foreground">Add a receipt image</div>
      <div className="space-y-4 px-5 py-5">
        <div>
          <div className="text-[11px] text-muted-foreground">Image</div>
          <div className="mt-1.5 flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-2.5">
            <ImageIcon className="size-4 shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">office-supplies.jpg</span>
            <Check className="size-4 text-copper" strokeWidth={2.4} />
          </div>
        </div>
        <div>
          <div className="text-[11px] text-muted-foreground">Finance book</div>
          <div className="mt-1.5 flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5 text-[13px] text-foreground">
            Studio Co
            <ChevronDown className="size-4 text-muted-foreground" />
          </div>
        </div>
      </div>
      <div className="border-t border-border px-5 py-3">
        <span className="inline-block rounded-md bg-foreground px-3.5 py-1.5 text-[12px] font-semibold text-background">Review details</span>
      </div>
    </div>
  );
}
