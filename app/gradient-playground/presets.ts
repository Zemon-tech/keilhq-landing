export type StyleMode = "fluted" | "streaks" | "slate" | "amber-rose";

export type BlendModeOption =
  | "screen"
  | "overlay"
  | "color-dodge"
  | "lighten"
  | "soft-light";

export interface GradientConfig {
  styleMode: StyleMode;
  // Shared 4 primary colors (labeled per-design in the UI)
  darkBase: string;
  secondaryColor: string;
  primaryColor: string;
  accentColor: string;
  // Optional 5th color for Fluted Glass top-right corner accent
  cornerAccent: string;
  // Geometry & optics
  angle: number;
  spread: number;
  curvature: number;
  offsetX: number;
  offsetY: number;
  // Fluted Glass controls
  ribWidth: number;
  ribDepth: number;
  // Diagonal Streaks controls
  streakIntensity: number;
  glowIntensity: number;
  // Shared blur & blend
  lineBlur: number;
  blendMode: BlendModeOption;
}

export const BLEND_MODES: { value: BlendModeOption; label: string }[] = [
  { value: "screen", label: "Screen" },
  { value: "overlay", label: "Overlay" },
  { value: "color-dodge", label: "Color Dodge" },
  { value: "lighten", label: "Lighten" },
  { value: "soft-light", label: "Soft Light" },
];

export const FLUTED_DEFAULT: GradientConfig = {
  styleMode: "fluted",
  darkBase: "#010510",
  secondaryColor: "#FF6E00",
  primaryColor: "#FFF5E0",
  accentColor: "#0074FF",
  cornerAccent: "#00A8FF",
  angle: 146,
  spread: 92,
  curvature: 36,
  offsetX: -6,
  offsetY: 4,
  ribWidth: 28,
  ribDepth: 88,
  streakIntensity: 50,
  glowIntensity: 45,
  lineBlur: 0,
  blendMode: "overlay",
};

export const STREAKS_DEFAULT: GradientConfig = {
  styleMode: "streaks",
  darkBase: "#06050A",
  secondaryColor: "#9615B4",
  primaryColor: "#DF4FF0",
  accentColor: "#4367FE",
  cornerAccent: "#1B1D4B",
  angle: 128,
  spread: 100,
  curvature: 0,
  offsetX: 0,
  offsetY: 0,
  ribWidth: 28,
  ribDepth: 88,
  streakIntensity: 78,
  glowIntensity: 62,
  lineBlur: 5,
  blendMode: "screen",
};

export const SLATE_DEFAULT: GradientConfig = {
  styleMode: "slate",
  darkBase: "#090B0F",
  secondaryColor: "#262C35",
  primaryColor: "#4F5968",
  accentColor: "#181C23",
  cornerAccent: "#5F6A7A",
  angle: 142,
  spread: 105,
  curvature: 18,
  offsetX: 6,
  offsetY: -4,
  ribWidth: 22,
  ribDepth: 82,
  streakIntensity: 50,
  glowIntensity: 45,
  lineBlur: 0,
  blendMode: "overlay",
};

export const AMBER_ROSE_DEFAULT: GradientConfig = {
  styleMode: "amber-rose",
  darkBase: "#060508",
  secondaryColor: "#FF961F",
  primaryColor: "#FF3B7F",
  accentColor: "#781236",
  cornerAccent: "#120905",
  angle: 232,
  spread: 100,
  curvature: 0,
  offsetX: 0,
  offsetY: 0,
  ribWidth: 28,
  ribDepth: 88,
  streakIntensity: 80,
  glowIntensity: 60,
  lineBlur: 5,
  blendMode: "screen",
};

export function getDefaultForMode(mode: StyleMode): GradientConfig {
  if (mode === "fluted") return { ...FLUTED_DEFAULT };
  if (mode === "slate") return { ...SLATE_DEFAULT };
  if (mode === "amber-rose") return { ...AMBER_ROSE_DEFAULT };
  return { ...STREAKS_DEFAULT };
}

// ── Color Utilities ──────────────────────────────────────────────────────────

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [6, 5, 10];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

