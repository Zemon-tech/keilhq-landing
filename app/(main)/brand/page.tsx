import type { Metadata } from "next";
import { BrandTypographySpecimen } from "@/_components/brand/brand-typography-specimen";
import { BrandAssetDownload } from "@/_components/brand/brand-asset-download";

const PAGE_TITLE = "Brand - Visual Identity & Assets";
const PAGE_DESCRIPTION =
  "Explore KeilHQ typography and official one-color logo assets.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "https://keilhq.in/brand",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in/brand",
    siteName: "KeilHQ",
    images: [
      {
        url: "/brand/keilhq-billboard.png",
        width: 1600,
        height: 1000,
        alt: "KeilHQ Brand Identity",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/brand/keilhq-billboard.png"],
  },
};

export default function BrandPage() {
  return (
    <main className="min-h-screen bg-background pb-24 text-foreground sm:pb-32">
      <div className="site-container pt-32 sm:pt-40">
        <header className="max-w-[760px] border-b border-border pb-12 sm:pb-16">
          <p className="type-eyebrow mb-5">Brand resources</p>
          <h1 className="type-h1">KeilHQ brand</h1>
          <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">
            Typography and official logo files for press and partnerships.
          </p>
        </header>
        <div className="space-y-16 pt-8 sm:space-y-24">
          <section aria-label="Typography">
            <BrandTypographySpecimen />
          </section>
          <section aria-label="One color versions">
            <BrandAssetDownload />
          </section>
        </div>
      </div>
    </main>
  );
}
