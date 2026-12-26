import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FileTile } from "./_parts";

export function FmPdfPreview() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <FileTile type="pdf" className="size-6" />
        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">Brand guidelines.pdf</span>
        <span className="text-[11px] text-muted-foreground">Page 2</span>
      </div>
      <div className="p-4">
        <div className="rounded-lg border border-border bg-background/80 p-4">
          <div className="font-display text-[15px] font-semibold text-foreground">Colours</div>
          <div className="mt-3 flex gap-2">
            {["bg-[#2B6F6A]", "bg-[#31425E]", "bg-[#F7F4EE]", "bg-[#171514]"].map((c) => (
              <span key={c} className={`size-9 rounded-md border border-border ${c}`} />
            ))}
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 w-4/5 rounded-full bg-muted-foreground/25" />
            <div className="h-1.5 w-3/5 rounded-full bg-muted-foreground/25" />
          </div>
        </div>
      </div>
    </div>
  );
}