export function mixHex(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

export function hexWithAlpha(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  const a = Math.max(0, Math.min(1, alpha));
  return `rgba(${r}, ${g}, ${b}, ${a.toFixed(3).replace(/\.?0+$/, "")})`;
}

function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n: number) =>
    lNorm - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return rgbToHex(255 * f(0), 255 * f(8), 255 * f(4));
}

export function generateRandomPalette(current: GradientConfig): GradientConfig {
  const baseHue = Math.floor(Math.random() * 360);
  const hueShift = 35 + Math.floor(Math.random() * 45);
  const accentShift = hueShift + 45 + Math.floor(Math.random() * 55);

  const darkBase = hslToHex((baseHue + 220) % 360, 42, 4);
  const secondaryColor = hslToHex(baseHue, 88, 50);
  const primaryColor =
    current.styleMode === "fluted"
      ? hslToHex((baseHue + hueShift) % 360, 90, 88)
      : current.styleMode === "slate"
        ? hslToHex(baseHue, 14, 38)
        : hslToHex((baseHue + hueShift) % 360, 88, 60);
  const accentColor = hslToHex((baseHue + accentShift) % 360, 94, 54);
  const cornerAccent = hslToHex((baseHue + accentShift + 15) % 360, 95, 58);

  return {
    ...current,
    darkBase,
    secondaryColor,
    primaryColor,
    accentColor,
    cornerAccent,
  };
}

// ── Gradient Layer Builder ───────────────────────────────────────────────────

export interface GradientStop {
  pos: number;
  color: string;
}

export interface LinearLayer {
  kind: "linear";
  angle: number;
  shift?: number;
  blendMode: BlendModeOption | "normal";
  stops: GradientStop[];
}

export interface RepeatingLinearLayer {
  kind: "repeating-linear";
  angle: number;
  periodPx: number;
  blendMode: BlendModeOption | "normal";
  stops: GradientStop[];
}

export interface RadialLayer {
  kind: "radial";
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  blendMode: BlendModeOption | "normal";
  stops: GradientStop[];
}

export type GradientLayer = LinearLayer | RepeatingLinearLayer | RadialLayer;

export interface SeparatedLayers {
  baseLayers: GradientLayer[];
  overlayLayers: GradientLayer[];
  overlayBlendMode: BlendModeOption;
}

function mapPos(base: number, spread: number, pivot = 54): number {
  const factor = spread / 100;
  return Math.max(0, Math.min(100, pivot + (base - pivot) * factor));
}

function getLinearShift(
  gradAngle: number,
  offsetX: number,
  offsetY: number
): number {
  const rad = (gradAngle * Math.PI) / 180;
  return offsetX * Math.sin(rad) - offsetY * Math.cos(rad);
}

function buildDirectionalColorLayer(
  gradAngle: number,
  stops: GradientStop[],
  curvature: number,
  offsetX: number,
  offsetY: number,
  blendMode: BlendModeOption | "normal"
): GradientLayer {
  if (Math.abs(curvature) < 1) {
    return {
      kind: "linear",
      angle: gradAngle,
      shift: getLinearShift(gradAngle, offsetX, offsetY),
      blendMode,
      stops,
    };
  }

  const absC = Math.min(100, Math.abs(curvature));
  const dist = 65 + (100 - absC) * 2.5;
  const totalR = dist * 2;
  const rad = (gradAngle * Math.PI) / 180;
  const ux = Math.sin(rad);
  const uy = -Math.cos(rad);
  const sign = curvature > 0 ? 1 : -1;

  const cx = 50 + offsetX + sign * ux * dist;
  const cy = 50 + offsetY + sign * uy * dist;

  const mappedStops =
    curvature > 0
      ? stops
          .slice()
          .reverse()
          .map((s) => ({ ...s, pos: 100 - s.pos }))
      : stops;

  return {
    kind: "radial",
    cx,
    cy,
    rx: totalR,
    ry: totalR,
    blendMode,
    stops: mappedStops,
  };
}

export function buildSeparatedLayers(
  config: GradientConfig
): SeparatedLayers {
  const gradAngle = ((config.angle - 90) % 360 + 360) % 360;
  if (config.styleMode === "fluted") {
    return buildFlutedLayers(config, gradAngle);
  }
  if (config.styleMode === "slate") {
    return buildSlateLayers(config, gradAngle);
  }
  if (config.styleMode === "amber-rose") {
    return buildAmberRoseLayers(config, gradAngle);
  }
  return buildStreaksLayers(config, gradAngle);
}

