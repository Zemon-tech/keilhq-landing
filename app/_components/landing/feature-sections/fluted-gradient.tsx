import React from "react";

/**
 * Fluted glass gradients: a colour glow from the top-right corner with a ribbed
 * overlay on top. CSS only, no image files. Add a preset to FLUTED_PRESETS to
 * make a new colour, then use it by name.
 */
interface FlutedParts {
  base: React.CSSProperties;
  ribs: React.CSSProperties;
}

const ORIGINAL_PRESETS = {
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
} satisfies Record<string, FlutedParts>;

// Use the client-management fluting and light placement with each hero palette.
function tintedFluted(
  [base, shadow, glow, midtone, highlight, edge]: [string, string, string, string, string, string],
): FlutedParts {
  return {
    base: {
      backgroundColor: base,
      backgroundImage: `radial-gradient(ellipse 11% 16% at 117% -14%, ${glow} 0%, transparent 100%), radial-gradient(ellipse 395% 395% at 282% -77%, ${base} 0% 48%, ${shadow} 53.6%, ${glow} 58.4%, ${midtone} 62%, ${highlight} 64.4%, ${edge} 68%, ${shadow} 73.6%, ${base} 100%)`,
      backgroundBlendMode: "screen, normal",
    },
    ribs: ORIGINAL_PRESETS.crimson.ribs,
  };
}

export const FLUTED_PRESETS = {
  ...ORIGINAL_PRESETS,
  arctic: tintedFluted(["#080B24", "#242D70", "#2559EC", "#729FEA", "#A5CBFA", "#B18AF4"]),
  forest: tintedFluted(["#051511", "#123D32", "#286B58", "#4E9D84", "#91C9B2", "#5CA88E"]),
  ice: tintedFluted(["#171E2C", "#354659", "#597FAE", "#769CC9", "#E4ECF7", "#B4C7E2"]),
  champagne: tintedFluted(["#141711", "#353F26", "#636B3C", "#B2A266", "#F0D8A0", "#BDA575"]),
  cobalt: tintedFluted(["#040D29", "#102353", "#1649BA", "#2C6EF0", "#A5C9F4", "#5C91EE"]),
  jade: tintedFluted(["#07151B", "#183D41", "#185D60", "#368B83", "#9BD0BD", "#5CB5A7"]),
  slate: tintedFluted(["#080D14", "#141B27", "#23314A", "#334259", "#62748C", "#485B75"]),
  gold: tintedFluted(["#180E05", "#583000", "#A66410", "#D29732", "#FFE1A0", "#C99A50"]),
  coral: tintedFluted(["#180B21", "#4B2165", "#7C3EA4", "#D07783", "#FFC08C", "#DC825A"]),
  violet: tintedFluted(["#110A22", "#3C185F", "#7228A3", "#AD5ED5", "#DF9FEF", "#A45BCC"]),
  rose: tintedFluted(["#1D0C17", "#63293E", "#9F3E5E", "#CD647B", "#FFB88C", "#DE8565"]),
  ocean: tintedFluted(["#03131D", "#103B55", "#126694", "#299CC0", "#9BD9ED", "#4597BE"]),
  indigo: tintedFluted(["#110B28", "#2F246B", "#5344AA", "#9B69C8", "#F0A3CA", "#B7538A"]),
};

export type FlutedPreset = keyof typeof FLUTED_PRESETS;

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
