import { FileText } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FileType, FileTile, FolderHeader } from "./_parts";

export function FmBesideDocs() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <FolderHeader path={["Files", "Design"]} />
      <div className="grid grid-cols-2 gap-2.5 p-4">
        {[
          { type: "png" as FileType, name: "Homepage mock.png" },
          { type: "pdf" as FileType, name: "Brand guidelines.pdf" },
        ].map((f) => (
          <div key={f.name} className="rounded-xl border border-border bg-background/60 p-3">
            <FileTile type={f.type} className="size-8" />
            <div className="mt-2.5 truncate text-[12.5px] font-medium text-foreground">{f.name}</div>
          </div>
        ))}
        <div className="col-span-2 flex items-center gap-2.5 rounded-xl border border-border bg-background/60 px-3 py-2.5">
          <FileText className="size-4 shrink-0 text-sky-500" />
          <span className="truncate text-[12.5px] font-medium text-foreground">Design review notes</span>
          <span className="ml-auto text-[11px] text-muted-foreground">KeilHQ doc</span>
        </div>
      </div>
    </div>
  );
}
