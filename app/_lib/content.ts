import smartDashboard from "@/_content/features/smart-dashboard/index.json";
import aiIntelligence from "@/_content/features/ai-intelligence/index.json";
import taskManagement from "@/_content/features/task-management/index.json";
import docsNotes from "@/_content/features/docs-notes/index.json";
import inbox from "@/_content/features/inbox/index.json";
import teamChat from "@/_content/features/team-chat/index.json";
import integrations from "@/_content/features/integrations/index.json";
import workspace from "@/_content/features/workspace/index.json";
import crm from "@/_content/features/crm/index.json";
import finance from "@/_content/features/finance/index.json";
import { cache } from "react";
import rawBlogData from "../_content/__generated__/blog.json";
import rawChangelogData from "../_content/__generated__/changelog.json";
import rawPressData from "../_content/__generated__/press.json";
import type { UnfurledLink } from "./unfurl";
import { PLATFORM_LABELS } from "./unfurl";

type ContentRecord = { slug: string; entry: Record<string, any> };

const blogData = rawBlogData as ContentRecord[];
const changelogData = rawChangelogData as ContentRecord[];

export interface PressRecord {
  slug: string;
  entry: {
    title: string;
    headline?: string | null;
    platform: "linkedin" | "instagram" | "x" | "news" | "youtube" | "podcast";
    url: string;
    thumbnail: string | null;
    excerpt: string | null;
    publishedDate: string | null;
    featured: boolean;
  };
  unfurled: UnfurledLink | null;
}

export const getBlogPosts = cache(async () => {
  return blogData;
});

export const getBlogPost = cache(async (slug: string): Promise<Record<string, any> | null> => {
  const post = blogData.find((p) => p.slug === slug);
  if (!post) return null;
  const entry = { ...post.entry };
  return {
    ...entry,
    content: async () => entry.content as any,
  };
});

function getNodeText(node: any): string {
  if (!node) return "";
  if (typeof node.text === "string") return node.text;
  if (node.type === "text") return node.value || "";
  if (node.children) {
    return node.children.map(getNodeText).join("");
  }
  return "";
}

export const getChangelogs = cache(async () => {
  const entries = [];
  for (const item of changelogData) {
    const { slug, entry } = item as any;
    const children = entry.content || [];

    const firstHeadingIndex = children.findIndex((child: any) => child.type === "heading");
    const summaryChildren = firstHeadingIndex > -1 ? children.slice(0, firstHeadingIndex) : children;

    const summaryNode = {
      type: "document",
      children: summaryChildren,
    };

    const improvements: string[] = [];
    const fixes: string[] = [];
    const api: string[] = [];
    const shortcuts: string[] = [];

    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      if (child.type === "heading") {
        const headingText = child.children ? child.children.map(getNodeText).join("").toLowerCase() : "";
        const nextChild = children[i + 1];

        if (
          nextChild &&
          (nextChild.type === "unordered-list" || nextChild.type === "ordered-list" || nextChild.type === "list")
        ) {
          const listItems = nextChild.children || [];
          const itemsText = listItems.map((li: any) => getNodeText(li).trim()).filter(Boolean);

          if (headingText.includes("improvements")) {
            improvements.push(...itemsText);
          } else if (headingText.includes("fixes")) {
            fixes.push(...itemsText);
          } else if (headingText.includes("api")) {
            api.push(...itemsText);
          } else if (headingText.includes("shortcuts")) {
            shortcuts.push(...itemsText);
          }
        }
      }
    }

    let dotColor = "bg-emerald-500";
    if (entry.type === "New") {
      dotColor = "bg-orange-500";
    } else if (entry.type === "Fix") {
      dotColor = "bg-amber-500";
    }

    const dateObj = new Date(entry.releaseDate || "");
    const formattedDate = dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
    const dateStr = dateObj.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });

    const mockup = entry.image || "";

    entries.push({
      slug,
      version: entry.version || slug,
      date: formattedDate,
      dateStr,
      dotColor,
      title: entry.title || `${entry.version} - Release`,
      mockup,
      summaryNode,
      summaryText: summaryChildren.map(getNodeText).join(" ").trim(),
      improvements,
      fixes,
      api,
      shortcuts,
    });
  }

  return entries;
});

