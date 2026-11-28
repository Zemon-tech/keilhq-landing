import { ImageResponse } from "next/og";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

// Matches FinalCta's 15 symmetric U-curved vertical gradient strips
const STRIP_CONFIG = [
  { height: 92, opacity: 0.78 },
  { height: 80, opacity: 0.7 },
  { height: 68, opacity: 0.62 },
  { height: 55, opacity: 0.52 },
  { height: 42, opacity: 0.44 },
  { height: 30, opacity: 0.36 },
  { height: 20, opacity: 0.28 },
  { height: 14, opacity: 0.22 },
  { height: 20, opacity: 0.28 },
  { height: 30, opacity: 0.36 },
  { height: 42, opacity: 0.44 },
  { height: 55, opacity: 0.52 },
  { height: 68, opacity: 0.62 },
  { height: 80, opacity: 0.7 },
  { height: 92, opacity: 0.78 },
] as const;

export function renderOgCover({
  title = "Bring your team's work together.",
  eyebrow,
  ctaLabel = "Start free",
}: {
  title?: string;
  eyebrow?: string;
  ctaLabel?: string;
} = {}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F7F4EE",
          color: "#171514",
          position: "relative",
          overflow: "hidden",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* 15 Vertical Rectangular Gradient Strips (Home CTA aesthetic) */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          {STRIP_CONFIG.map((strip, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                height: `${strip.height}%`,
                borderTopLeftRadius: 6,
                borderTopRightRadius: 6,
                backgroundImage: `linear-gradient(to top, rgba(198, 138, 52, ${strip.opacity.toFixed(
                  2
                )}) 0%, rgba(116, 71, 57, ${(strip.opacity * 0.75).toFixed(
                  2
                )}) 45%, rgba(169, 133, 99, ${(strip.opacity * 0.45).toFixed(
                  2
                )}) 78%, rgba(247, 244, 238, 0) 100%)`,
              }}
            />
          ))}
        </div>

        {/* Centered Brand Mark + Headline + Pill CTA */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            maxWidth: 840,
            paddingLeft: 48,
            paddingRight: 48,
          }}
        >
          {/* KeilHQ Brand Row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 24,
            }}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 207 204"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="0.5" y="9.55865" width="75" height="105" rx="24" fill="#171514" />
              <rect
                x="174.244"
                width="50"
                height="134.273"
                rx="24"
                transform="rotate(50.2561 174.244 0)"
                fill="#171514"
              />
              <rect
                x="94.8613"
                y="112.559"
                width="105.75"
                height="50"
                rx="24"
                transform="rotate(25.9274 94.8613 112.559)"
                fill="#171514"
              />
              <path
                d="M0 144.559C0 131.304 10.7452 120.559 24 120.559H51C64.2548 120.559 75 131.304 75 144.559V171.559C75 184.813 64.2548 195.559 51 195.559H24C10.7452 195.559 0 184.813 0 171.559V144.559Z"
                fill="#171514"
              />
            </svg>
            <span
              style={{
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "#171514",
              }}
            >
              {eyebrow ? `KeilHQ · ${eyebrow}` : "KeilHQ"}
            </span>
          </div>

          {/* Headline */}
          <div
            style={{
              display: "flex",
              fontSize: title.length > 42 ? 54 : 64,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#171514",
              textAlign: "center",
              justifyContent: "center",
            }}
          >
            {title}
          </div>

          {/* Pill CTA */}
          {ctaLabel && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 32,
                paddingLeft: 26,
                paddingRight: 26,
                paddingTop: 12,
                paddingBottom: 12,
                borderRadius: 9999,
                backgroundColor: "#171514",
                color: "#F7F4EE",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {ctaLabel}
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}

