import { ArrowUp } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FileRow, FolderHeader } from "./_parts";

export function FmUpload() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <FolderHeader path={["Files", "Acme launch"]} />
      <div className="m-4 grid place-items-center gap-1.5 rounded-xl border border-dashed border-border py-6 text-center">
        <ArrowUp className="size-5 text-muted-foreground" />
        <span className="text-[13px] font-medium text-foreground">Drop files to upload</span>
        <span className="text-[11.5px] text-muted-foreground">Documents, PDFs, presentations and images</span>
      </div>
      <div className="divide-y divide-border border-t border-border">
        <FileRow type="pdf" name="Brand guidelines.pdf" meta="Uploaded · 2.1 MB" />
        <FileRow type="png" name="Homepage mock.png" meta="Uploaded · 860 KB" />
      </div>
    </div>
  );
}
