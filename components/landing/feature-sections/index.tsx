"use client";

import React from "react";
import type { RichFeatureSection } from "./types";
import { FeatureSegmentedShowcase } from "./feature-segmented-showcase";
import { FeatureBentoShowcase } from "./feature-bento-showcase";
import { FeatureVisualGrid } from "./feature-visual-grid";
import { FeatureTabbedStage } from "./feature-tabbed-stage";

export * from "./types";
export { FeatureSegmentedShowcase } from "./feature-segmented-showcase";
export { FeatureBentoShowcase } from "./feature-bento-showcase";
export { FeatureVisualGrid } from "./feature-visual-grid";
export { FeatureTabbedStage } from "./feature-tabbed-stage";

export function RichFeatureSectionRenderer({ section }: { section: RichFeatureSection }) {
  switch (section.variant) {
    case "segmented":
      return <FeatureSegmentedShowcase data={section} />;
    case "bento":
      return <FeatureBentoShowcase data={section} />;
    case "visual-grid":
      return <FeatureVisualGrid data={section} />;
    case "tabbed-stage":
      return <FeatureTabbedStage data={section} />;
    default:
      return null;
  }
}

