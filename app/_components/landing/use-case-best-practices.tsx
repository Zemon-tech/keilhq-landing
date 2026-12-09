import React from "react";
import Image from "next/image";
import type { BestPracticeScreenshotSection } from "@/_lib/use-cases";
import {
  TABBED_STAGE_BACKGROUNDS,
  pickSectionBackground,
} from "@/_components/landing/feature-sections/backgrounds";

function MockupFrame({
  alt,
  bgImage,
  tall = false,
}: {
  alt: string;
  bgImage: string;
  tall?: boolean;
}) {
  return (
    <div
      className={`relative w-full rounded-sm overflow-hidden bg-cover bg-center p-6 sm:p-10 lg:p-12 flex items-center justify-center ${tall
        ? "min-h-[460px] sm:min-h-[560px] lg:min-h-[640px]"
        : "min-h-[420px] sm:min-h-[520px] lg:min-h-[580px]"
        }`}
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/10"
      />
      <div className="relative z-10 w-full rounded-sm bg-background overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
        <Image
          src="/project.png"
          alt={alt}
          width={1600}
          height={1000}
          className="w-full h-auto object-cover object-top"
        />
      </div>
    </div>
  );
}

export function UseCaseBestPractices({
  title,
  items,
}: {
  title: string;
  items: BestPracticeScreenshotSection[];
}) {
  return (
    <section className="w-full border-y border-border/60 bg-card/25">
      {/* Section Header */}
      <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-20 lg:pt-28 pb-6 text-left">
        <span className="inline-block text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground mb-3">
          BEST PRACTICES IN ACTION
        </span>
        <h2
          className="font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-medium tracking-[-0.03em] leading-[1.1] text-foreground max-w-[32ch]"
          style={{ textWrap: "balance" }}
        >
          {title}
        </h2>
      </div>

      {/* Full-screen Alternating Best Practice Sections */}
      {items.map((item, idx) => {
        const bgImage = pickSectionBackground(TABBED_STAGE_BACKGROUNDS, idx);
        const layout = idx % 3;

        if (layout === 1) {
          // Layout 2: 2-column header top + full-width framed screenshot below
          return (
            <div
              key={item.id}
              className="w-full min-h-screen flex items-center py-16 lg:py-24"
            >
              <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col gap-8 lg:gap-10 text-left">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
                  <div className="lg:col-span-6">
                    {item.badgeText && (
                      <span className="inline-block text-[11px] font-medium uppercase tracking-[0.1em] text-copper mb-2.5">
                        {item.badgeText}
                      </span>
                    )}
                    <h3
                      className="font-display text-[clamp(1.65rem,3vw,2.4rem)] font-medium tracking-[-0.025em] leading-[1.12] text-foreground"
                      style={{ textWrap: "balance" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-[16px] sm:text-[17px] leading-[1.6] text-muted-foreground max-w-[52ch] lg:ml-auto text-pretty">
                      {item.description}
                    </p>
                  </div>
                </div>

                <MockupFrame
                  alt={item.alt}
                  bgImage={bgImage}
                  tall
                />
              </div>
            </div>
          );
        }

        const visualFirst = layout === 2;

        // Layout 0 (text left / visual right) & Layout 2 (visual left / text right)
        return (
          <div
            key={item.id}
            className="w-full min-h-screen flex items-center py-16 lg:py-24"
          >
            <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center text-left">
              <div
                className={`lg:col-span-5 flex flex-col gap-4 ${visualFirst ? "lg:order-2" : "lg:order-1"
                  }`}
              >
                {item.badgeText && (
                  <span className="inline-block text-[11px] font-medium uppercase tracking-[0.1em] text-copper">
                    {item.badgeText}
                  </span>
                )}
                <h3
                  className="font-display text-[clamp(1.65rem,3vw,2.4rem)] font-medium tracking-[-0.025em] leading-[1.12] text-foreground"
                  style={{ textWrap: "balance" }}
                >
                  {item.title}
                </h3>
                <p className="text-[16px] sm:text-[17px] leading-[1.6] text-muted-foreground max-w-[46ch] text-pretty">
                  {item.description}
                </p>
              </div>

              <div
                className={`lg:col-span-7 ${visualFirst ? "lg:order-1" : "lg:order-2"
                  }`}
              >
                <MockupFrame
                  alt={item.alt}
                  bgImage={bgImage}
                />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
