import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

/** Layout shared by the policy pages, matching /terms and /privacy. */
export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
}

export function legalMetadata(title: string, description: string, path: string): Metadata {
  return { title, description, alternates: { canonical: `https://keilhq.in${path}` } };
}

export function LegalDoc({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <main className="flex-1 flex flex-col page-hero pb-20 sm:pb-28">
      <section className="site-container-reading">
        <div className="w-full">
          <div className="mb-12 flex flex-col items-start gap-4">
            <Link href="/legal" className="type-eyebrow hover:text-foreground transition-colors">
              Legal
            </Link>
            <h1 className="type-h1-sub">{title}</h1>
            <p className="text-[15px] text-muted-foreground leading-relaxed">Last updated: {updated}</p>
          </div>

          <div className="flex flex-col gap-10 text-[15px] leading-relaxed text-muted-foreground border-t border-border pt-10">
            {sections.map((section, i) => (
              <section key={section.heading} className="flex flex-col gap-3">
                <h2 className="text-[18px] font-semibold text-foreground tracking-tight font-display">
                  {i + 1}. {section.heading}
                </h2>
                {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {section.bullets && (
                  <ul className="list-disc pl-5 flex flex-col gap-2">
                    {section.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
                {section.links && (
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {section.links.map((l) =>
                      l.href.startsWith("mailto:") ? (
                        <a key={l.href} href={l.href} className="text-foreground underline underline-offset-4">
                          {l.label}
                        </a>
                      ) : (
                        <Link key={l.href} href={l.href} className="text-foreground underline underline-offset-4">
                          {l.label}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
