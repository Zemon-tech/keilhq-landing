import React from "react";
import { cn } from "@/_lib/utils";

export type StageColor = "blue" | "violet" | "teal" | "amber";

export const STAGE_BACKDROPS: Record<StageColor, string> = {
  blue: "bg-[#242650] bg-[url('/download/bg-panel.webp')]",
  violet: "bg-[linear-gradient(145deg,#d3c3f5_0%,#8262c4_43%,#35264e_100%)]",
  teal: "bg-[linear-gradient(145deg,#c0e4dc_0%,#459c9b_43%,#193d4a_100%)]",
  amber: "bg-[linear-gradient(145deg,#f0d8b6_0%,#bb8058_43%,#493149_100%)]",
};

export const STAGE_COLORS: StageColor[] = ["blue", "violet", "teal", "amber"];

/** The same backdrop and cropped window treatment used in the Download showcase. */
export function ScreenshotStage({ children, className, color = "blue", centered = false, showcase = false }: {
  children: React.ReactNode;
  className?: string;
  color?: StageColor;
  centered?: boolean;
  showcase?: boolean;
}) {
  return (
    <div
      className={cn("@container relative isolate overflow-hidden rounded-md aspect-[4/3] sm:aspect-[16/10] bg-cover bg-right sm:bg-center", centered && "sm:aspect-[16/5]", STAGE_BACKDROPS[color], className)}
    >
      <div className={cn("absolute overflow-hidden rounded-[10px] bg-card", centered ? "left-1/2 top-[10%] w-[90%] -translate-x-1/2" : showcase
        ? "left-[8%] top-[14%] w-[135%] sm:left-[11%] sm:w-[115%]"
        : "left-[11%] top-[14%] w-[135%] sm:left-[11%] sm:w-[108%]")}>
        <div className="relative overflow-hidden aspect-[1440/811] [&_img]:absolute [&_img]:left-[-9.1667%] [&_img]:top-[-8.508%] [&_img]:w-[118.3333%] [&_img]:max-w-none [&_img]:h-auto">
          {children}
        </div>
      </div>
      {showcase && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#14162c]/90 to-transparent" />}
    </div>
  );
}
