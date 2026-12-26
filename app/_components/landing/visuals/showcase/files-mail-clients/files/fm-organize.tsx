import { FolderKanban, Plus } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

export function FmOrganize() {
  const rows = [
    { name: "Customer research", open: true },
    { name: "Product docs" },
    { name: "Launch materials" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Files</span>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1 text-[11.5px] font-semibold text-background">
          <Plus className="size-3" strokeWidth={2.6} />
          New folder
        </span>
      </div>
      <div className="space-y-1 p-3">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-3 rounded-lg px-3 py-2.5">
            <FolderKanban className="size-4 shrink-0 text-muted-foreground" />
            <span className="text-[13.5px] font-medium text-foreground">{r.name}</span>
          </div>
        ))}
        <div className="flex items-center gap-3 rounded-lg border border-foreground/30 bg-background/60 px-3 py-2.5">
          <FolderKanban className="size-4 shrink-0 text-muted-foreground" />
          <span className="text-[13.5px] text-foreground">Acme launch</span>
          <span className="h-4 w-0.5 bg-foreground" />
        </div>
      </div>
    </div>
  );
}
