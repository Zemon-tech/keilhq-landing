import React from "react";
import { ChevronRight, FolderKanban } from "lucide-react";

export type FileType = "ppt" | "mp4" | "pdf" | "xls" | "png" | "doc";

// Same soft tiles as the files hero.
const FILE_TYPE: Record<FileType, { label: string; tone: string }> = {
  ppt: { label: "PPT", tone: "bg-orange-300/15 text-orange-600 dark:text-orange-300" },
  mp4: { label: "MP4", tone: "bg-rose-300/15 text-rose-600 dark:text-rose-300" },
  pdf: { label: "PDF", tone: "bg-red-300/15 text-red-600 dark:text-red-300" },
  xls: { label: "XLS", tone: "bg-emerald-300/15 text-emerald-600 dark:text-emerald-300" },
  png: { label: "PNG", tone: "bg-sky-300/15 text-sky-600 dark:text-sky-300" },
  doc: { label: "DOC", tone: "bg-blue-300/15 text-blue-600 dark:text-blue-300" },
};

export function FileTile({ type, className = "size-7" }: { type: FileType; className?: string }) {
  const t = FILE_TYPE[type];
  return (
    <span className={`grid shrink-0 place-items-center rounded-md text-[9.5px] font-bold tracking-[0.02em] ${t.tone} ${className}`}>{t.label}</span>
  );
}

export function DriveMark({ className = "size-4" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/google-drive.svg" alt="" className={`${className} shrink-0 object-contain`} />;
}

export function FileRow({ type, name, meta, drive }: { type: FileType; name: string; meta: string; drive?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      <FileTile type={type} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-medium text-foreground">{name}</div>
        <div className="truncate text-[11px] text-muted-foreground">{meta}</div>
      </div>
      {drive && <DriveMark className="size-3.5" />}
    </div>
  );
}

export function FolderHeader({ path, right }: { path: string[]; right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-border px-4 py-3 text-[13px]">
      <FolderKanban className="size-3.5 shrink-0 text-muted-foreground" />
      {path.map((p, i) => (
        <React.Fragment key={p}>
          {i > 0 && <ChevronRight className="size-3 shrink-0 text-muted-foreground" />}
          <span className={i === path.length - 1 ? "truncate font-semibold text-foreground" : "shrink-0 text-muted-foreground"}>{p}</span>
        </React.Fragment>
      ))}
      <span className="ml-auto">{right}</span>
    </div>
  );
}

export function SlidePreview({ title, className = "" }: { title: string; className?: string }) {
  return (
    <div className={`aspect-[16/9] rounded-lg border border-border bg-background/80 p-4 ${className}`}>
      <div className="h-1.5 w-10 rounded-full bg-orange-400/70" />
      <div className="mt-3 font-display text-[15px] font-semibold leading-tight text-foreground">{title}</div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Starter", "Team", "Business"].map((p) => (
          <div key={p} className="rounded-md border border-border px-2 py-1.5">
            <div className="text-[10px] text-muted-foreground">{p}</div>
            <div className="mt-1 h-1.5 w-8 rounded-full bg-muted-foreground/30" />
          </div>
        ))}
      </div>
    </div>
  );
}
