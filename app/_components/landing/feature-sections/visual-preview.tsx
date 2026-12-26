import React from "react";
import { FeatureVisual } from "@/_components/landing/visuals/dashboard";
import { ShowcaseVisual, hasShowcaseVisual } from "@/_components/landing/visuals/showcase";

/** Prefers the large showcase faux UI when one is registered for the key. */
export function VisualPreview({ visualKey }: { visualKey: string }) {
  return hasShowcaseVisual(visualKey) ? (
    <ShowcaseVisual visualKey={visualKey} />
  ) : (
    <FeatureVisual visualKey={visualKey} />
  );
}
