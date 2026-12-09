import Image from "next/image";

/**
 * KeilHQ product mockups ship as 1704x949 images with a wallpaper border.
 * This crops to the app window itself (inset a few px past the rounded
 * corners) so every screenshot on the page aligns identically.
 *
 * Crop box in source pixels: x 138-1566, y 75-875 (1428x800).
 */
const SRC_W = 1704;
const SRC_H = 949;
const CROP = { x: 138, y: 75, w: 1428, h: 800 } as const;

const imgStyle: React.CSSProperties = {
  position: "absolute",
  maxWidth: "none",
  width: `${(SRC_W / CROP.w) * 100}%`,
  left: `${(-CROP.x / CROP.w) * 100}%`,
  top: `${(-CROP.y / CROP.h) * 100}%`,
  height: "auto",
};

export function AppWindowShot({
  light,
  dark,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 1300px, 100vw",
  className = "",
}: {
  light: string;
  dark: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${CROP.w} / ${CROP.h}` }}
    >
      <Image
        src={light}
        alt={alt}
        width={SRC_W}
        height={SRC_H}
        priority={priority}
        sizes={sizes}
        style={imgStyle}
        className="dark:hidden"
      />
      <Image
        src={dark}
        alt={alt}
        width={SRC_W}
        height={SRC_H}
        priority={priority}
        sizes={sizes}
        style={imgStyle}
        className="hidden dark:block"
      />
    </div>
  );
}
