import React from "react";
import { FeatureVisual } from "./dashboard-visuals";
import { ShowcaseVisual, hasShowcaseVisual } from "./showcase-visuals";

/** Prefers the large showcase faux UI when one is registered for the key. */
export function VisualPreview({ visualKey }: { visualKey: string }) {
  return hasShowcaseVisual(visualKey) ? (
    <ShowcaseVisual visualKey={visualKey} />
  ) : (
    <FeatureVisual visualKey={visualKey} />
  );
}
