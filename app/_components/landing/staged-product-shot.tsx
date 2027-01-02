import { ScreenshotImage } from "./screenshot-image";
import { ScreenshotStage, type StageColor } from "./screenshot-stage";

export function StagedProductShot({ lightSrc, darkSrc, alt, priority, color, showcase }: {
  lightSrc: string; darkSrc: string; alt: string; priority?: boolean; color?: StageColor; showcase?: boolean;
}) {
  return (
    <ScreenshotStage color={color} centered={priority} showcase={showcase}>
      <ScreenshotImage src={lightSrc} alt={alt} width={1704} height={949}
        className="block h-auto w-full dark:hidden" priority={priority} />
      <ScreenshotImage src={darkSrc} alt={alt} width={1704} height={949}
        className="hidden h-auto w-full dark:block" priority={priority} />
    </ScreenshotStage>
  );
}
