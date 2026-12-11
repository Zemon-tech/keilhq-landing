import React from "react";

/**
 * Fluted glass gradients: a colour glow from the top-right corner with a ribbed
 * overlay on top. CSS only, no image files. Add a preset to FLUTED_PRESETS to
 * make a new colour, then use it by name.
 */
export type FlutedPreset = "blue" | "pink" | "crimson";

interface FlutedParts {
  base: React.CSSProperties;
  ribs: React.CSSProperties;
}

export const FLUTED_PRESETS: Record<FlutedPreset, FlutedParts> = {
  blue: {
    base: {
      backgroundColor: "#010510",
      backgroundImage:
        "radial-gradient(ellipse 13% 19% at 117% -14%, rgba(0, 168, 255, 0.92) 0%, rgba(1, 70, 112, 0.45) 34%, rgba(0, 0, 0, 0) 100%), radial-gradient(ellipse 385% 385% at 245% -126%, #010510 0%, #010510 45.9%, #013474 52.5%, #0074FF 58.1%, #70ADF1 62.4%, #FFF5E0 65.2%, #FFAF6C 68%, #FF6E00 71.8%, #622D0A 76%, #010510 100%)",
      backgroundBlendMode: "screen, normal",
    },
    ribs: {
      backgroundImage:
        "repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.619) 0px, rgba(255, 255, 255, 0.346) 1.1px, rgba(255, 255, 255, 0.158) 4.9px, rgba(0, 0, 0, 0) 14px, rgba(0, 0, 0, 0.274) 25.2px, rgba(0, 0, 0, 0.59) 33.9px, rgba(0, 0, 0, 0.619) 35px)",
      mixBlendMode: "overlay",
    },
  },
  pink: {
    base: {
      backgroundColor: "#0E0E06",
      backgroundImage:
        "radial-gradient(ellipse 11% 16% at 117% -14%, rgba(250, 46, 148, 0.92) 0%, rgba(108, 27, 63, 0.45) 34%, rgba(0, 0, 0, 0) 100%), radial-gradient(ellipse 395% 395% at 282% -77%, #0E0E06 0%, #0E0E06 48%, #701355 53.6%, #F81BC1 58.4%, #E366DB 62%, #C8C5FC 64.4%, #68AFF6 66.8%, #0F9AF0 70%, #0E435F 73.6%, #0E0E06 100%)",
      backgroundBlendMode: "screen, normal",
    },
    ribs: {
      backgroundImage:
        "repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.765) 0px, rgba(255, 255, 255, 0.427) 0.8px, rgba(255, 255, 255, 0.196) 3.9px, rgba(0, 0, 0, 0) 11.2px, rgba(0, 0, 0, 0.338) 20.2px, rgba(0, 0, 0, 0.73) 27.2px, rgba(0, 0, 0, 0.765) 28px)",
      mixBlendMode: "overlay",
    },
  },
  crimson: {
    base: {
      backgroundColor: "#0E0E06",
      backgroundImage:
        "radial-gradient(ellipse 11% 16% at 117% -14%, rgba(245, 76, 110, 0.92) 0%, rgba(122, 18, 53, 0.45) 34%, rgba(0, 0, 0, 0) 100%), radial-gradient(ellipse 395% 395% at 282% -77%, #0E0E06 0%, #0E0E06 48%, #7A1235 53.6%, #C81E4A 58.4%, #EE6A88 62%, #FF8F7F 64.4%, #F2B2A0 66.8%, #A8203F 70%, #3B0F1B 73.6%, #0E0E06 100%)",
      backgroundBlendMode: "screen, normal",
    },
    ribs: {
      backgroundImage:
        "repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.765) 0px, rgba(255, 255, 255, 0.427) 0.8px, rgba(255, 255, 255, 0.196) 3.9px, rgba(0, 0, 0, 0) 11.2px, rgba(0, 0, 0, 0.338) 20.2px, rgba(0, 0, 0, 0.73) 27.2px, rgba(0, 0, 0, 0.765) 28px)",
      mixBlendMode: "overlay",
    },
  },
};

/** Fills its (relatively positioned) parent. Pass `className` (for example "-inset-3 -z-10") to change the position. */
export function FlutedBackground({
  preset = "blue",
  className = "",
}: {
  preset?: FlutedPreset;
  className?: string;
}) {
  const { base, ribs } = FLUTED_PRESETS[preset];
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute overflow-hidden ${className || "inset-0"}`}
      style={base}
    >
      <div className="absolute -inset-12" style={ribs} />
    </div>
  );
}
