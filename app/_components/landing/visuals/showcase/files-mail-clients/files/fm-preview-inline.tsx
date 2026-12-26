import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FileTile, SlidePreview } from "./_parts";

export function FmPreviewInline() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <FileTile type="ppt" className="size-6" />
        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">Acme pitch v3.pptx</span>
        <span className="text-[11px] text-muted-foreground">Slide 4 of 12</span>
      </div>
      <div className="p-4">
        <SlidePreview title="Pricing" />
      </div>
    </div>
  );
}