function buildFlutedLayers(
  config: GradientConfig,
  gradAngle: number
): SeparatedLayers {
  const {
    darkBase,
    secondaryColor: amberGlow,
    primaryColor: crestWhite,
    accentColor: electricBlue,
    cornerAccent,
    spread,
    ribWidth,
    ribDepth,
    curvature,
    offsetX,
    offsetY,
    blendMode,
  } = config;

  const d = ribDepth / 100;
  const w = Math.max(10, ribWidth);

  const warmDark = mixHex(darkBase, amberGlow, 0.38);
  const warmBright = mixHex(amberGlow, crestWhite, 0.48);
  const skyBlue = mixHex(crestWhite, electricBlue, 0.56);
  const deepCobalt = mixHex(darkBase, electricBlue, 0.42);
  const deepCorner = mixHex(darkBase, cornerAccent, 0.4);

  const baseLayers: GradientLayer[] = [
    // Top-right corner cyan-blue glow catching the vertical ribs
    {
      kind: "radial",
      cx: 97 + offsetX * 0.4,
      cy: 6 + offsetY * 0.4,
      rx: 28 * (spread / 100),
      ry: 40 * (spread / 100),
      blendMode: "screen",
      stops: [
        { pos: 0, color: hexWithAlpha(cornerAccent, 0.92) },
        { pos: 34, color: hexWithAlpha(deepCorner, 0.45) },
        { pos: 100, color: "rgba(0, 0, 0, 0)" },
      ],
    },
    buildDirectionalColorLayer(
      gradAngle,
      [
        { pos: 0, color: darkBase },
        { pos: mapPos(6, spread, 40), color: warmDark },
        { pos: mapPos(15, spread, 40), color: amberGlow },
        { pos: mapPos(23, spread, 40), color: warmBright },
        { pos: mapPos(29, spread, 40), color: crestWhite },
        { pos: mapPos(35, spread, 40), color: skyBlue },
        { pos: mapPos(44, spread, 40), color: electricBlue },
        { pos: mapPos(56, spread, 40), color: deepCobalt },
        { pos: mapPos(70, spread, 40), color: darkBase },
        { pos: 100, color: darkBase },
      ],
      curvature,
      offsetX,
      offsetY,
      "normal"
    ),
  ];

  // Crisp architectural fluted glass ribs
  const overlayLayers: GradientLayer[] = [
    {
      kind: "repeating-linear",
      angle: 90,
      periodPx: w,
      blendMode: "normal",
      stops: [
        { pos: 0, color: hexWithAlpha("#000000", 0.86 * d) },
        { pos: w * 0.03, color: hexWithAlpha("#FFFFFF", 0.48 * d) },
        { pos: w * 0.14, color: hexWithAlpha("#FFFFFF", 0.22 * d) },
        { pos: w * 0.4, color: "rgba(0, 0, 0, 0)" },
        { pos: w * 0.72, color: hexWithAlpha("#000000", 0.38 * d) },
        { pos: w * 0.97, color: hexWithAlpha("#000000", 0.82 * d) },
        { pos: w, color: hexWithAlpha("#000000", 0.86 * d) },
      ],
    },
  ];

  return {
    baseLayers,
    overlayLayers,
    overlayBlendMode: blendMode,
  };
}

