import React from "react";
import type { SegmentedShowcaseData } from "./types";
import { VisualPreview } from "./visual-preview";
import { SegmentedShowcaseView } from "./segmented-showcase-view";

/**
 * Server wrapper: the faux UIs render on the server and reach the client tab
 * switcher as ready-made nodes, so their code stays out of the client bundle.
 */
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
