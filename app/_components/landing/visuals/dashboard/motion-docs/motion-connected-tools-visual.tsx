import { Link2 } from "lucide-react";

export function MotionConnectedToolsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      {[
        { name: "Google Drive", status: "Linked · No copies" },
        { name: "Microsoft 365 / OneDrive", status: "Edit Word & Excel" },
        { name: "Notion", status: "Two-way sync" },
      ].map((tool) => (
        <div
          key={tool.name}
          className="flex items-center justify-between gap-2 rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Link2 className="size-3 text-copper shrink-0" />
            {tool.name}
          </span>
          <span className="text-[10px] text-muted-foreground shrink-0">{tool.status}</span>
        </div>
      ))}
    </div>
  );
}