export const getPressItems = cache(async (): Promise<PressRecord[]> => {
  return rawPressData as PressRecord[];
});

export const getPressItem = cache(async (slug: string) => {
  const items = await getPressItems();
  const item = items.find((p) => p.slug === slug);
  if (!item) return null;
  return item as { slug: string; entry: Record<string, unknown> };
});

// ─── Features ───────────────────────────────────────────────────────────────
// Edit app/_content/features/*/index.json directly.
const featuresMap: Record<string, any> = {
  "smart-dashboard": smartDashboard,
  "ai-intelligence": aiIntelligence,
  "task-management": taskManagement,
  "docs-notes": docsNotes,
  inbox,
  "team-chat": teamChat,
  integrations,
  workspace,
  crm,
  finance,
};

export function getManualFeatures() {
  return Object.entries(featuresMap).map(([slug, entry]) => ({ slug, entry }));
}

export function getManualFeature(slug: string) {
  return (featuresMap[slug] ?? null) as any | null;
}

/* ── Fallback mockup images (used until images are set manually) ── */
export const FEATURE_FALLBACK_IMAGES: Record<string, { light: string; dark: string }> = {
  "smart-dashboard":       { light: "/mockups/dashboard/dashboard-snapshot-light.png",          dark: "/mockups/dashboard/dashboard-snapshot-dark.png" },
  "ai-intelligence":       { light: "/mockups/dashboard/dashboard-snapshot-light.png",          dark: "/mockups/dashboard/dashboard-snapshot-dark.png" },
  "task-management":       { light: "/mockups/project-tasks-events/tasks-overviewpage-light.png", dark: "/mockups/project-tasks-events/tasks-overviewpage-dark.png" },
  "docs-notes":            { light: "/mockups/motion/motion-page-light.png",                     dark: "/mockups/motion/motion-page-dark.png" },
  "inbox":                 { light: "/mockups/messages/message-light.png",                      dark: "/mockups/messages/message-dark.png" },
  "team-chat":             { light: "/mockups/messages/message-light.png",                      dark: "/mockups/messages/message-dark.png" },
  "integrations":          { light: "/mockups/integrations/integrations-light.png",             dark: "/mockups/integrations/integrations-dark.png" },
  "workspace":             { light: "/mockups/organisations/organisation-light.png",            dark: "/mockups/organisations/organisation-dark.png" },
  "crm":                   { light: "/mockups/crm/crm-overview-light.png",                      dark: "/mockups/crm/crm-overview-dark.png" },
  "finance":               { light: "/mockups/finance/finance-overview-light.png",              dark: "/mockups/finance/finance-overview-dark.png" },
};

// ─── Unified "Now" feed ──────────────────────────────────────────────────────
// Single source for the /now page. Every entry comes from local content -
// Blog + Changelog + Press collections. Nothing here is hardcoded or faked:
// add content in app/_content/ and run content:generate to update the feed.

export type NowChannel = "Blogs" | "Press" | "Changelog";

export type NowTab = "All" | NowChannel;

export const NOW_TABS: NowTab[] = ["All", "Blogs", "Press", "Changelog"];

export type NowKind = "blog" | "changelog" | "press";

export interface NowItem {
  slug: string;
  kind: NowKind;
  channel: NowChannel;
  title: string;
  excerpt: string;
  /** Local cover asset. Empty when the entry has no thumbnail. */
  image: string;
  /** Display author/source, e.g. "Shivang Kandoi" or "LinkedIn" */
  author: string;
  /** Display date, e.g. "Aug 26, 2026" */
  date: string;
  timestamp: number;
  /** Internal (/now/…) or external (https://…) link */
  href: string;
  external?: boolean;
  /** Small mono eyebrow, e.g. release version ("v2.4.0") or platform ("YouTube") */
  badge?: string;
  /** Render a video play overlay on the cover */
  isVideo?: boolean;
  /** CMS "Featured" flag (press) */
  featured?: boolean;
  /** Raw CMS platform key for press ("linkedin" | "x" | "youtube" | …) */
  platform?: string;
}

