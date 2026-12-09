import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NowItem, NowTab } from "@/_lib/now";
import { NowCover } from "./now-cover";
import { PlatformIcon } from "./platform-icon";

/**
 * Unified editorial card used across every Now grid (blog, changelog, press,
 * social, video) so all cards share the same 16:10 cover -> category -> title
 * -> 2-line excerpt cadence.
 */
function NowEditorialCard({ item, isLatest }: { item: NowItem; isLatest?: boolean }) {
  const categoryLabel =
    item.kind === "changelog"
      ? item.badge || "Changelog"
      : item.kind === "press"
      ? item.author || item.channel
      : item.channel || "Blog";

  const content = (
    <>
      {item.image ? (
        <NowCover
          src={item.image}
          alt={item.title}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          objectPosition={item.kind === "press" ? "object-center" : "object-top"}
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/10] w-full flex-col justify-between rounded-md border border-border/70 bg-card p-5 transition-[border-color] duration-200 ease-out group-hover:border-foreground/25"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {item.badge || item.channel}
            </span>
            {item.kind === "press" && (
              <PlatformIcon platform={item.platform} className="size-4 text-muted-foreground/60" />
            )}
          </div>
          <span className="font-display text-lg font-semibold leading-snug tracking-tight text-foreground/80 line-clamp-2">
            {item.title}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col pt-4 text-left">
        <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-muted-foreground">
          {item.kind === "changelog" && isLatest && (
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-[var(--color-marigold)]"
            />
          )}
          {item.kind === "press" && (
            <PlatformIcon platform={item.platform} className="size-3.5 shrink-0" />
          )}
          <span className="truncate">{categoryLabel}</span>
          {item.date && (
            <>
              <span aria-hidden="true">·</span>
              <span className="shrink-0">{item.date}</span>
            </>
          )}
        </p>

        <h3 className="mt-1.5 font-display text-[17px] sm:text-[18px] font-semibold leading-[1.3] tracking-tight text-foreground transition-colors duration-200 group-hover:text-muted-foreground line-clamp-2">
          {item.title}
        </h3>

        {item.excerpt && (
          <p className="mt-2 text-[13.5px] leading-[1.55] text-muted-foreground line-clamp-2">
            {item.excerpt}
          </p>
        )}
      </div>
    </>
  );

  if (!item.href) {
    return <article className="flex h-full flex-col text-left">{content}</article>;
  }

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col text-left transition-transform duration-150 ease-out active:scale-[0.99]"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      className="group flex h-full flex-col text-left transition-transform duration-150 ease-out active:scale-[0.99]"
    >
      {content}
    </Link>
  );
}

function EditorialGrid({ items }: { items: NowItem[] }) {
  const latestChangelog = items.find((item) => item.kind === "changelog")?.slug;
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <NowEditorialCard
          key={`${item.kind}-${item.slug}`}
          item={item}
          isLatest={item.kind === "changelog" && item.slug === latestChangelog}
        />
      ))}
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold tracking-tight text-balance text-foreground">
      {title}
    </h2>
  );
}

function ViewAll({ label, onViewAll }: { label: string; onViewAll: () => void }) {
  return (
    <button
      onClick={onViewAll}
      className="mt-12 inline-flex items-center gap-1.5 text-[15px] text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer active:scale-[0.97]"
    >
      {label}
      <ArrowRight className="size-4" aria-hidden="true" />
    </button>
  );
}

/**
 * Changelog strip: horizontal dot timeline, connected hairline, Marigold
 * on the newest release, mono uppercase dates.
 */
