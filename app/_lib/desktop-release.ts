/* KeilHQ Desktop release lookup. Assets are matched by name pattern so a new
   version needs no change here. */

export const RELEASES_URL = "https://github.com/KeilHQ/keilhq-desktop-app/releases/latest";
export const RELEASE_API_URL =
  "https://api.github.com/repos/KeilHQ/keilhq-desktop-app/releases/latest";

export type Platform = "mac" | "windows" | "linux";
export type AssetKey = "macArm" | "macIntel" | "windows" | "appImage" | "deb";

export type ReleaseAsset = { url: string; size: number };

export type Release = {
  version: string;
  assets: Partial<Record<AssetKey, ReleaseAsset>>;
};

export const PLATFORM_NAMES: Record<Platform, string> = {
  mac: "macOS",
  windows: "Windows",
  linux: "Linux",
};

export const ASSET_NAMES: Record<AssetKey, string> = {
  macArm: "Apple Silicon",
  macIntel: "Intel",
  windows: "Windows x64",
  appImage: "AppImage",
  deb: "Debian / Ubuntu",
};

const ASSET_PATTERNS: Record<AssetKey, RegExp> = {
  macArm: /arm64\.dmg$/i,
  macIntel: /(x64|x86_64)\.dmg$/i,
  windows: /win.*x64.*\.exe$/i,
  appImage: /\.AppImage$/i,
  deb: /\.deb$/i,
};

type GitHubRelease = {
  tag_name?: unknown;
  assets?: { name: string; size: number; browser_download_url: string }[];
};

export function parseRelease(data: GitHubRelease): Release {
  if (typeof data.tag_name !== "string" || !Array.isArray(data.assets)) {
    throw new Error("Unexpected release response");
  }
  const assets: Release["assets"] = {};
  for (const key of Object.keys(ASSET_PATTERNS) as AssetKey[]) {
    const match = data.assets.find((a) => ASSET_PATTERNS[key].test(a.name));
    if (match?.browser_download_url.startsWith("https://github.com/")) {
      assets[key] = { url: match.browser_download_url, size: match.size };
    }
  }
  return { version: data.tag_name, assets };
}

export function formatSize(bytes: number) {
  return `${Math.round(bytes / 1_000_000)} MB`;
}

/** "mobile" covers phones and tablets, which have no desktop build. */
export function detectDevice(): Platform | "mobile" | null {
  const ua = navigator.userAgent;
  const isTouchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod|Android/i.test(ua) || isTouchMac) return "mobile";
  if (/Windows/i.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "mac";
  if (/Linux|X11/i.test(ua) && !/CrOS/.test(ua)) return "linux";
  return null;
}
