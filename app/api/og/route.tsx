import type { NextRequest } from "next/server";
import { renderOgCover } from "@/_lib/og-cover";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title = searchParams.get("title") || "Bring your team's work together.";
  const eyebrow = searchParams.get("eyebrow") || undefined;
  const ctaLabel = searchParams.get("cta") || "Start free";

  return renderOgCover({ title, eyebrow, ctaLabel });
}

