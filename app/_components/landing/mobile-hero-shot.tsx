import { ScreenshotImage } from "./screenshot-image";

/** A close-up of the app on phones, with its right and lower edges fading out. */
export function MobileHeroShot({ lightSrc, darkSrc, alt }: {
  lightSrc: string; darkSrc: string; alt: string;
}) {
  return (
    <div className="relative isolate ml-6 aspect-[1.05] overflow-hidden rounded-tl-lg">
      <div className="absolute left-[-14.33%] top-[-7.85%] w-[185%] max-w-none">
        <ScreenshotImage src={lightSrc} alt={alt} width={1704} height={949}
          className="block h-auto w-full dark:hidden" priority />
        <ScreenshotImage src={darkSrc} alt={alt} width={1704} height={949}
          className="hidden h-auto w-full dark:block" priority />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-[#c1c5ef]/70 to-transparent dark:from-[#343865]/70" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#242650] to-transparent" />
    </div>
  );
}
