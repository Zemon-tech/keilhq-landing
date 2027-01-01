import React from "react";
import Image from "next/image";
import { cn } from "@/_lib/utils";

/** A product screenshot (1704x949, app window framed by wallpaper).
 *  Phones crop to the app window (7.7% / 7.2% in from the left / top), enlarge
 *  it and fade it off the right and bottom edges. From `sm` up the whole image
 *  shows. */
export function ProductShot({
  lightSrc,
  darkSrc,
  alt,
  priority,
  className,
}: {
  lightSrc: string;
  darkSrc: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  const shots = [
    { src: lightSrc, theme: "dark:hidden" },
    { src: darkSrc, theme: "hidden dark:block" },
  ];

  return (
    <div className={cn("relative -mr-6 aspect-[1.05] overflow-hidden rounded-tl-xl sm:mr-0 sm:aspect-auto sm:rounded-sm", className)}>
      <div className="absolute left-0 top-0 h-[117%] aspect-[1704/949] -translate-x-[7.73%] -translate-y-[7.2%] sm:static sm:h-auto sm:w-full sm:translate-x-0 sm:translate-y-0">
        {shots.map(({ src, theme }) => (
          <Image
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background to-transparent sm:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent sm:hidden"
      />
    </div>
  );
}