function buildSlateLayers(
  config: GradientConfig,
  gradAngle: number
): SeparatedLayers {
  const {
    darkBase: shadowTrough,
    secondaryColor: charcoalSlate,
    primaryColor: gunmetalLight,
    accentColor: midShadow,
    cornerAccent: rightSheen,
    spread,
    ribWidth,
    ribDepth,
    curvature,
    offsetX,
    offsetY,
    blendMode,
  } = config;

  const d = ribDepth / 100;
  const w = Math.max(10, ribWidth);
  const softLight = mixHex(charcoalSlate, gunmetalLight, 0.48);

  const baseLayers: GradientLayer[] = [
    // Upper-right / far-right cool silver-slate sheen
    {
      kind: "radial",
      cx: 92 + offsetX * 0.4,
      cy: 20 + offsetY * 0.4,
      rx: 38 * (spread / 100),
      ry: 55 * (spread / 100),
      blendMode: "screen",
      stops: [
        { pos: 0, color: hexWithAlpha(rightSheen, 0.55) },
        { pos: 48, color: hexWithAlpha(charcoalSlate, 0.22) },
        { pos: 100, color: "rgba(0, 0, 0, 0)" },
      ],
    },
    buildDirectionalColorLayer(
      gradAngle,
      [
        { pos: 0, color: charcoalSlate },
        { pos: mapPos(18, spread, 52), color: softLight },
        { pos: mapPos(34, spread, 52), color: gunmetalLight },
        { pos: mapPos(47, spread, 52), color: midShadow },
        { pos: mapPos(60, spread, 52), color: shadowTrough },
        { pos: mapPos(74, spread, 52), color: midShadow },
        { pos: mapPos(88, spread, 52), color: charcoalSlate },
        { pos: 100, color: gunmetalLight },
      ],
      curvature,
      offsetX,
      offsetY,
      "normal"
    ),
  ];

  // Fine architectural monochrome fluted ribs
  const overlayLayers: GradientLayer[] = [
    {
      kind: "repeating-linear",
      angle: 90,
      periodPx: w,
      blendMode: "normal",
      stops: [
        { pos: 0, color: hexWithAlpha("#000000", 0.78 * d) },
        { pos: w * 0.04, color: hexWithAlpha("#FFFFFF", 0.34 * d) },
        { pos: w * 0.18, color: hexWithAlpha("#FFFFFF", 0.14 * d) },
        { pos: w * 0.46, color: "rgba(0, 0, 0, 0)" },
        { pos: w * 0.76, color: hexWithAlpha("#000000", 0.32 * d) },
        { pos: w * 0.96, color: hexWithAlpha("#000000", 0.74 * d) },
        { pos: w, color: hexWithAlpha("#000000", 0.78 * d) },
      ],
    },
  ];

  return {
    baseLayers,
    overlayLayers,
    overlayBlendMode: blendMode,
  };
}

