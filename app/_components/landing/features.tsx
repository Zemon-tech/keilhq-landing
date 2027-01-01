"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { featureHrefById } from "@/_lib/feature-nav";
import { ProductShot } from "@/_components/landing/product-shot";
import { cn } from "@/_lib/utils";

export interface StickyScrollSection {
  id: string;
  badgeText?: string;
  title: string;
  description: string;
  lightImage: string;
  darkImage: string;
  alt: string;
}

interface FeaturesProps {
  data: StickyScrollSection[];
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function FeatureLink({ item, index }: { item: StickyScrollSection; index: number }) {
  return (
    <Link
      href={featureHrefById[item.id] ?? "#"}
      className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5 group w-fit"
    >
      <span className="flex items-center gap-1.5">
        <span>{index + 1}.0</span>
        {item.badgeText?.split("→").map((step, i) => (
          <React.Fragment key={i}>
            {i > 0 && <ArrowRight className="size-3 shrink-0" aria-hidden="true" />}
            <span>{step.trim()}</span>
          </React.Fragment>
        ))}
      </span>
      <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
    </Link>
  );
}

/* Phones and tablets: a plain list that scrolls with the page, each feature
   laid out like the hero. Nothing is pinned. */
function FeatureList({ data }: FeaturesProps) {
  const reduce = useReducedMotion();

  return (
    <div className="lg:hidden site-container flex flex-col gap-24 py-20 overflow-hidden">
      {data.map((item, i) => (
        <motion.article
          key={item.id}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="flex flex-col items-center text-center gap-4"
        >
          <h2 className="type-h2">{item.title}</h2>
          <p className="type-lead max-w-[52ch]">{item.description}</p>
          <FeatureLink item={item} index={i} />
          <ProductShot
            lightSrc={item.lightImage}
            darkSrc={item.darkImage}
            alt={item.alt}
            className="self-stretch mt-4"
          />
        </motion.article>
      ))}
    </div>
  );
}

/* Desktop: the panel stays pinned while scrolling steps through the features.
   Every step is always mounted, so only opacity and position change. */
function FeatureScroller({ data }: FeaturesProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(data.length - 1, Math.max(0, Math.floor(p * data.length))));
  });

  // The outgoing text leaves quickly, then the new one comes in, so the two never overlap.
  const textState = (i: number) =>
    cn(
      "[grid-area:1/1] transition-[opacity,transform,visibility] ease-out motion-reduce:transition-none",
      i === active
        ? "visible opacity-100 translate-y-0 duration-500 delay-150"
        : cn("invisible opacity-0 duration-150", i < active ? "-translate-y-2" : "translate-y-2")
    );

  return (
    <div ref={trackRef} className="hidden lg:block relative" style={{ height: `${data.length * 80 + 20}vh` }}>
      <div className="sticky top-0 h-[100svh] w-full max-w-[1400px] mx-auto px-12 pt-24 pb-8 flex flex-col gap-8">
        <div className="grid grid-cols-2 gap-12 items-start text-left">
          <div className="grid">
            {data.map((item, i) => (
              <h2
                key={item.id}
                className={cn(
                  "font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-tight leading-[1.15] text-foreground text-balance",
                  textState(i)
                )}
              >
                {item.title}
              </h2>
            ))}
          </div>
          <div className="grid pt-[5px]">
            {data.map((item, i) => (
              <div key={item.id} className={cn("flex flex-col gap-3", textState(i))}>
                <p className="text-[17px] text-muted-foreground leading-[1.55] max-w-[48ch]">{item.description}</p>
                <FeatureLink item={item} index={i} />
              </div>
            ))}
          </div>
        </div>

        {/* Full-width screenshot; short screens clip its bottom edge. Each one
            fades in over the previous, so the frame never dims between steps. */}
        <div className="flex-1 min-h-0 overflow-hidden">
        <div className="relative w-full aspect-[1704/949]">
          {data.map((item, i) => (
            <div
              key={item.id}
              aria-hidden={i !== active}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none",
                i <= active ? "opacity-100" : "opacity-0"
              )}
            >
              <Image src={item.lightImage} alt={item.alt} fill sizes="1304px" className="object-cover object-top dark:hidden" />
              <Image src={item.darkImage} alt={item.alt} fill sizes="1304px" className="object-cover object-top hidden dark:block" />
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}

export function Features({ data }: FeaturesProps) {
  if (data.length === 0) return null;

  return (
    <section className="relative w-full bg-background select-text">
      {/* Crawler-accessible semantic navigation for search engines and web scrapers */}
      <nav aria-label="KeilHQ Features" className="sr-only">
        <h2>Features</h2>
        <ul>
          {data.map((s) => (
            <li key={s.id}>
              <Link href={featureHrefById[s.id] ?? `/features/${s.id}`}>
                {s.title} - {s.description}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <FeatureList data={data} />
      <FeatureScroller data={data} />
    </section>
  );
}
