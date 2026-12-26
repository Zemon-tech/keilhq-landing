import { Check, ChevronDown, FileSpreadsheet } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BSI_FILE, BsiHeader, BsiIconTile } from "./_parts";

/* How it works 1: open Banking in the right book and choose the file */
export function BsiStepUpload() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <BsiHeader title="Banking" note="Import statement" />
      <div className="space-y-4 p-5">
        <div>
          <div className="mb-1.5 text-[11.5px] text-muted-foreground">Finance book</div>
          <div className="flex items-center justify-between rounded-lg border border-border bg-background/60 px-3 py-2.5 text-[13px] text-foreground">
            Main Ledger
            <ChevronDown className="size-4 text-muted-foreground" />
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-[11.5px] text-muted-foreground">Statement file</div>
          <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
            <BsiIconTile tone="sky">
              <FileSpreadsheet className="size-4" strokeWidth={1.8} />
            </BsiIconTile>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-foreground">{BSI_FILE}</div>
              <div className="text-[11.5px] text-muted-foreground">CSV &middot; 5 lines</div>
            </div>
            <Check className="size-4 shrink-0 text-emerald-500" strokeWidth={2.4} />
          </div>
        </div>
        <span className="inline-block rounded-md bg-foreground px-3.5 py-1.5 text-[12px] font-semibold text-background">Upload</span>
      </div>
    </div>
  );
}