function buildAmberRoseLayers(
  config: GradientConfig,
  gradAngle: number
): SeparatedLayers {
  const {
    darkBase,
    secondaryColor: goldenAmber,
    primaryColor: hotRose,
    accentColor: deepCrimson,
    cornerAccent: espressoEdge,
    spread,
    streakIntensity,
    glowIntensity,
    curvature,
    offsetX,
    offsetY,
    blendMode,
  } = config;

  const s = streakIntensity / 100;
  const g = glowIntensity / 100;

  const warmCaramel = mixHex(espressoEdge, goldenAmber, 0.48);
  const peachCrest = mixHex(goldenAmber, hotRose, 0.45);
  const brightAmber = mixHex(goldenAmber, "#FFFFFF", 0.2);
  const darkBurgundy = mixHex(darkBase, deepCrimson, 0.42);

  const baseLayers: GradientLayer[] = [
    buildDirectionalColorLayer(
      gradAngle,
      [
        { pos: 0, color: espressoEdge },
        { pos: mapPos(10, spread, 42), color: warmCaramel },
        { pos: mapPos(21, spread, 42), color: goldenAmber },
        { pos: mapPos(30, spread, 42), color: peachCrest },
        { pos: mapPos(39, spread, 42), color: hotRose },
        { pos: mapPos(49, spread, 42), color: deepCrimson },
        { pos: mapPos(59, spread, 42), color: darkBurgundy },
        { pos: mapPos(71, spread, 42), color: darkBase },
        { pos: 100, color: darkBase },
      ],
      curvature,
      offsetX,
      offsetY,
      "normal"
    ),
  ];

  const overlayLayers: GradientLayer[] = [];

  if (g > 0.01) {
    const rad = (gradAngle * Math.PI) / 180;
    const cx = 50 - Math.sin(rad) * 16 + offsetX;
    const cy = 50 + Math.cos(rad) * 16 + offsetY;
    overlayLayers.push({
      kind: "radial",
      cx,
      cy,
      rx: 68 * (spread / 100),
      ry: 52 * (spread / 100),
      blendMode: "normal",
      stops: [
        { pos: 0, color: hexWithAlpha(hotRose, 0.44 * g) },
        { pos: 38, color: hexWithAlpha(goldenAmber, 0.28 * g) },
        { pos: 75, color: hexWithAlpha(deepCrimson, 0.1 * g) },
        { pos: 100, color: "rgba(0, 0, 0, 0)" },
      ],
    });
  }

  if (s > 0.01) {
    overlayLayers.push(
      buildDirectionalColorLayer(
        gradAngle,
        [
          { pos: mapPos(4, spread, 42), color: "rgba(0, 0, 0, 0)" },
          { pos: mapPos(13, spread, 42), color: hexWithAlpha(goldenAmber, 0.24 * s) },
          { pos: mapPos(19, spread, 42), color: hexWithAlpha(brightAmber, 0.36 * s) },
          { pos: mapPos(24, spread, 42), color: hexWithAlpha("#FFFFFF", 0.22 * s) },
          { pos: mapPos(28, spread, 42), color: hexWithAlpha(goldenAmber, 0.26 * s) },
          { pos: mapPos(33, spread, 42), color: "rgba(0, 0, 0, 0)" },
          { pos: mapPos(37, spread, 42), color: hexWithAlpha(hotRose, 0.42 * s) },
          { pos: mapPos(41, spread, 42), color: hexWithAlpha("#FFFFFF", 0.24 * s) },
          { pos: mapPos(46, spread, 42), color: hexWithAlpha(hotRose, 0.28 * s) },
          { pos: mapPos(52, spread, 42), color: hexWithAlpha(deepCrimson, 0.22 * s) },
          { pos: mapPos(62, spread, 42), color: "rgba(0, 0, 0, 0)" },
        ],
        curvature,
        offsetX,
        offsetY,
        "normal"
      )
    );

    overlayLayers.push(
      buildDirectionalColorLayer(
        gradAngle,
        [
          { pos: mapPos(6, spread, 42), color: "rgba(0, 0, 0, 0)" },
          { pos: mapPos(12, spread, 42), color: hexWithAlpha("#000000", 0.34 * s) },
          { pos: mapPos(17, spread, 42), color: hexWithAlpha("#FFFFFF", 0.24 * s) },
          { pos: mapPos(22, spread, 42), color: hexWithAlpha("#000000", 0.22 * s) },
          { pos: mapPos(27, spread, 42), color: hexWithAlpha("#FFFFFF", 0.32 * s) },
          { pos: mapPos(32, spread, 42), color: hexWithAlpha("#000000", 0.3 * s) },
          { pos: mapPos(38, spread, 42), color: hexWithAlpha("#FFFFFF", 0.28 * s) },
          { pos: mapPos(44, spread, 42), color: hexWithAlpha("#000000", 0.36 * s) },
          { pos: mapPos(50, spread, 42), color: hexWithAlpha("#FFFFFF", 0.18 * s) },
          { pos: mapPos(58, spread, 42), color: hexWithAlpha("#000000", 0.28 * s) },
          { pos: mapPos(68, spread, 42), color: "rgba(0, 0, 0, 0)" },
        ],
        curvature,
        offsetX,
        offsetY,
        "overlay"
      )
    );
  }

  return {
    baseLayers,
    overlayLayers,
    overlayBlendMode: blendMode,
  };
}

