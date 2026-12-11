import React from "react";
import { ShowcaseVisual } from "./showcase-visuals";
import { FLUTED_PRESETS, type FlutedPreset } from "./fluted-gradient";

export interface ShowcasePanel {
  id: string;
  /** Bold heading under the visual. */
  title: string;
  description: string;
  /** Key of the faux UI. Register new ones in showcase-visuals.tsx. */
  visualKey: string;
  /** Image path that overrides the grid background for this panel only. */
  background?: string;
}

export interface ShowcaseGridData {
  /** Optional heading shown above the grid. */
  title?: string;
  /**
   * Cards, shown 3 per row on desktop. Use 3 for a single row or 6 for two
   * connected rows. Use a multiple of 3 so no cell is left empty.
   */
  panels: ShowcasePanel[];
  /**
   * Gradient behind each preview.
   * - "fluted" (default): the CSS fluted glass gradient.
   * - an image path, for example "/backgrounds/14-slate-reed-obsidian.png".
   * - "none": plain card color.
   */
  background?: "fluted" | "none" | (string & {});
  /** Colour of the fluted gradient (see FLUTED_PRESETS). Default "blue". */
  gradient?: FlutedPreset;
  /** Height of the preview area in px on desktop. Default 300. */
  visualHeight?: number;
}

function previewStyle(
  panelBackground: string | undefined,
  background: string,
  preset: FlutedPreset
): React.CSSProperties | undefined {
  const image = panelBackground ?? (background === "fluted" || background === "none" ? undefined : background);
  if (image) {
    return { backgroundImage: `url('${image}')`, backgroundSize: "cover", backgroundPosition: "center" };
  }
  return background === "fluted" ? FLUTED_PRESETS[preset].base : undefined;
}

/**
 * Connected grid of feature cards. Each card shows a faux UI on a gradient,
 * with a bold heading and a short description below it. Cells are separated by
 * hairlines only. Use it under a hero or between sections of any page.
 */
export function FeatureShowcaseGrid({ data }: { data: ShowcaseGridData }) {
  const background = data.background ?? "fluted";
  const preset = data.gradient ?? "blue";
  const height = data.visualHeight ?? 300;

  return (
    <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-16 lg:py-24 text-left">
      {data.title && (
        <h2
          className="font-display text-[clamp(1.85rem,3.5vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1] text-foreground mb-10 max-w-none"
          style={{ textWrap: "balance" }}
        >
          {data.title}
        </h2>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-px rounded-sm border border-border bg-border overflow-hidden">
        {data.panels.map((panel) => {
          const fluted = background === "fluted" && !panel.background;
          return (
            <div key={panel.id} className="flex flex-col min-w-0 bg-card">
              <div
                className="relative overflow-hidden px-6 sm:px-9 pt-14 h-[var(--preview-h)]"
                style={
                  {
                    ...previewStyle(panel.background, background, preset),
                    "--preview-h": `${height}px`,
                  } as React.CSSProperties
                }
              >
                {fluted && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -inset-12"
                    style={FLUTED_PRESETS[preset].ribs}
                  />
                )}
                <div className="relative">
                  <ShowcaseVisual visualKey={panel.visualKey} />
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card to-transparent"
                />
              </div>

              <div className="px-6 sm:px-9 pt-4 pb-9">
                <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-foreground">
                  {panel.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-muted-foreground text-pretty">
                  {panel.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
