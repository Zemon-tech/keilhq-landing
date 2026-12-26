import { FileTile, SlidePreview } from "./_parts";

export function FmQuickLook() {
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2.5 pb-3">
        <FileTile type="ppt" className="size-6" />
        <span className="min-w-0 flex-1 truncate font-display text-[15px] font-semibold text-foreground">Acme pitch v3.pptx</span>
        <span className="text-[11.5px] text-muted-foreground">Preview &middot; Slide 4 of 12</span>
      </div>
      <SlidePreview title="Pricing for small teams" />
    </div>
  );
}