function buildStreaksLayers(
  config: GradientConfig,
  gradAngle: number
): SeparatedLayers {
  const {
    darkBase,
    secondaryColor: deepViolet,
    primaryColor: magentaCore,
    accentColor: royalBlue,
    spread,
    streakIntensity,
    glowIntensity,
    curvature,
    offsetX,
    offsetY,
    blendMode,
  } = config;

  const s = streakIntensity / 100;
  const g = glowIntensity / 100;

  const darkIndigo = mixHex(darkBase, deepViolet, 0.14);
  const deepPlum = mixHex(darkBase, deepViolet, 0.45);
  const midMagenta = mixHex(deepViolet, magentaCore, 0.56);
  const periwinkle = mixHex(magentaCore, royalBlue, 0.58);
  const brightPeriwinkle = mixHex(royalBlue, "#FFFFFF", 0.18);
  const deepEdge = mixHex(darkBase, royalBlue, 0.26);

  const baseLayers: GradientLayer[] = [
    buildDirectionalColorLayer(
      gradAngle,
      [
        { pos: 0, color: darkBase },
        { pos: mapPos(25, spread), color: darkIndigo },
        { pos: mapPos(35, spread), color: deepPlum },
        { pos: mapPos(43, spread), color: deepViolet },
        { pos: mapPos(50, spread), color: midMagenta },
        { pos: mapPos(55, spread), color: magentaCore },
        { pos: mapPos(62, spread), color: periwinkle },
        { pos: mapPos(70, spread), color: brightPeriwinkle },
        { pos: mapPos(79, spread), color: royalBlue },
        { pos: mapPos(92, spread), color: mixHex(royalBlue, deepEdge, 0.65) },
        { pos: 100, color: deepEdge },
      ],
      curvature,
      offsetX,
      offsetY,
      "normal"
    ),
  ];

  const overlayLayers: GradientLayer[] = [];

  if (g > 0.01) {
    const rad = (gradAngle * Math.PI) / 180;
    const cx = 50 + Math.sin(rad) * 14 + offsetX;
    const cy = 50 - Math.cos(rad) * 14 + offsetY;
    overlayLayers.push({
      kind: "radial",
      cx,
      cy,
      rx: 72 * (spread / 100),
      ry: 54 * (spread / 100),
      blendMode: "normal",
      stops: [
        { pos: 0, color: hexWithAlpha(magentaCore, 0.46 * g) },
        { pos: 40, color: hexWithAlpha(royalBlue, 0.3 * g) },
        { pos: 76, color: hexWithAlpha(deepViolet, 0.1 * g) },
        { pos: 100, color: "rgba(0, 0, 0, 0)" },
      ],
    });
  }

  if (s > 0.01) {
    // Rich multi-ray parallel light beams along the diagonal axis
    overlayLayers.push(
      buildDirectionalColorLayer(
        gradAngle,
        [
          { pos: mapPos(30, spread), color: "rgba(0, 0, 0, 0)" },
          { pos: mapPos(36, spread), color: hexWithAlpha(deepViolet, 0.22 * s) },
          { pos: mapPos(39, spread), color: "rgba(0, 0, 0, 0)" },
          { pos: mapPos(43.5, spread), color: hexWithAlpha(magentaCore, 0.36 * s) },
          { pos: mapPos(46.5, spread), color: hexWithAlpha("#FFFFFF", 0.16 * s) },
          { pos: mapPos(49.5, spread), color: hexWithAlpha(magentaCore, 0.44 * s) },
          { pos: mapPos(52.5, spread), color: hexWithAlpha("#FFFFFF", 0.28 * s) },
          { pos: mapPos(55.5, spread), color: hexWithAlpha(magentaCore, 0.3 * s) },
          { pos: mapPos(58.5, spread), color: "rgba(0, 0, 0, 0)" },
          { pos: mapPos(62, spread), color: hexWithAlpha(brightPeriwinkle, 0.42 * s) },
          { pos: mapPos(65.5, spread), color: hexWithAlpha("#FFFFFF", 0.22 * s) },
          { pos: mapPos(69, spread), color: hexWithAlpha(royalBlue, 0.32 * s) },
          { pos: mapPos(73, spread), color: hexWithAlpha(brightPeriwinkle, 0.28 * s) },
          { pos: mapPos(77, spread), color: "rgba(0, 0, 0, 0)" },
          { pos: mapPos(82, spread), color: hexWithAlpha(brightPeriwinkle, 0.22 * s) },
          { pos: mapPos(88, spread), color: hexWithAlpha(royalBlue, 0.14 * s) },
          { pos: mapPos(95, spread), color: "rgba(0, 0, 0, 0)" },
        ],
        curvature,
        offsetX,
        offsetY,
        "normal"
      )
    );

    // Fine dark & bright contrast striations for streaky depth
    overlayLayers.push(
      buildDirectionalColorLayer(
        gradAngle,
        [
          { pos: mapPos(28, spread), color: "rgba(0, 0, 0, 0)" },
          { pos: mapPos(35, spread), color: hexWithAlpha("#FFFFFF", 0.16 * s) },
          { pos: mapPos(38.5, spread), color: hexWithAlpha("#000000", 0.4 * s) },
          { pos: mapPos(42, spread), color: hexWithAlpha("#FFFFFF", 0.22 * s) },
          { pos: mapPos(45, spread), color: hexWithAlpha("#000000", 0.28 * s) },
          { pos: mapPos(49, spread), color: hexWithAlpha("#FFFFFF", 0.3 * s) },
          { pos: mapPos(54, spread), color: hexWithAlpha("#000000", 0.38 * s) },
          { pos: mapPos(58, spread), color: hexWithAlpha("#FFFFFF", 0.24 * s) },
          { pos: mapPos(63, spread), color: hexWithAlpha("#000000", 0.3 * s) },
          { pos: mapPos(67, spread), color: hexWithAlpha("#FFFFFF", 0.28 * s) },
          { pos: mapPos(72, spread), color: hexWithAlpha("#000000", 0.26 * s) },
          { pos: mapPos(76, spread), color: hexWithAlpha("#FFFFFF", 0.22 * s) },
          { pos: mapPos(85, spread), color: hexWithAlpha("#000000", 0.2 * s) },
          { pos: mapPos(92, spread), color: "rgba(0, 0, 0, 0)" },
        ],
        curvature,
        offsetX,
        offsetY,
        "overlay"
      )
    );
  }

  return {
    baseLayers,
    overlayLayers,
    overlayBlendMode: blendMode,
  };
}

