import React from "react";
import { ScreenshotImage } from "./screenshot-image";
import { cn } from "@/_lib/utils";

/** A hero screenshot. From `sm` up the whole image always shows. On phones:
 *  - "window": wallpaper-framed shot (1704x949). Crops to the app window
 *    (7.7% / 7.2% in from the left / top), enlarged, fading off right and bottom.
 *  - "screen": bare app screenshot. Same, anchored at its own top left.
 *  - "none": not an app screenshot, so the whole image shows. */
export function ProductShot({
  lightSrc,
  darkSrc,
  alt,
  priority,
  className,
  crop = "window",
}: {
  lightSrc: string;
  darkSrc: string;
  alt: string;
  priority?: boolean;
  className?: string;
  crop?: "window" | "screen" | "none";
}) {
  const shots = [
    { src: lightSrc, theme: "dark:hidden" },
    { src: darkSrc, theme: "hidden dark:block" },
  ];

  const cropped = crop !== "none";

  return (
    <div
      className={cn(
        "relative overflow-hidden sm:rounded-sm",
        cropped ? "-mr-6 aspect-[1.05] rounded-tl-xl sm:mr-0 sm:aspect-auto" : "rounded-sm",
        className
      )}
    >
      <div
        className={cn(
          cropped && "absolute left-0 top-0 h-[117%] aspect-[1704/949] sm:static sm:h-auto sm:w-full",
          crop === "window" && "-translate-x-[7.73%] -translate-y-[7.2%] sm:translate-x-0 sm:translate-y-0",
          crop === "screen" && "h-full"
        )}
      >
        {shots.map(({ src, theme }) => (
          <ScreenshotImage
            key={theme}
            src={src}
            alt={alt}
            width={1704}
            height={949}
            className={`w-full h-auto ${theme}`}
            priority={priority}
          />
        ))}
      </div>
      {cropped && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background to-transparent sm:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent sm:hidden"
          />
        </>
      )}
    </div>
  );
}
