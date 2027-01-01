"use client";

import React from "react";
import type { SegmentedShowcaseData } from "./types";
import { VisualPreview } from "./visual-preview";
import { SegmentedShowcaseView } from "./segmented-showcase-view";

export function FeatureSegmentedShowcase({ data }: { data: SegmentedShowcaseData }) {
  return (
    <SegmentedShowcaseView
      data={data}
      visuals={data.tabs.map((tab) => (
        <VisualPreview key={tab.id} visualKey={tab.visualKey} />
      ))}
    />
  );
}