function formatStops(stops: GradientStop[], unit: "%" | "px"): string {
  return stops
    .map((s) => `${s.color} ${Number(s.pos.toFixed(1))}${unit}`)
    .join(", ");
}

export function layersToCssStrings(layers: GradientLayer[]): {
  backgroundImage: string;
  backgroundBlendMode: string;
} {
  if (layers.length === 0) {
    return { backgroundImage: "none", backgroundBlendMode: "normal" };
  }

  const images = layers.map((layer) => {
    if (layer.kind === "linear") {
      const shift = layer.shift ?? 0;
      const shiftedStops =
        shift !== 0
          ? layer.stops.map((s) => ({ ...s, pos: s.pos + shift }))
          : layer.stops;
      return `linear-gradient(${Math.round(layer.angle)}deg, ${formatStops(shiftedStops, "%")})`;
    }
    if (layer.kind === "repeating-linear") {
      return `repeating-linear-gradient(${Math.round(layer.angle)}deg, ${formatStops(layer.stops, "px")})`;
    }
    return `radial-gradient(ellipse ${Math.round(layer.rx)}% ${Math.round(layer.ry)}% at ${Math.round(layer.cx)}% ${Math.round(layer.cy)}%, ${formatStops(layer.stops, "%")})`;
  });

  const blends = layers.map((l) => l.blendMode);

  return {
    backgroundImage: images.join(",\n    "),
    backgroundBlendMode: blends.join(", "),
  };
}

export function generateProductionCss(config: GradientConfig): string {
  const { baseLayers, overlayLayers, overlayBlendMode } =
    buildSeparatedLayers(config);
  const baseCss = layersToCssStrings(baseLayers);
  const overlayCss = layersToCssStrings(overlayLayers);
  const className =
    config.styleMode === "fluted"
      ? ".fluted-glass-gradient"
      : config.styleMode === "slate"
        ? ".slate-reed-gradient"
        : config.styleMode === "amber-rose"
          ? ".amber-rose-gradient"
          : ".diagonal-streak-gradient";

  if (overlayLayers.length === 0) {
    return `${className} {\n  background-color: ${config.darkBase};\n  background-image:\n    ${baseCss.backgroundImage};\n  background-blend-mode: ${baseCss.backgroundBlendMode};\n}`;
  }

  const blurRule =
    config.lineBlur > 0 ? `\n  filter: blur(${config.lineBlur}px);` : "";

  return `${className} {\n  position: relative;\n  overflow: hidden;\n  background-color: ${config.darkBase};\n  background-image:\n    ${baseCss.backgroundImage};\n  background-blend-mode: ${baseCss.backgroundBlendMode};\n}\n\n${className}::after {\n  content: "";\n  position: absolute;\n  inset: -48px;\n  pointer-events: none;\n  background-image:\n    ${overlayCss.backgroundImage};\n  background-blend-mode: ${overlayCss.backgroundBlendMode};\n  mix-blend-mode: ${overlayBlendMode};${blurRule}\n}`;
}

// ── High-Resolution PNG Canvas Exporter ──────────────────────────────────────

