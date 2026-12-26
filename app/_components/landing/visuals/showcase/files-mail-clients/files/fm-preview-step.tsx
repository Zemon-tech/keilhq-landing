import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FolderHeader, SlidePreview } from "./_parts";

export function FmPreviewStep() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[500px]`}>
      <FolderHeader path={["Files", "Sales", "Acme pitch v3.pptx"]} />
      <div className="flex gap-3 p-4">
        <div className="flex w-16 shrink-0 flex-col gap-2">
          {[3, 4, 5].map((n) => (
            <div key={n} className={`aspect-[16/9] rounded border ${n === 4 ? "border-orange-400/70" : "border-border"} bg-background/80`} />
          ))}
        </div>
        <SlidePreview title="Pricing" className="flex-1" />
      </div>
    </div>
  );
}
