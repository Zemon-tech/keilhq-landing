import { ChevronDown, FolderKanban } from "lucide-react";
import { FileType, FileTile } from "./_parts";

export function FmTree() {
  const tree: { name: string; files: { type: FileType; name: string }[] }[] = [
    { name: "Research", files: [{ type: "pdf", name: "Customer interviews.pdf" }] },
    { name: "Design", files: [{ type: "png", name: "Homepage mock.png" }, { type: "pdf", name: "Brand guidelines.pdf" }] },
    { name: "Decks", files: [{ type: "ppt", name: "Acme pitch v3.pptx" }] },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <FolderKanban className="size-4 text-muted-foreground" />
        <span className="font-display text-[15px] font-semibold text-foreground">Acme launch</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">3 folders &middot; 4 files</span>
      </div>
      <div className="rounded-xl border border-border bg-card py-2">
        {tree.map((f) => (
          <div key={f.name}>
            <div className="flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-foreground">
              <ChevronDown className="size-3.5 text-muted-foreground" />
              <FolderKanban className="size-4 text-muted-foreground" />
              {f.name}
            </div>
            {f.files.map((x) => (
              <div key={x.name} className="ml-10 flex items-center gap-2.5 py-1.5 pr-4">
                <FileTile type={x.type} className="size-6" />
                <span className="truncate text-[13px] text-foreground">{x.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
