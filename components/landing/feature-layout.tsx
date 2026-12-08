"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { InteractiveViewShowcase } from "@/components/landing/interactive-view-showcase";
import {
  RichFeatureSectionRenderer,
  type RichFeatureSection,
} from "@/components/landing/feature-sections";
import { trackCtaClick } from "@/lib/analytics";

export interface FeatureSectionItem {
  index?: string;
  iconName?: string;
  title: string;
  desc: string;
}

export interface FeatureSectionTag {
  index: string;
  name: string;
}

export interface FeatureSection {
  eyebrowIndex?: string;
  title: string;
  desc: string;
  subLinkText?: string;
  subLinkHref?: string;
  tags?: FeatureSectionTag[];
  lightImage?: string;
  darkImage?: string;
  gridItems?: FeatureSectionItem[];
  isInteractiveShowcase?: boolean;
  isImageLeft?: boolean;
  isImageRight?: boolean;
}

interface Capability {
  iconName: string;
  title: string;
  desc: string;
}

interface FeatureLayoutProps {
  eyebrowIndex: string;
  eyebrowText: string;
  title: string;
  subHeroTitle: string;
  subHeroDesc: string;
  subHeroLink?: string;
  subHeroLinkText?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  mockup: ReactNode;
  capabilitiesTitle: string;
  capabilitiesDesc: string;
  capabilitiesGrid: Capability[];
  checklistTitle: string;
  checklistDesc: string;
  checklistItems: string[];
  currentIndex: number; // 0 to 9 representing the features
  sections?: FeatureSection[];
  richSections?: RichFeatureSection[];
  children?: ReactNode;
}

const featuresList = [
  {
    index: "1.0",
    name: "Smart Dashboard",
    slug: "smart-dashboard",
    tagline: "3D wheel picker & Supervisor AI Command Center",
  },
  {
    index: "2.0",
    name: "Project Management",
    slug: "task-management",
    tagline: "One shared home for sprints, client deliverables, and context",
  },
  {
    index: "3.0",
    name: "Motion",
    slug: "docs-notes",
    tagline: "Docs, files, forms, and meeting memory in one organized place",
  },
  {
    index: "4.0",
    name: "Chats & Notifications",
    slug: "team-chat",
    tagline: "Project channels, direct messages, and smart alerts",
  },
  {
    index: "5.0",
    name: "Integrations & MCP",
    slug: "integrations",
    tagline: "Sync your tools and connect AI assistants via MCP safely",
  },
  {
    index: "6.0",
    name: "Org & Permissions",
    slug: "workspace",
    tagline: "Isolated workspaces, clear team roles, sessions, and data export",
  },
  {
    index: "7.0",
    name: "CRM & CRM Agent",
    slug: "crm",
    tagline: "Flexible pipelines, AI sales research, and direct delivery handoff",
  },
  {
    index: "8.0",
    name: "Finance",
    slug: "finance",
    tagline: "Invoices, cash flow, and private Books connected to your work",
  },
];

