import { OG_SIZE, renderOgCover } from "@/_lib/og-cover";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "KeilHQ - Bring your team's work together.";

export default function OpenGraphImage() {
  return renderOgCover({
    title: "Bring your team's work together.",
    ctaLabel: "Start free",
  });
}

