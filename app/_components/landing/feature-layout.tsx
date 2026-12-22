"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { InteractiveViewShowcase } from "@/_components/landing/interactive-view-showcase";
import {
  RichFeatureSectionRenderer,
  type RichFeatureSection,
} from "@/_components/landing/feature-sections";
import { trackCtaClick } from "@/_lib/analytics";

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
        <section className="relative z-10 site-container page-hero flex flex-col gap-10 text-left">
          
          {/* Eyebrow index tag */}
          <div className="type-eyebrow font-mono">
            {eyebrowIndex} &nbsp;{eyebrowText}
          </div>

          {/* Heading */}
          <h1 className="type-h1 max-w-[1100px]">
            {title}
          </h1>

          {/* Two column hook copy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-2 pt-2">
            <div className="lg:col-span-4">
              <h2 className="type-h3">
                {subHeroTitle}
              </h2>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-4">
              <p className="type-lead max-w-[65ch]">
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
                    className="btn-pill-primary gap-1.5"
                  >
                    {subHeroLinkText || "Try Smart Dashboard"} <ArrowRight className="size-3.5" />
                  </Link>
                )}
                {secondaryCtaText && (
                  <Link
                    href={secondaryCtaLink || subHeroLink || "#"}
                    className="btn-pill-secondary gap-1.5"
                  >
                    {secondaryCtaText}
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Massive Mockup area */}
          <div className="w-full relative surface-frame mt-6">
            <div className="w-full relative">
              {mockup}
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
              className="relative z-10 site-container page-section flex flex-col gap-12 text-left"
            >
              {sec.isImageLeft ? (
                <div className="w-full flex flex-col gap-10">
                  {/* Full-width 1-line heading */}
                  <div className="w-full flex flex-col gap-2">
                    {sec.eyebrowIndex && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border bg-muted/40 text-[11px] font-mono font-medium text-foreground w-fit">
                        {sec.eyebrowIndex}
                      </span>
                    )}
                    <h2 className="type-h2">
                      {sec.title}
                    </h2>
                  </div>

                  {/* 2-Column Row: Left reduced image, Right subtext & tags */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Left Column: Reduced Size Image */}
                    <div className="lg:col-span-7 relative w-full surface-frame">
                      <div className="w-full relative">
                        {sec.lightImage && (
                          <Image
                            src={sec.lightImage}
                            alt={sec.title}
                            width={1600}
                            height={1000}
                            className="w-full h-auto object-cover object-top dark:hidden rounded-sm"
                          />
                        )}
                        {sec.darkImage && (
                          <Image
                            src={sec.darkImage}
                            alt={sec.title}
                            width={1600}
                            height={1000}
                            className="w-full h-auto object-cover object-top hidden dark:block rounded-sm"
                          />
                        )}
                        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background/80 via-background/20 to-transparent pointer-events-none" />
                      </div>
                    </div>

                    {/* Right Column: Subtext Description & Tags */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                      <p className="type-lead">
                        {sec.desc}
                      </p>

                      {sec.tags && sec.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[12px] font-mono text-muted-foreground">
                          {sec.tags.map((t, tIdx) => (
                            <span key={tIdx} className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
                              <span className="font-semibold text-foreground/80">{t.index}</span>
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
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border bg-muted/40 text-[11px] font-mono font-medium text-foreground w-fit">
                        {sec.eyebrowIndex}
                      </span>
                    )}
                    <h2 className="type-h2">
                      {sec.title}
                    </h2>
                  </div>

                  {/* 2-Column Row: Left subtext & tags, Right reduced image */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Left Column: Subtext Description & Tags */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                      <p className="type-lead">
                        {sec.desc}
                      </p>

                      {sec.tags && sec.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[12px] font-mono text-muted-foreground">
                          {sec.tags.map((t, tIdx) => (
                            <span key={tIdx} className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
                              <span className="font-semibold text-foreground/80">{t.index}</span>
                              <span>{t.name}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Right Column: Reduced Size Image */}
                    <div className="lg:col-span-7 relative w-full surface-frame">
                      <div className="w-full relative">
                        {sec.lightImage && (
                          <Image
                            src={sec.lightImage}
                            alt={sec.title}
                            width={1600}
                            height={1000}
                            className="w-full h-auto object-cover object-top dark:hidden rounded-sm"
                          />
                        )}
                        {sec.darkImage && (
                          <Image
                            src={sec.darkImage}
                            alt={sec.title}
                            width={1600}
                            height={1000}
                            className="w-full h-auto object-cover object-top hidden dark:block rounded-sm"
                          />
                        )}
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
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border bg-muted/40 text-[11px] font-mono font-medium text-foreground w-fit">
                          {sec.eyebrowIndex}
                        </span>
                      )}
                      <h2 className="type-h2">
                        {sec.title}
                      </h2>
                    </div>
                    <div className="lg:col-span-7 flex flex-col gap-4">
                      <p className="type-lead max-w-[65ch]">
                        {sec.desc}
                      </p>

                      {/* Sub-feature index tags */}
                      {sec.tags && sec.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-[12px] font-mono text-muted-foreground">
                          {sec.tags.map((t, tIdx) => (
                            <span key={tIdx} className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
                              <span className="font-semibold text-foreground/80">{t.index}</span>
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
                      <div className="w-full relative surface-frame mt-4">
                        <div className="w-full relative">
                          {sec.lightImage && (
                            <Image
                              src={sec.lightImage}
                              alt={sec.title}
                              width={1600}
                              height={1000}
                              className="w-full h-auto object-cover object-top dark:hidden rounded-sm"
                            />
                          )}
                          {sec.darkImage && (
                            <Image
                              src={sec.darkImage}
                              alt={sec.title}
                              width={1600}
                              height={1000}
                              className="w-full h-auto object-cover object-top hidden dark:block rounded-sm"
                            />
                          )}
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
                      <div key={idx} className="pt-6 border-t border-border flex flex-col gap-3">
                        {item.index && (
                          <span className="text-[11px] font-mono font-semibold text-muted-foreground">
                            {item.index}
                          </span>
                        )}
                        <div className="flex items-center gap-2 text-foreground">
                          <IconComponent className="size-4 shrink-0" />
                          <h3 className="font-display text-sm font-semibold tracking-tight uppercase">{item.title}</h3>
                        </div>
                        <p className="text-[13px] text-muted-foreground leading-relaxed">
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
          <section className="relative z-10 site-container page-section flex flex-col lg:flex-row gap-16 text-left">
            <div className="w-full lg:w-1/3 shrink-0 flex flex-col gap-4">
              <h2 className="type-h2">
                {capabilitiesTitle}
              </h2>
              <p className="type-lead max-w-[36ch]">
                {capabilitiesDesc}
              </p>
            </div>

            {/* Capabilities Grid (4 clean top-border cards) */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
              {capabilitiesGrid.map((item, idx) => {
                const IconComponent = (LucideIcons as any)[item.iconName] || LucideIcons.Sparkles;
                return (
                  <div key={idx} className="pt-6 border-t border-border flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-foreground">
                      <IconComponent className="size-4" />
                      <h3 className="font-display text-sm font-semibold tracking-tight uppercase">{item.title}</h3>
                    </div>
                    <p className="text-[13px] text-muted-foreground leading-relaxed">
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
        <section className="relative z-10 site-container page-section flex flex-col lg:flex-row gap-16 text-left">
          <div className="w-full lg:w-1/3 shrink-0 flex flex-col gap-6">
            <h2 className="type-h2">
              {checklistTitle}
            </h2>
            {checklistDesc && (
              <p className="type-lead max-w-[36ch]">
                {checklistDesc}
              </p>
            )}
            <div className="flex flex-col gap-2 pt-2">
              <Link
                href={subHeroLink || "/waitlist"}
                className="btn-pill-primary gap-1.5 w-fit"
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
                <p className="text-[14px] text-muted-foreground leading-relaxed font-normal">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* ── SECTION 4: BOTTOM FEATURE NAVIGATION GRID ── */}
        <section className="relative z-10 site-container page-section">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
            {nextFeatures.map((f) => (
              <div key={f.slug} className="flex flex-col gap-3 text-left">
                <span className="text-[11px] font-mono font-semibold text-muted-foreground">
                  {f.index} &nbsp;{f.name}
                </span>
                <h4 className="font-display text-sm font-semibold tracking-tight text-foreground leading-snug">
                  {f.tagline}
                </h4>
                <Link
                  href={`/features/${f.slug}`}
                  className="text-[12px] font-semibold text-muted-foreground hover:text-foreground transition-colors mt-2"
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
