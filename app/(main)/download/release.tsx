"use client";

import React, { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { trackCtaClick } from "@/_lib/analytics";
import {
  AssetKey,
  Platform,
  RELEASES_URL,
  RELEASE_API_URL,
  Release,
  detectDevice,
  parseRelease,
} from "@/_lib/desktop-release";

type State =
  | { status: "loading" }
  | { status: "ready"; release: Release }
  | { status: "error" };

type ReleaseContext = {
  state: State;
  retry: () => void;
  platform: Platform;
  /** The build offered by the main buttons for the selected platform. */
  primaryAsset: AssetKey;
};

const Context = createContext<ReleaseContext | null>(null);
const noSubscribe = () => () => {};

export function ReleaseProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [isIntelMac, setIsIntelMac] = useState(false);
  const detected = useSyncExternalStore(noSubscribe, detectDevice, () => null);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    const timeout = setTimeout(() => controller.abort(), 8000);
    fetch(RELEASE_API_URL, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!cancelled) setState({ status: "ready", release: parseRelease(data) });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" });
      })
      .finally(() => clearTimeout(timeout));
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  // Browsers report every Mac as Intel in the user agent. Only Chromium can
  // tell them apart, so everyone else is offered Apple Silicon.
  useEffect(() => {
    const uaData = (
      navigator as Navigator & {
        userAgentData?: {
          getHighEntropyValues: (hints: string[]) => Promise<{ architecture?: string }>;
        };
      }
    ).userAgentData;
    uaData
      ?.getHighEntropyValues(["architecture"])
      .then((values) => setIsIntelMac(values.architecture === "x86"))
      .catch(() => {});
  }, []);

  const retry = useCallback(() => {
    setState({ status: "loading" });
    setAttempt((n) => n + 1);
  }, []);

  const platform: Platform = detected === "windows" || detected === "linux" ? detected : "mac";
  const primaryAsset: AssetKey =
    platform === "windows" ? "windows" : platform === "linux" ? "appImage" : isIntelMac ? "macIntel" : "macArm";

  return (
    <Context.Provider value={{ state, retry, platform, primaryAsset }}>
      {children}
    </Context.Provider>
  );
}

export function useRelease() {
  const context = useContext(Context);
  if (!context) throw new Error("useRelease must be used inside ReleaseProvider");
  return context;
}

/** A download link that always works: the matched installer once the release
 *  has loaded, and the GitHub release page until then or if it is missing. */
export function DownloadLink({
  asset,
  location,
  className,
  children,
  ...props
}: {
  asset: AssetKey;
  location: string;
} & React.ComponentProps<"a">) {
  const { state } = useRelease();
  const match = state.status === "ready" ? state.release.assets[asset] : undefined;
  const href = match?.url ?? RELEASES_URL;
  return (
    <a
      {...props}
      href={href}
      className={className}
      onClick={() => trackCtaClick({ location, label: `download_${asset}`, href })}
    >
      {children}
    </a>
  );
}
