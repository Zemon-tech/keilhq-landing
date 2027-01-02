import type { ComponentProps } from "react";
import mobileScreenshots from "@/_lib/mobile-screenshots.json";

const variants: Record<string, string> = mobileScreenshots;

export function ScreenshotImage({ src, priority, ...props }: Omit<ComponentProps<"img">, "src"> & {
  src: string;
  priority?: boolean;
}) {
  return (
    <picture className="contents">
      {variants[src] && <source media="(max-width: 639px)" srcSet={variants[src]} type="image/webp" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...props} src={src} loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"} decoding="async" />
    </picture>
  );
}
