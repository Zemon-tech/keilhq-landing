import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { DriveMark, FileRow } from "./_parts";

export function FmDriveSources() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <DriveMark />
        <span className="text-[13.5px] font-semibold text-foreground">From Google Drive</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">3 linked</span>
      </div>
      <div className="divide-y divide-border">
        <FileRow type="xls" name="Q2 budget.xlsx" meta="Finance" drive />
        <FileRow type="doc" name="Acme contract.docx" meta="Sales" drive />
        <FileRow type="ppt" name="Board update.pptx" meta="Decks" drive />
      </div>
    </div>
  );
}
