import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { DriveMark, FileRow, FolderHeader } from "./_parts";

export function FmDriveLinked() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <FolderHeader path={["Files", "Sales"]} right={<DriveMark />} />
      <div className="divide-y divide-border">
        <FileRow type="xls" name="Q2 budget.xlsx" meta="Linked from Google Drive" drive />
        <FileRow type="doc" name="Acme contract.docx" meta="Linked from Google Drive" drive />
        <FileRow type="ppt" name="Acme pitch v3.pptx" meta="Uploaded · 4.2 MB" />
      </div>
      <div className="px-4 py-3 text-[11.5px] text-muted-foreground">Linked files stay in Drive. No extra copy.</div>
    </div>
  );
}
