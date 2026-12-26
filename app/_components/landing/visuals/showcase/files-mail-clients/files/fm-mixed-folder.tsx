import { FileText } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FileRow, FolderHeader } from "./_parts";

export function FmMixedFolder() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <FolderHeader path={["Files", "Acme launch"]} />
      <div className="divide-y divide-border">
        <div className="flex items-center gap-3 px-4 py-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
            <FileText className="size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-foreground">Acme launch ideas</div>
            <div className="text-[11px] text-muted-foreground">KeilHQ doc</div>
          </div>
        </div>
        <FileRow type="pdf" name="Brand guidelines.pdf" meta="Uploaded" />
        <FileRow type="mp4" name="Launch teaser.mp4" meta="Uploaded" />
      </div>
    </div>
  );
}
