import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getBlogPost, getBlogPosts } from "@/_lib/content";
import {
  DocumentRenderer,
  createHeadingSlugger,
  getNodeText,
  type DocumentNode,
} from "@/_components/now/document-renderer";
import { BlogTocDesktop, BlogTocMobile, type TocEntry } from "@/_components/now/blog-toc";

const ChatMockup1 = () => (
  <div className="w-full max-w-lg my-6 border border-border bg-card rounded-sm p-6 flex flex-col gap-4 font-sans select-none text-left">
    <div className="flex items-center justify-between pb-3 border-b border-border">
      <div className="flex items-center gap-2">
        <div className="size-6 rounded-full bg-[var(--color-copper)]/10 text-[var(--color-copper)] flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current" strokeWidth={2.5}>
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="text-[12px] font-semibold text-foreground font-display">KeilHQ AI</span>
      </div>
      <span className="text-[10px] text-muted-foreground font-sans">active just now</span>
    </div>

    <div className="flex flex-col gap-3">
      <div className="self-end max-w-[85%] bg-primary text-primary-foreground rounded-sm px-3 py-2 text-[13px]">
        Hey KeilHQ! Help me plan for the marathon I registered for please!
      </div>
      <div className="self-start max-w-[85%] bg-secondary text-secondary-foreground rounded-sm px-3 py-2 text-[13px] border border-border flex flex-col gap-1">
        <span className="font-semibold text-foreground text-[11px] uppercase tracking-wider block font-display">
          KeilHQ
        </span>
        <span>Got it, I pulled everything up for you.</span>
      </div>
    </div>
  </div>
);