function ChangelogStrip({ items }: { items: NowItem[] }) {
  return (
    <div>
      <div className="relative hidden md:block" aria-hidden="true">
        <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-border" />
        <div className="relative grid grid-cols-4">
          {items.map((item, index) => (
            <div key={item.slug}>
              <span
                className={`block size-2.5 rounded-full ring-4 ring-background ${
                  index === 0 ? "bg-[var(--color-marigold)]" : "bg-muted-foreground/50"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-0 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={item.href ?? "/now"}
            className="group flex flex-col text-left transition-transform duration-150 ease-out active:scale-[0.99]"
          >
            <span
              aria-hidden="true"
              className="mb-5 block size-2 rounded-full bg-muted-foreground/50 md:hidden"
            />
            <h3 className="font-display text-[17px] font-medium leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-muted-foreground">
              {item.title}
            </h3>
            {item.excerpt && (
              <p className="mt-2.5 text-[15px] leading-[1.6] text-muted-foreground line-clamp-2">
                {item.excerpt}
              </p>
            )}
            <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.08em] text-muted-foreground">
              {item.date}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * The All view: each section is fully independent, no cross-section
 * deduplication. Latest shows 2 from each kind. Changelog, Press, and
 * Recent each pull from their own full sorted lists.
 */
export function AllSections({
  items,
  onViewAll,
}: {
  items: NowItem[];
  onViewAll: (tab: NowTab) => void;
}) {
  const latest = [
    ...items.filter((i) => i.kind === "changelog").slice(0, 2),
    ...items.filter((i) => i.kind === "blog").slice(0, 2),
    ...items.filter((i) => i.kind === "press").slice(0, 2),
  ].sort((a, b) => b.timestamp - a.timestamp);

  const changelogItems = items.filter((i) => i.kind === "changelog").slice(0, 4);
  const pressItems = items.filter((i) => i.kind === "press").slice(0, 6);
  const recent = items.slice(0, 12);

  return (
    <div className="flex flex-col gap-24 lg:gap-32">
      {latest.length > 0 && <EditorialGrid items={latest} />}

      {changelogItems.length > 0 && (
        <section aria-label="Changelog">
          <SectionHeader title="Changelog" />
          <div className="mt-10">
            <ChangelogStrip items={changelogItems} />
          </div>
          <ViewAll label="View all" onViewAll={() => onViewAll("Changelog")} />
        </section>
      )}

      {pressItems.length > 0 && (
        <section aria-label="Press">
          <SectionHeader title="Press" />
          <div className="mt-10">
            <EditorialGrid items={pressItems} />
          </div>
          <ViewAll label="View all" onViewAll={() => onViewAll("Press")} />
        </section>
      )}

      {recent.length > 0 && (
        <section aria-label="Recent">
          <SectionHeader title="Recent" />
          <div className="mt-10">
            <EditorialGrid items={recent} />
          </div>
        </section>
      )}
    </div>
  );
}

/**
 * Changelog tab: date rail on the left, release cover + title + summary
 * on the right.
 */
function ChangelogTimeline({ items }: { items: NowItem[] }) {
  return (
    <ol className="flex flex-col">
      {items.map((item, index) => (
        <li
          key={item.slug}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-10 first:pt-0 last:pb-0 border-t border-border first:border-t-0"
        >
          <div className="md:col-span-3">
            <p className="flex items-center gap-2.5 font-mono text-[13px] tracking-wide text-foreground">
              <span
                aria-hidden="true"
                className={`size-1.5 shrink-0 rounded-full ${
                  index === 0 ? "bg-[var(--color-marigold)]" : "bg-border"
                }`}
              />
              {item.date}
            </p>
            {item.badge && (
              <p className="mt-2 pl-4 font-mono text-[12px] tracking-wide text-muted-foreground">
                {item.badge}
              </p>
            )}
          </div>
          <div className="md:col-span-9">
            <Link
              href={item.href ?? "/now"}
              className="group flex flex-col text-left transition-transform duration-150 ease-out active:scale-[0.99]"
            >
              {item.image && (
                <NowCover
                  src={item.image}
                  alt={item.title}
                  sizes="(max-width: 768px) 100vw, 672px"
                />
              )}
              <h3 className="font-display text-[clamp(1.4rem,2.5vw,1.9rem)] font-semibold tracking-tight text-balance text-foreground transition-colors duration-200 group-hover:text-muted-foreground mt-6">
                {item.title}
              </h3>
            </Link>
            {item.excerpt && (
              <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground line-clamp-2 max-w-[65ch]">
                {item.excerpt}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export type NowGridVariant = "editorial" | "timeline" | "press";

export function NowGrid({ items, variant }: { items: NowItem[]; variant: NowGridVariant }) {
  if (variant === "timeline") return <ChangelogTimeline items={items} />;
  return <EditorialGrid items={items} />;
}
