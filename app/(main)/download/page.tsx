import type { Metadata } from "next";
import React from "react";
import { cn } from "@/_lib/utils";
import { STAGE_BACKDROPS, type StageColor } from "@/_components/landing/screenshot-stage";
import { ShowcaseRow } from "@/_components/landing/showcase-row";
import { AppWindow } from "./app-window";
import { CtaActions } from "./cta-actions";
import { HeroActions } from "./hero-actions";
import { BACKGROUNDS, SHOTS, type Shot } from "./images";
import { PlatformCards } from "./platform-cards";
import { ReleaseProvider } from "./release";
import styles from "./download.module.css";

const PAGE_TITLE = "Download for macOS, Windows and Linux";
const PAGE_DESCRIPTION =
  "Download KeilHQ Desktop. Tasks, documents, meetings and AI agents together in one workspace, for macOS (Apple Silicon and Intel), Windows and Linux.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "https://keilhq.in/download" },
  openGraph: {
    title: `${PAGE_TITLE} | KeilHQ`,
    description: PAGE_DESCRIPTION,
    url: "https://keilhq.in/download",
    siteName: "KeilHQ",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: PAGE_TITLE }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | KeilHQ`,
    description: PAGE_DESCRIPTION,
    images: ["/api/og"],
  },
};

const WRAP = "site-container";

/** A screenshot on the blue backdrop, offset so it runs off the right and bottom. */
function Panel({ children, color = "blue" }: { children: React.ReactNode; color?: StageColor }) {
  return (
    <div className={cn("relative aspect-[4/3] overflow-hidden rounded-md sm:aspect-[16/10] bg-cover bg-right sm:bg-center", STAGE_BACKDROPS[color])}>
      {children}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#14162c]/90 to-transparent" />
    </div>
  );
}

function SingleShot({ shot, tab, color }: { shot: Shot; tab: string; color?: StageColor }) {
  return (
    <Panel color={color}>
      <AppWindow
        shot={shot}
        tab={tab}
        className="absolute top-[14%] left-[8%] w-[135%] shadow-[0_8px_8px_rgb(10_12_40/0.3)] sm:left-[11%] sm:w-[115%]"
      />
    </Panel>
  );
}

const SHOWCASE: { title: string; body: string; visual: React.ReactNode }[] = [
  {
    title: "Everything your team works on, connected.",
    body: "Documents, folders, tasks, CRM and finance sit in one sidebar. Open a page and the rest of the workspace is a click away.",
    visual: <SingleShot shot={SHOTS.connected} tab="Motion" />,
  },
  {
    title: "Work alongside AI agents.",
    body: "Ask about a project and the assistant reads your tasks before it answers, with deadlines, owners and dependencies from your own workspace.",
    visual: <SingleShot shot={SHOTS.assistant} tab="Home" color="violet" />,
  },
  {
    title: "From meetings to action.",
    body: "Record a meeting and get a transcript and summary. KeilHQ proposes tasks, contacts and entries, and nothing is created until you approve it.",
    visual: <SingleShot shot={SHOTS.transcript} tab="Meetings" color="teal" />,
  },
  {
    title: "Keep projects moving.",
    body: "Plan on a board, list, calendar or track view. Priorities, due dates and assignees stay with each task, so you can see what needs attention.",
    visual: <SingleShot shot={SHOTS.board} tab="Projects" color="amber" />,
  },
];

const GUIDE: { os: string; steps: React.ReactNode[] }[] = [
  {
    os: "macOS",
    steps: [
      "Open the DMG and drag KeilHQ to Applications.",
      "Open KeilHQ once. macOS blocks it because the developer cannot be verified.",
      "Go to System Settings, then Privacy & Security, scroll down and choose Open Anyway.",
    ],
  },
  {
    os: "Windows",
    steps: [
      "Run the downloaded EXE.",
      "When SmartScreen says it protected your PC, choose More info.",
      "Check the file name starts with KeilHQ, then choose Run anyway.",
    ],
  },
  {
    os: "Linux",
    steps: [
      <>
        AppImage: make it executable with <code className="break-all text-foreground">chmod +x KeilHQ-*.AppImage</code>, then run it.
      </>,
      <>If it does not start on Ubuntu, install FUSE 2 (libfuse2, or libfuse2t64 on 24.04 and later).</>,
      <>
        DEB: install with <code className="break-all text-foreground">sudo apt install ./KeilHQ-*.deb</code>
      </>,
    ],
  },
];

export default function DownloadPage() {
  return (
    <ReleaseProvider>
      <main className="flex flex-1 flex-col bg-background text-foreground">
        {/* Hero and app window share one backdrop that falls from light to charcoal. */}
        <div className="relative isolate bg-[linear-gradient(to_bottom,#b9c4fa_0,#3646ad_min(86svh,840px),#141c52_calc(min(86svh,840px)+180px),var(--background)_100%)]">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[max(86svh,700px)] [mask-image:linear-gradient(to_bottom,black_68%,transparent)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={BACKGROUNDS.hero} alt="" fetchPriority="high" className="size-full object-cover object-right sm:object-center" />
          </div>
          <section aria-labelledby="download-title" className="flex flex-col items-center justify-center px-5 pt-28 pb-12 text-center sm:min-h-[clamp(480px,66svh,660px)] sm:pt-24">
            <div className="flex animate-fade-rise flex-col items-center">
              <h1 id="download-title" className="max-w-[1040px] font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-[#0b0c0e]">Your workspace, on desktop.</h1>
              <p className="mt-5 max-w-[42rem] text-[16px] leading-relaxed text-balance text-[#1c1e2e] sm:text-[18px]">Tasks, documents, meetings and AI agents. Together in one workspace.</p>
              <div className="mt-8"><HeroActions /></div>
            </div>
          </section>
          <div className="site-container pb-20 sm:pb-32">
            <AppWindow shot={SHOTS.hero} showToolbar={false} eager className="mx-auto w-full shadow-[0_12px_32px_rgb(5_8_35/0.35)]" />
          </div>
        </div>

        <div className="flex flex-col gap-24 py-16 sm:gap-36 sm:py-24">
          {SHOWCASE.map((item, index) => (
            <ShowcaseRow
              key={item.title}
              title={item.title}
              description={item.body}
              visual={item.visual}
              reverse={index % 2 === 1}
              className={styles.reveal}
            />
          ))}
        </div>

        <section id="downloads" aria-labelledby="downloads-title" className={cn(WRAP, "scroll-mt-20 py-20 sm:py-28")}>
          <h2 id="downloads-title" className="type-h2 text-center">
            KeilHQ on every desktop
          </h2>
          <p className="type-lead mx-auto mt-4 max-w-[52ch] text-center">
            Pick your system. Each button downloads the installer from the latest release.
          </p>
          <PlatformCards />

          <section aria-labelledby="installation-title" className="mx-auto mt-16 w-full border-y border-border py-8">
            <h3 id="installation-title" className="type-h3 scroll-mt-20">
              Installation guide
            </h3>
            <p className="mt-2 text-[14px] text-muted-foreground">macOS and Windows will warn you about these unsigned builds.</p>
            <div className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              <p className="max-w-[70ch]">
                The macOS and Windows installers are not yet signed with a verified publisher certificate, so your
                system cannot confirm who made them. Continue only if you downloaded the file from this page or KeilHQ’s
                GitHub releases. Managed work computers may not allow it.
              </p>
              <div className="mt-6 grid gap-8 md:grid-cols-3">
                {GUIDE.map(({ os, steps }) => (
                  <div key={os}>
                    <h3 className="font-display text-[15px] font-medium text-foreground">{os}</h3>
                    <ol className="mt-3 list-decimal space-y-2 pl-4">
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </section>

        <section
          aria-labelledby="cta-title"
          className="relative isolate flex min-h-[78svh] flex-col items-center justify-center px-5 py-24 text-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BACKGROUNDS.cta} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover" />
          <h2
            id="cta-title"
            className="font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-white"
          >
            Get KeilHQ Desktop
          </h2>
          <p className="mt-4 max-w-[46ch] text-[17px] text-white/90">Your workspace is ready wherever you work.</p>
          <CtaActions />
        </section>
      </main>
    </ReleaseProvider>
  );
}
