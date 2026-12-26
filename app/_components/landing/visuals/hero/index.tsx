import { HERO_VISUALS, HERO_CARD_VISUALS } from "./registry";

/**
 * Faux UI heroes for /use-cases/[slug]. A use case opts in with `heroVisual`.
 *
 * Each hero is drawn on a 1280 x 720 canvas (16:9, the same ratio as the PNG
 * mockups). `--spacing` is set from the container width, so every Tailwind
 * spacing and size utility (p-4, w-60, size-8) scales with the frame, like an
 * image would. Text sizes use the T map below for the same reason.
 */

/** Small listing-card version of a hero; falls back to the full hero. */
export function UseCaseHeroCardVisual({ visualKey }: { visualKey: string }) {
  const Visual = HERO_CARD_VISUALS[visualKey] ?? HERO_VISUALS[visualKey];
  return Visual ? <Visual /> : null;
}

export function hasHeroVisual(key?: string): key is string {
  return !!key && key in HERO_VISUALS;
}

export function UseCaseHeroVisual({ visualKey }: { visualKey: string }) {
  const Visual = HERO_VISUALS[visualKey];
  return Visual ? <Visual /> : null;
}
