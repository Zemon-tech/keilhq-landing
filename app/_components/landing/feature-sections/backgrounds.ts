/**
 * Consistent, format-matched gradient backgrounds for each feature section kind.
 * All paths map to existing files (01–14) in public/backgrounds/.
 */

export const TABBED_STAGE_BACKGROUNDS = [
  "/backgrounds/09-fluted-cobalt-amber.png",
  "/backgrounds/10-fluted-copper-gold.png",
  "/backgrounds/14-slate-reed-obsidian.png",
] as const;

export const VISUAL_GRID_BACKGROUNDS = [
  "/backgrounds/01-arctic-aurora.png",
  "/backgrounds/03-violet-nebula.png",
  "/backgrounds/04-deep-ocean.png",
  "/backgrounds/11-streaks-indigo-rose.png",
] as const;

export const BENTO_SHOWCASE_BACKGROUNDS = [
  "/backgrounds/12-amber-rose-classic.png",
  "/backgrounds/05-crimson-pulse.png",
  "/backgrounds/06-golden-hour.png",
  "/backgrounds/13-amber-coral-violet.png",
] as const;

export const SEGMENTED_SHOWCASE_BACKGROUNDS = [
  "/backgrounds/14-slate-reed-obsidian.png",
  "/backgrounds/02-monsoon-forest.png",
  "/backgrounds/07-glacier-glass.png",
  "/backgrounds/08-emerald-champagne.png",
] as const;

export function pickSectionBackground(
  list: readonly string[],
  index: number
): string {
  return list[index % list.length];
}