function mapBlendModeToCanvas(
  mode: BlendModeOption | "normal"
): GlobalCompositeOperation {
  if (mode === "normal") return "source-over";
  return mode;
}

function drawLayersToContext(
  ctx: CanvasRenderingContext2D,
  layers: GradientLayer[],
  width: number,
  height: number,
  scaleFactor: number
) {
  const ordered = layers.slice().reverse();

  for (const layer of ordered) {
    ctx.save();
    ctx.globalCompositeOperation = mapBlendModeToCanvas(layer.blendMode);

    if (layer.kind === "linear") {
      const rad = (layer.angle * Math.PI) / 180;
      const dx = Math.sin(rad);
      const dy = -Math.cos(rad);
      const lineLen =
        Math.abs(width * Math.sin(rad)) + Math.abs(height * Math.cos(rad));
      const shiftPx = ((layer.shift ?? 0) / 100) * lineLen;
      const x0 = width / 2 - (dx * lineLen) / 2 + dx * shiftPx;
      const y0 = height / 2 - (dy * lineLen) / 2 + dy * shiftPx;
      const x1 = width / 2 + (dx * lineLen) / 2 + dx * shiftPx;
      const y1 = height / 2 + (dy * lineLen) / 2 + dy * shiftPx;

      const grad = ctx.createLinearGradient(x0, y0, x1, y1);
      for (const stop of layer.stops) {
        grad.addColorStop(Math.max(0, Math.min(1, stop.pos / 100)), stop.color);
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    } else if (layer.kind === "repeating-linear") {
      const period = Math.max(10, Math.round(layer.periodPx * scaleFactor));
      const tile = document.createElement("canvas");
      tile.width = period;
      tile.height = 1;
      const tCtx = tile.getContext("2d");
      if (tCtx) {
        const grad = tCtx.createLinearGradient(0, 0, period, 0);
        for (const stop of layer.stops) {
          grad.addColorStop(
            Math.max(0, Math.min(1, stop.pos / layer.periodPx)),
            stop.color
          );
        }
        tCtx.fillStyle = grad;
        tCtx.fillRect(0, 0, period, 1);

        const pattern = ctx.createPattern(tile, "repeat");
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, width, height);
        }
      }
    } else {
      const cx = (layer.cx / 100) * width;
      const cy = (layer.cy / 100) * height;
      const rx = (layer.rx / 100) * width;
      const ry = (layer.ry / 100) * height;
      const maxR = Math.max(rx, ry, 1);

      ctx.translate(cx, cy);
      ctx.scale(rx / maxR, ry / maxR);
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, maxR);
      for (const stop of layer.stops) {
        grad.addColorStop(Math.max(0, Math.min(1, stop.pos / 100)), stop.color);
      }
      ctx.fillStyle = grad;
      ctx.fillRect(-width * 2, -height * 2, width * 4, height * 4);
    }

    ctx.restore();
  }
}

export function renderGradientToCanvas(
  canvas: HTMLCanvasElement,
  config: GradientConfig,
  width: number,
  height: number
): void {
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const scaleFactor = Math.max(1, width / 1440);
  const { baseLayers, overlayLayers, overlayBlendMode } =
    buildSeparatedLayers(config);

  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = config.darkBase;
  ctx.fillRect(0, 0, width, height);

  drawLayersToContext(ctx, baseLayers, width, height, scaleFactor);

  if (overlayLayers.length > 0) {
    const scaledBlur = config.lineBlur * scaleFactor;
    const pad = Math.ceil(scaledBlur * 3);
    const ovWidth = width + pad * 2;
    const ovHeight = height + pad * 2;

    const overlayCanvas = document.createElement("canvas");
    overlayCanvas.width = ovWidth;
    overlayCanvas.height = ovHeight;
    const ovCtx = overlayCanvas.getContext("2d");
    if (ovCtx) {
      drawLayersToContext(
        ovCtx,
        overlayLayers,
        ovWidth,
        ovHeight,
        scaleFactor
      );

      ctx.save();
      ctx.globalCompositeOperation = mapBlendModeToCanvas(overlayBlendMode);
      if (scaledBlur > 0.1) {
        ctx.filter = `blur(${scaledBlur.toFixed(1)}px)`;
      }
      ctx.drawImage(overlayCanvas, -pad, -pad);
      ctx.restore();
    }
  }
}
