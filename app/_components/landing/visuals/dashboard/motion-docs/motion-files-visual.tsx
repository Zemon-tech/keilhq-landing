import { FileSpreadsheet } from "lucide-react";

export function MotionFilesVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      {[
        { name: "Q4-Architecture.pdf", size: "2.4 MB", tag: "PDF" },
        { name: "Retainer-Model.xlsx", size: "480 KB", tag: "Sheet" },
        { name: "Brand-Assets-v2.png", size: "1.8 MB", tag: "Preview" },
      ].map((file) => (
        <div
          key={file.name}
          className="flex items-center justify-between gap-2 rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <div className="flex items-center gap-2 min-w-0">
            <FileSpreadsheet className="size-3.5 text-copper shrink-0" />
            <span className="font-medium text-foreground truncate">{file.name}</span>
          </div>
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
            {file.tag}
          </span>
        </div>
      ))}
    </div>
  );
}
