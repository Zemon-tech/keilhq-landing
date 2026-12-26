import { FileSpreadsheet, FileText, Upload } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BsiHeader, BsiIconTile, BsiPill } from "./_parts";

/* Highlight 1: start with the statement you have */
export function BsiHlUpload() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[420px]`}>
      <BsiHeader title="Import statement" note="Main Ledger" />
      <div className="p-5">
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-foreground/25 bg-background/60 px-4 py-7">
          <span className="grid size-10 place-items-center rounded-lg bg-muted text-muted-foreground">
            <Upload className="size-5" strokeWidth={1.7} />
          </span>
          <div className="text-[13.5px] font-semibold text-foreground">Choose a statement file</div>
          <div className="text-[12.5px] text-muted-foreground">Downloaded from your bank</div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5 rounded-lg border border-border bg-background/60 px-3 py-2.5">
            <BsiIconTile tone="sky">
              <FileSpreadsheet className="size-4" strokeWidth={1.8} />
            </BsiIconTile>
            <div className="min-w-0">
              <div className="text-[13px] font-medium text-foreground">CSV</div>
              <div className="text-[11px] text-muted-foreground">Spreadsheet export</div>
            </div>
          </div>
          <div className="flex items-center gap-2.5 rounded-lg border border-border bg-background/60 px-3 py-2.5">
            <BsiIconTile tone="violet">
              <FileText className="size-4" strokeWidth={1.8} />
            </BsiIconTile>
            <div className="min-w-0">
              <div className="text-[13px] font-medium text-foreground">PDF</div>
              <div className="text-[11px] text-muted-foreground">Statement document</div>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <BsiPill tone="gray">Banking</BsiPill>
          <span className="rounded-md bg-foreground px-3.5 py-1.5 text-[12px] font-semibold text-background">Choose file</span>
        </div>
      </div>
    </div>
  );
}