const ChatMockup2 = () => (
  <div className="w-full max-w-lg my-6 border border-border bg-card rounded-sm p-6 flex flex-col gap-4 font-sans select-none text-left">
    <div className="flex items-center justify-between pb-3 border-b border-border">
      <div className="flex items-center gap-2">
        <div className="size-6 rounded-full bg-[var(--color-copper)]/10 text-[var(--color-copper)] flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current" strokeWidth={2.5}>
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="text-[12px] font-semibold text-foreground font-display">KeilHQ AI</span>
      </div>
      <span className="text-[10px] text-muted-foreground font-sans">active just now</span>
    </div>

    <div className="flex flex-col gap-3">
      <div className="self-end max-w-[85%] bg-primary text-primary-foreground rounded-sm px-3 py-2 text-[13px]">
        My goal is 3:15. Can you map out my mile by mile splits?
      </div>

      <div className="self-start max-w-[90%] bg-secondary text-secondary-foreground rounded-sm px-3.5 py-3.5 text-[13px] border border-border flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-foreground text-[11px] uppercase tracking-wider block font-display">
            KeilHQ
          </span>
          <span>Based on Chicago&apos;s elevation and a 3:15 goal, here are your key splits:</span>
        </div>

        <table className="w-full border-collapse text-left text-xs mt-1">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-1.5 font-semibold">Mile</th>
              <th className="py-1.5 font-semibold">Pace</th>
              <th className="py-1.5 font-semibold">Clock</th>
            </tr>
          </thead>
          <tbody>
            {[
              { mile: "1", pace: "7:20", clock: "7:20" },
              { mile: "2", pace: "7:23", clock: "14:43" },
              { mile: "3", pace: "7:22", clock: "22:05" },
              { mile: "4-10", pace: "7:25", clock: "1:13:40" },
              { mile: "11-20", pace: "7:26", clock: "2:28:00" },
              { mile: "21-25", pace: "7:28", clock: "3:05:20" },
              { mile: "26.2", pace: "7:20", clock: "3:14:55" },
            ].map((row) => (
              <tr key={row.mile} className="border-b border-border/40 text-foreground">
                <td className="py-1.5">{row.mile}</td>
                <td className="py-1.5">{row.pace}</td>
                <td className="py-1.5">{row.clock}</td>
              </tr>
            ))}
            <tr className="font-semibold text-foreground border-t border-border">
              <td className="py-1.5">Avg/Total</td>
              <td className="py-1.5">7:26/mi</td>
              <td className="py-1.5">3:14:55</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

function extractToc(nodes: DocumentNode[]): TocEntry[] {
  const toc: TocEntry[] = [];
  const getHeadingId = createHeadingSlugger();
  for (const node of nodes) {
    if (node.type === "heading") {
      const text = getNodeText(node).trim();
      const id = getHeadingId(text);
      if (id && (node.level === 2 || node.level === 3)) {
        toc.push({
          id,
          text,
          level: node.level,
        });
      }
    }
  }
  return toc;
}

function formatPostDate(input: string | undefined): string {
  if (!input) return "";
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export async function BlogArticle({ slug }: { slug: string }) {
  const postData = await getBlogPost(slug);

  if (!postData) {
    notFound();
  }

  const post = {
    slug,
    tag: (postData.category as string) || "Updates",
    title: (postData.title as string) || "",
    excerpt: (postData.excerpt as string) || "",
    author: (postData.author as string) || "KeilHQ Team",
    date: formatPostDate(postData.publishedDate as string | undefined),
    image: (postData.coverImage as string) || "/mockups/blog1.png",
    readTime: (postData.readingTime as string) || "5 min read",
  };

  const contentAST = ((await postData.content()) || []) as DocumentNode[];
  const toc = slug === "the-plan-behind-the-315" ? [] : extractToc(contentAST);

  const allPosts = await getBlogPosts();
  const keepReading = [...allPosts]
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const ta = Date.parse((a.entry?.publishedDate as string) || "") || 0;
      const tb = Date.parse((b.entry?.publishedDate as string) || "") || 0;
      return tb - ta;
    })
    .slice(0, 3);

  return (
    <main className="flex-1 flex flex-col">
      {/* ── ARTICLE HEADER ── */}
      <header className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-28 md:pt-36 pb-8">
        <div className="flex items-center justify-between gap-4 text-[13px] text-muted-foreground mb-5">
          <div className="flex items-center gap-1.5">
            <Link href="/now?tab=blogs" className="hover:text-foreground transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-foreground/80">{post.tag}</span>
          </div>
          {post.date ? <time className="shrink-0">{post.date}</time> : null}
        </div>

        <h1 className="font-display text-[clamp(1.875rem,4vw,3rem)] font-semibold tracking-[-0.025em] leading-[1.12] text-foreground text-balance max-w-4xl">
          {post.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px] text-muted-foreground">
          <span>{post.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>{post.author}</span>
        </div>

        <div className="mt-8 border-b border-border" />
      </header>

      {/* ── TWO-COLUMN BODY: STICKY TOC LEFT | HERO + PROSE RIGHT ── */}
      <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-0 lg:gap-16 items-start">
          {/* Left Sticky Rail (Desktop) */}
          <BlogTocDesktop items={toc} />

          {/* Right Content Column */}
          <article className="w-full max-w-3xl min-w-0">
            {/* Mobile Collapsible "In this guide" */}
            <BlogTocMobile items={toc} />
            {/* Hero Media */}
            <div className="w-full relative rounded-sm overflow-hidden border border-border bg-card aspect-[16/9] mb-10">
              {slug === "the-plan-behind-the-315" ? (
                <video
                  src="/launch.webm"
                  poster="/mockups/blog1.png"
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 700px"
                  className="object-cover object-center"
                />
              )}
            </div>

            {slug === "the-plan-behind-the-315" ? (
              <div className="flex flex-col gap-6 text-[16px] leading-[1.7] text-foreground/90">
                <p>
                  The first time Maddie really misjudged her running pace, it was Chicago.
                </p>
                <p>
                  Sixteen weeks of training had gone into that day - early mornings, long runs, consistency and discipline. Her race day fueling plan wasn&apos;t ready and the race turned painful early. She finished well off her goal time, and it stung.
                </p>
                <p>
                  The harder problem was one she didn&apos;t realize until later. In a marathon, your pace per mile - your splits - have to be almost surgically consistent. A few seconds off in either direction compounds across 26.2 miles into minutes you can&apos;t get back. The pace that felt steady on her hilly San Francisco routes meant something different on Chicago&apos;s flat asphalt, and she&apos;d guessed wrong on the conversion.
                </p>
                <p>
                  This time would be different. She had a coach who already knew her entire history, without any setup.
                </p>
                <p>
                  Two years and a few marathons later, she had a new number to chase: 3:15, the time she needed to qualify for the Boston Marathon with a safe buffer. The course was again flat and net-downhill. The same conversion problem was waiting for her.
                </p>
                <p>
                  This time she didn&apos;t guess. She asked KeilHQ.
                </p>

                <ChatMockup1 />

                <p>
                  She didn&apos;t paste in the course profile. She didn&apos;t re-type her recent run history. She didn&apos;t explain that she lives in San Francisco but the race was elsewhere. KeilHQ had been quietly building context from the things she was already doing - the registration email in her inbox, the training plan open in another tab, the elevation map she&apos;d pulled up the week before. By the time she asked, the picture was already there. A short, half-thought question was enough to get back a mile-by-mile training plan, adjusted for the terrain.
                </p>
                <blockquote className="border-l-2 border-border pl-5 py-1 text-muted-foreground my-2">
                  &ldquo;I asked it one question and it knew everything else. I didn&apos;t have to re-explain my life.&rdquo;
                </blockquote>
                <p>
                  The pace plan was the headline, but it wasn&apos;t the only thing. Across the sixteen weeks, KeilHQ filled in the smaller decisions she didn&apos;t want to keep making from scratch: what to eat the night before a long run, when to take her last real meal before a 5 a.m. start, how many recovery days a peak week actually needed. A steady second opinion, in the background, that knew her training block as well as she did.
                </p>
                <p>
                  When race day came, she turned the mile-by-mile plan into a phone lock screen so she could glance at it mid-race without unlocking. The numbers held.
                </p>

                <ChatMockup2 />
              </div>
            ) : (
              <div className="flex flex-col gap-5 text-[16px] leading-[1.7] text-foreground/90">
                <DocumentRenderer document={contentAST} />
              </div>
            )}
          </article>
        </div>
      </section>

      {/* ── KEEP READING (3-CARD GRID) ── */}
      {keepReading.length > 0 ? (
        <section className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pb-24">
          <div className="border-t border-border pt-14">
            <h2 className="font-display text-[22px] font-semibold tracking-tight text-foreground mb-8">
              Keep reading
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
              {keepReading.map((item) => {
                const title = (item.entry?.title as string) || item.slug;
                const excerpt = (item.entry?.excerpt as string) || "";
                const category = (item.entry?.category as string) || "Blog";
                const coverImage = (item.entry?.coverImage as string) || "";

                return (
                  <Link
                    key={item.slug}
                    href={`/now/${item.slug}`}
                    className="group flex flex-col text-left"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border bg-card mb-4">
                      {coverImage ? (
                        <Image
                          src={coverImage}
                          alt={title}
                          fill
                          sizes="(max-width: 768px) 100vw, 380px"
                          className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-display text-lg font-semibold text-muted-foreground">
                          KeilHQ
                        </div>
                      )}
                    </div>
                    <span className="text-[12px] text-muted-foreground mb-1.5">
                      {category}
                    </span>
                    <h3 className="font-display text-[17px] font-semibold leading-snug text-foreground group-hover:text-foreground/75 transition-colors line-clamp-2">
                      {title}
                    </h3>
                    {excerpt ? (
                      <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground line-clamp-3">
                        {excerpt}
                      </p>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
