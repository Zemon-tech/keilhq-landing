import { Link2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FileTile, DriveMark, FolderHeader } from "./_parts";

export function FmDriveOriginal() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <FolderHeader path={["Files", "Finance"]} />
      <div className="p-4">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-3">
          <FileTile type="xls" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-foreground">Q2 budget.xlsx</div>
            <div className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <DriveMark className="size-3" />
              Google Drive
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground">
            <Link2 className="size-3" />
            Open original
          </span>
        </div>
      </div>
    </div>
  );
}
