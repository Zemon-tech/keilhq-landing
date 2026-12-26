import { Camera, Image as ImageIcon } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Brackets, RcpPaper } from "./_parts";

/* Highlight 1: start with a photo */
export function RcpCapture() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Camera className="size-3.5 text-muted-foreground" />
        <span className="text-[13.5px] font-semibold text-foreground">Add a receipt</span>
      </div>
      <div className="p-4">
        <div className="relative grid place-items-center rounded-xl bg-[#161618] px-12 py-6">
          <Brackets className="inset-4" />
          <RcpPaper className="w-[170px]" rotate={-2} />
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">
            <Camera className="size-3.5" />
            Take photo
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-[12px] text-muted-foreground">
            <ImageIcon className="size-3.5" />
            Choose image
          </span>
        </div>
      </div>
    </div>
  );
}