export function FeatureLayout({
  eyebrowIndex,
  eyebrowText,
  title,
  subHeroTitle,
  subHeroDesc,
  subHeroLink,
  subHeroLinkText,
  secondaryCtaText,
  secondaryCtaLink,
  mockup,
  capabilitiesTitle,
  capabilitiesDesc,
  capabilitiesGrid,
  checklistTitle,
  checklistDesc,
  checklistItems,
  currentIndex,
  sections,
  richSections,
  children,
}: FeatureLayoutProps) {
  
  // Calculate next 4 features for the bottom navigation
  const nextFeatures = [];
  for (let offset = 1; offset <= 4; offset++) {
    const idx = (currentIndex + offset) % featuresList.length;
    nextFeatures.push(featuresList[idx]);
  }

  return (
    <main className="flex-1 flex flex-col items-center">
        {/* ── SECTION 1: HERO & MOCKUP ── */}
        <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-32 lg:pt-40 pb-16 lg:pb-24 flex flex-col gap-12 text-left">
          
          {/* Eyebrow index tag */}
          <div className="text-[12px] font-mono font-semibold text-zinc-400 dark:text-zinc-600 uppercase tracking-wider">
            {eyebrowIndex} &nbsp;{eyebrowText}
          </div>

          {/* Heading */}
          <h1
            className="font-sans text-[clamp(2.5rem,5.5vw,4.25rem)] font-medium tracking-[-0.03em] leading-[1.05] text-zinc-900 dark:text-[#F7F8F8] max-w-[1100px]"
            style={{ textWrap: "balance" }}
          >
            {title}
          </h1>

          {/* Two column hook copy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-4 pt-8 border-t border-zinc-200/50 dark:border-white/[0.05]">
            <div className="lg:col-span-4">
              <h2 className="font-sans text-[20px] lg:text-[24px] font-medium tracking-[-0.03em] text-zinc-900 dark:text-[#F7F8F8] leading-tight">
                {subHeroTitle}
              </h2>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-4">
              <p className="text-[17px] lg:text-[18px] font-normal leading-[1.55] text-zinc-500 dark:text-[#8A8F98] max-w-[65ch]">
                {subHeroDesc}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {subHeroLink && (
                  <Link
                    href={subHeroLink}
                    onClick={() =>
                      trackCtaClick({
                        location: "feature_subhero",
                        label: subHeroLinkText || "Learn more",
                        href: subHeroLink,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm btn-accent text-[13px] font-semibold transition-all cursor-pointer shadow-sm"
                  >
                    {subHeroLinkText || "Try Smart Dashboard"} <ArrowRight className="size-3.5" />
                  </Link>
                )}
                {secondaryCtaText && (
                  <Link
                    href={secondaryCtaLink || subHeroLink || "#"}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-border text-foreground hover:bg-muted/50 text-[13px] font-semibold transition-all cursor-pointer"
                  >
                    {secondaryCtaText}
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Massive Mockup area - containerless aspect with bottom shadow blend */}
          <div className="w-full relative rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.52)] mt-8">
            <div className="w-full relative">
              {mockup}
              {/* Subtle hairline edge-lit boundary */}
              <div className="absolute inset-0 rounded-lg border border-zinc-200/5 dark:border-white/[0.03] pointer-events-none" />
              
              {/* Bottom shadow blend */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background/80 via-background/20 to-transparent pointer-events-none" />
            </div>
          </div>

        </section>

        {/* ── RICH COMPOSABLE FEATURE SECTIONS (if richSections provided) ── */}
        {richSections && richSections.length > 0 ? (
          richSections.map((richSec, idx) => (
            <RichFeatureSectionRenderer key={idx} section={richSec} />
          ))
        ) : sections && sections.length > 0 ? (
          sections.map((sec, secIdx) => (
            <section
              key={secIdx}
              className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28 xl:py-32 flex flex-col gap-12 text-left border-t border-zinc-200/50 dark:border-white/[0.05]"
            >
              {sec.isImageLeft ? (
                <div className="w-full flex flex-col gap-10">
                  {/* Full-width 1-line heading */}
                  <div className="w-full flex flex-col gap-2">
                    {sec.eyebrowIndex && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border/60 bg-muted/30 text-[11px] font-mono font-medium text-foreground w-fit">
                        {sec.eyebrowIndex}
                      </span>
                    )}
                    <h2 className="font-sans text-[clamp(1.85rem,3.25vw,2.85rem)] font-medium tracking-[-0.03em] leading-[1.1] text-zinc-900 dark:text-[#F7F8F8]">
                      {sec.title}
                    </h2>
                  </div>

                  {/* 2-Column Row: Left reduced image, Right subtext & tags */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Left Column: Reduced Size Image */}
                    <div className="lg:col-span-7 relative w-full rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.52)] border border-zinc-200/50 dark:border-white/[0.06] bg-zinc-950/40">
                      <div className="w-full relative">
                        {sec.lightImage && (
                          <Image
                            src={sec.lightImage}
                            alt={sec.title}
                            width={1600}
                            height={1000}
                            className="w-full h-auto object-cover object-top dark:hidden rounded-xl"
                          />
                        )}
                        {sec.darkImage && (
                          <Image
                            src={sec.darkImage}
                            alt={sec.title}
                            width={1600}
                            height={1000}
                            className="w-full h-auto object-cover object-top hidden dark:block rounded-xl"
                          />
                        )}
                        <div className="absolute inset-0 rounded-xl border border-zinc-200/5 dark:border-white/[0.03] pointer-events-none" />
                        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background/80 via-background/20 to-transparent pointer-events-none" />
                      </div>
                    </div>

                    {/* Right Column: Subtext Description & Tags */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                      <p className="text-[17px] lg:text-[18px] font-normal leading-[1.6] text-zinc-500 dark:text-[#8A8F98]">
                        {sec.desc}
                      </p>

                      {sec.tags && sec.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[12px] font-mono text-zinc-400 dark:text-zinc-500">
                          {sec.tags.map((t, tIdx) => (
                            <span key={tIdx} className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
                              <span className="font-semibold text-zinc-500 dark:text-zinc-400">{t.index}</span>
                              <span>{t.name}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : sec.isImageRight ? (
                <div className="w-full flex flex-col gap-10">
                  {/* Full-width 1-line heading */}
                  <div className="w-full flex flex-col gap-2">
                    {sec.eyebrowIndex && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border/60 bg-muted/30 text-[11px] font-mono font-medium text-foreground w-fit">
                        {sec.eyebrowIndex}
                      </span>
                    )}
                    <h2 className="font-sans text-[clamp(1.85rem,3.25vw,2.85rem)] font-medium tracking-[-0.03em] leading-[1.1] text-zinc-900 dark:text-[#F7F8F8]">
                      {sec.title}
                    </h2>
                  </div>

                  {/* 2-Column Row: Left subtext & tags, Right reduced image */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Left Column: Subtext Description & Tags */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                      <p className="text-[17px] lg:text-[18px] font-normal leading-[1.6] text-zinc-500 dark:text-[#8A8F98]">
                        {sec.desc}
                      </p>

                      {sec.tags && sec.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[12px] font-mono text-zinc-400 dark:text-zinc-500">
                          {sec.tags.map((t, tIdx) => (
                            <span key={tIdx} className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
                              <span className="font-semibold text-zinc-500 dark:text-zinc-400">{t.index}</span>
                              <span>{t.name}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Right Column: Reduced Size Image */}
                    <div className="lg:col-span-7 relative w-full rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.52)] border border-zinc-200/50 dark:border-white/[0.06] bg-zinc-950/40">
                      <div className="w-full relative">
                        {sec.lightImage && (
                          <Image
                            src={sec.lightImage}
                            alt={sec.title}
                            width={1600}
                            height={1000}
                            className="w-full h-auto object-cover object-top dark:hidden rounded-xl"
                          />
                        )}
                        {sec.darkImage && (
                          <Image
                            src={sec.darkImage}
                            alt={sec.title}
                            width={1600}
                            height={1000}
                            className="w-full h-auto object-cover object-top hidden dark:block rounded-xl"
                          />
                        )}
                        <div className="absolute inset-0 rounded-xl border border-zinc-200/5 dark:border-white/[0.03] pointer-events-none" />
                        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background/80 via-background/20 to-transparent pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* 2-Column Section Header */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 flex flex-col gap-2">
                      {sec.eyebrowIndex && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border/60 bg-muted/30 text-[11px] font-mono font-medium text-foreground w-fit">
                          {sec.eyebrowIndex}
                        </span>
                      )}
                      <h2 className="font-sans text-[clamp(2rem,3.75vw,3rem)] font-medium tracking-[-0.03em] leading-[1.08] text-zinc-900 dark:text-[#F7F8F8]">
                        {sec.title}
                      </h2>
                    </div>
                    <div className="lg:col-span-7 flex flex-col gap-4">
                      <p className="text-[17px] lg:text-[18px] font-normal leading-[1.55] text-zinc-500 dark:text-[#8A8F98] max-w-[65ch]">
                        {sec.desc}
                      </p>

                      {/* Sub-feature index tags */}
                      {sec.tags && sec.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[12px] font-mono text-zinc-400 dark:text-zinc-500">
                          {sec.tags.map((t, tIdx) => (
                            <span key={tIdx} className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
                              <span className="font-semibold text-zinc-500 dark:text-zinc-400">{t.index}</span>
                              <span>{t.name}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Interactive View Showcase Component OR Section Image Panel */}
                  {sec.isInteractiveShowcase ? (
                    <InteractiveViewShowcase />
                  ) : (
                    (sec.lightImage || sec.darkImage) && (
                      <div className="w-full relative rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.52)] mt-4">
                        <div className="w-full relative">
                          {sec.lightImage && (
                            <Image
                              src={sec.lightImage}
                              alt={sec.title}
                              width={1600}
                              height={1000}
                              className="w-full h-auto object-cover object-top dark:hidden rounded-lg"
                            />
                          )}
                          {sec.darkImage && (
                            <Image
                              src={sec.darkImage}
                              alt={sec.title}
                              width={1600}
                              height={1000}
                              className="w-full h-auto object-cover object-top hidden dark:block rounded-lg"
                            />
                          )}
                          <div className="absolute inset-0 rounded-lg border border-zinc-200/5 dark:border-white/[0.03] pointer-events-none" />
                          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background/80 via-background/20 to-transparent pointer-events-none" />
                        </div>
                      </div>
                    )
                  )}
                </>
              )}

              {/* Sub-Feature Capability Cards Grid */}
              {sec.gridItems && sec.gridItems.length > 0 && (
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${sec.gridItems.length <= 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-4'} gap-x-8 gap-y-12 mt-4`}>
                  {sec.gridItems.map((item, idx) => {
                    const IconComponent = (LucideIcons as any)[item.iconName || "Sparkles"] || LucideIcons.Sparkles;
                    return (
                      <div key={idx} className="pt-6 border-t border-zinc-200/50 dark:border-white/[0.05] flex flex-col gap-3">
                        {item.index && (
                          <span className="text-[11px] font-mono font-semibold text-zinc-400 dark:text-zinc-600">
                            {item.index}
                          </span>
                        )}
                        <div className="flex items-center gap-2 text-zinc-900 dark:text-[#F7F8F8]">
                          <IconComponent className="size-4 shrink-0" />
                          <h3 className="font-sans text-sm font-semibold tracking-tight uppercase">{item.title}</h3>
                        </div>
                        <p className="text-[13px] text-zinc-500 dark:text-[#8A8F98] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          ))
        ) : (
          /* ── SECTION 2: CAPABILITIES ── */
          <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28 xl:py-32 flex flex-col lg:flex-row gap-16 text-left border-t border-zinc-200/50 dark:border-white/[0.05]">
            <div className="w-full lg:w-1/3 shrink-0 flex flex-col gap-4">
              <h2 className="font-sans text-[clamp(2rem,4vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1] text-zinc-900 dark:text-[#F7F8F8]">
                {capabilitiesTitle}
              </h2>
              <p className="text-[15px] lg:text-[16px] text-zinc-500 dark:text-[#8A8F98] leading-[1.55] max-w-[36ch]">
                {capabilitiesDesc}
              </p>
            </div>

            {/* Capabilities Grid (4 clean top-border cards) */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
              {capabilitiesGrid.map((item, idx) => {
                const IconComponent = (LucideIcons as any)[item.iconName] || LucideIcons.Sparkles;
                return (
                  <div key={idx} className="pt-6 border-t border-zinc-200/50 dark:border-white/[0.05] flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-zinc-900 dark:text-[#F7F8F8]">
                      <IconComponent className="size-4" />
                      <h3 className="font-sans text-sm font-semibold tracking-tight uppercase">{item.title}</h3>
                    </div>
                    <p className="text-[13px] text-zinc-500 dark:text-[#8A8F98] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {children}

        {/* ── SECTION 3: CHECKLIST ── */}
        {(checklistTitle || checklistItems.length > 0) && (
        <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28 xl:py-32 flex flex-col lg:flex-row gap-16 text-left border-t border-zinc-200/50 dark:border-white/[0.05]">
          <div className="w-full lg:w-1/3 shrink-0 flex flex-col gap-6">
            <h2 className="font-sans text-[clamp(2rem,4vw,2.75rem)] font-medium tracking-[-0.03em] leading-[1.1] text-zinc-900 dark:text-[#F7F8F8]">
              {checklistTitle}
            </h2>
            {checklistDesc && (
              <p className="text-[15px] lg:text-[16px] text-zinc-500 dark:text-[#8A8F98] leading-[1.55] max-w-[36ch]">
                {checklistDesc}
              </p>
            )}
            <div className="flex flex-col gap-2 pt-2">
              <Link
                href={subHeroLink || "/waitlist"}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm btn-accent text-[13px] font-semibold transition-all cursor-pointer shadow-sm w-fit"
              >
                Start Free with {eyebrowText} &nbsp;→
              </Link>
              <span className="text-[12px] text-muted-foreground italic">
                Free forever for small teams. No credit card required.
              </span>
            </div>
          </div>

          {/* Checklist list */}
          <div className="flex-1 flex flex-col gap-6">
            {checklistItems.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="size-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="size-3.5" />
                </div>
                <p className="text-[14px] text-zinc-600 dark:text-zinc-400 leading-relaxed font-normal">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* ── SECTION 4: BOTTOM FEATURE NAVIGATION GRID ── */}
        <section className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28 border-t border-zinc-200/50 dark:border-white/[0.05]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
            {nextFeatures.map((f) => (
              <div key={f.slug} className="flex flex-col gap-3 text-left">
                <span className="text-[11px] font-mono font-semibold text-zinc-400 dark:text-zinc-600">
                  {f.index} &nbsp;{f.name}
                </span>
                <h4 className="font-sans text-sm font-semibold tracking-tight text-zinc-900 dark:text-[#F7F8F8] leading-snug">
                  {f.tagline}
                </h4>
                <Link
                  href={`/features/${f.slug}`}
                  className="text-[12px] font-semibold text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-[#F7F8F8] transition-colors mt-2"
                >
                  Learn more &nbsp;→
                </Link>
              </div>
            ))}
          </div>
        </section>

      </main>
  );
}