const PRESS_THUMBNAIL_BASE = '/images/cms/press/';

/**
 * Image fields may be stored as bare filenames inside their directory.
 * Resolve to a usable src: remote and absolute values pass through.
 */
function resolvePressThumbnail(value: string | null | undefined): string {
  if (!value) return '';
  if (/^https?:\/\//.test(value) || value.startsWith('/')) return value;
  return `${PRESS_THUMBNAIL_BASE}${value}`;
}

function formatDate(input: string | null | undefined): { date: string; timestamp: number } {
  if (!input) return { date: "", timestamp: 0 };
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return { date: "", timestamp: 0 };
  return {
    date: d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }),
    timestamp: d.getTime(),
  };
}

/**
 * Press entries are stored under slug titles (e.g. "keilhq-featured-in-…").
 * Presentation-only title-casing for display; the CMS value is untouched.
 */
export function humanizeSlugTitle(slug: string): string {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export const getNowFeed = cache(async (): Promise<NowItem[]> => {
  const [posts, changelogs, press] = await Promise.all([
    getBlogPosts(),
    getChangelogs(),
    getPressItems(),
  ]);

  const blogItems: NowItem[] = (posts as any[]).map((post) => {
    const { date, timestamp } = formatDate(post.entry?.publishedDate);
    return {
      slug: post.slug,
      kind: "blog",
      channel: "Blogs",
      title: post.entry?.title || post.slug,
      excerpt: post.entry?.excerpt || "",
      image: post.entry?.coverImage || "",
      author: post.entry?.author || "KeilHQ Team",
      date,
      timestamp,
      href: `/now/${post.slug}`,
    };
  });

  const changelogItems: NowItem[] = (changelogs as any[]).map((entry) => ({
    slug: entry.slug,
    kind: "changelog",
    channel: "Changelog",
    title: entry.title,
    excerpt: entry.summaryText || "",
    image: entry.mockup || "",
    author: entry.version || "Release",
    date: entry.date || entry.dateStr || "",
    timestamp: entry.timestamp || 0,
    href: `/now/${entry.slug}`,
    badge: entry.version || undefined,
  }));

  // Display precedence per entry: explicit CMS headline first, then the
  // link's fetched title/thumbnail, then CMS thumbnail/excerpt fallbacks.
  // Entries without any URL are skipped, an empty href breaks anchors.
  const pressItems: NowItem[] = (press as any[])
    .filter((item) => typeof item.entry?.url === "string" && item.entry.url.length > 0)
    .map((item) => {
    const { date, timestamp } = formatDate(item.entry?.publishedDate);
    const platform: string = item.entry?.platform || "news";
    const unfurled = (item as { unfurled?: { title?: string; image?: string; description?: string } }).unfurled;
    return {
      slug: item.slug,
      kind: "press",
      channel: "Press",
      title:
        item.entry?.headline ||
        unfurled?.title ||
        humanizeSlugTitle(item.entry?.title || item.slug),
      excerpt: item.entry?.excerpt || unfurled?.description || "",
      image: resolvePressThumbnail(item.entry?.thumbnail) || unfurled?.image || "",
      author: PLATFORM_LABELS[platform] || platform,
      date,
      timestamp,
      href: item.entry.url,
      external: true,
      badge: PLATFORM_LABELS[platform] || platform,
      isVideo: platform === "youtube",
      featured: item.entry?.featured || false,
      platform,
    };
  });

  return [...blogItems, ...changelogItems, ...pressItems].sort((a, b) => b.timestamp - a.timestamp);
});
