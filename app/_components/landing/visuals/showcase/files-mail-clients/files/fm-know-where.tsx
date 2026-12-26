import { FolderKanban } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FileRow, FolderHeader } from "./_parts";

export function FmKnowWhere() {
  const folders = [
    { name: "Research", count: "8 files" },
    { name: "Brief", count: "3 files" },
    { name: "Decks", count: "5 files" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <FolderHeader path={["Files", "Acme launch"]} />
      <div className="divide-y divide-border">
        {folders.map((f) => (
          <div key={f.name} className="flex items-center gap-3 px-4 py-3">
            <FolderKanban className="size-4 shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{f.name}</span>
            <span className="text-[11.5px] text-muted-foreground">{f.count}</span>
          </div>
        ))}
        <FileRow type="ppt" name="Acme pitch v3.pptx" meta="Latest deck · Shashi" />
      </div>
    </div>
  );
}
