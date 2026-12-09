import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/_lib/case-studies";
import { CaseStudyCover } from "@/_components/landing/case-study-cover";
import { FinalCta } from "@/_components/landing/final-cta";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getCaseStudyBySlug(slug);
  if (!story) return {};

  const title = `${story.title} | Case Study`;
  const canonicalUrl = `https://keilhq.in/case-studies/${story.slug}`;

  return {
    title,
    description: story.summary,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | KeilHQ`,
      description: story.summary,
      url: canonicalUrl,
      siteName: "KeilHQ",
      images: [
        {
          url: story.coverImage,
          width: 1600,
          height: 1000,
          alt: story.title,
        },
      ],
      locale: "en_US",
      type: "article",
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getCaseStudyBySlug(slug);
  if (!story) notFound();

  return (
    <main className="flex-1 flex flex-col">
      {/* Centered Editorial Header */}
      <header className="w-full max-w-[1000px] mx-auto px-6 sm:px-8 pt-28 sm:pt-36 pb-12 sm:pb-16 text-center">
        <div className="flex items-center justify-center gap-3 text-[13px] text-muted-foreground mb-5">
          <span>{story.date}</span>
          <span>·</span>
          <span>{story.category}</span>
          <span>·</span>
          <span className="font-medium text-foreground/80">
            {story.customerName}
          </span>
        </div>

        <h1
          className="font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-medium tracking-[-0.035em] leading-[1.08] text-foreground mx-auto max-w-[22ch]"
          style={{ textWrap: "balance" }}
        >
          {story.title}
        </h1>

        <p className="mt-5 text-[15.5px] sm:text-[17px] leading-[1.6] text-muted-foreground max-w-[54ch] mx-auto text-pretty">
          {story.summary}
        </p>
      </header>

      {/* 3-Panel Editorial Cover Strip */}
      <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {story.gallery.map((item, idx) => (
            <div
              key={`${story.slug}-gallery-${idx}`}
              className="w-full aspect-[16/10] rounded-sm overflow-hidden border border-border/80 bg-card"
            >
              <CaseStudyCover
                bgImage={item.bg}
                mockupImage={item.image}
                alt={item.alt}
                variant="gallery"
                priority={idx === 0}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Story Sections + Asymmetric 8:4 Visual Spreads */}
      <article className="w-full flex flex-col gap-20 sm:gap-28 pb-20 sm:pb-28">
        {story.sections.map((sec, idx) => (
          <div key={`${story.slug}-sec-${idx}`} className="flex flex-col gap-14 sm:gap-20">
            {/* Narrow Centered Story Column */}
            <div className="w-full max-w-[680px] mx-auto px-6 text-left">
              <h2 className="font-display text-[clamp(1.65rem,3vw,2.25rem)] font-medium tracking-[-0.025em] leading-[1.15] text-foreground mb-5">
                {sec.heading}
              </h2>

              <p className="text-[17px] sm:text-[18.5px] font-medium leading-[1.5] text-foreground mb-6 text-pretty">
                {sec.lead}
              </p>

              <div className="flex flex-col gap-5">
                {sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15.5px] sm:text-[16px] leading-[1.7] text-muted-foreground text-pretty"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Asymmetric 8:4 Two-Image Editorial Spread */}
            {sec.spread && (
              <div className="w-full max-w-[1120px] mx-auto px-6 sm:px-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  {/* Left Wide Frame */}
                  <figure className="md:col-span-8 flex flex-col gap-3 text-left">
                    <div className="w-full aspect-[16/11] rounded-sm overflow-hidden border border-border/80 bg-card">
                      <CaseStudyCover
                        bgImage={sec.spread.leftBg}
                        mockupImage={sec.spread.leftImage}
                        alt={sec.spread.leftCaption}
                        variant="hero"
                      />
                    </div>
                    <figcaption className="text-[12.5px] leading-[1.5] text-muted-foreground">
                      {sec.spread.leftCaption}
                    </figcaption>
                  </figure>

                  {/* Right Offset Detail Frame */}
                  <figure className="md:col-span-4 md:mt-16 flex flex-col gap-3 text-left">
                    <div className="w-full aspect-square rounded-sm overflow-hidden border border-border/80 bg-card">
                      <CaseStudyCover
                        bgImage={sec.spread.rightBg}
                        mockupImage={sec.spread.rightImage}
                        alt={sec.spread.rightCaption}
                        variant="card"
                      />
                    </div>
                    <figcaption className="text-[12.5px] leading-[1.5] text-muted-foreground">
                      {sec.spread.rightCaption}
                    </figcaption>
                  </figure>
                </div>
              </div>
            )}
          </div>
        ))}
      </article>

      <FinalCta />
    </main>
  );
}

