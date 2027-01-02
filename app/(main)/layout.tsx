import type { Metadata } from "next";
import { DM_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/_lib/utils";
import { ThemeProvider } from "@/_components/theme-provider";
import SmoothScrolling from "@/_components/smooth-scrolling";
import { JsonLd } from "@/_components/json-ld";
import { SITE_SETTINGS } from "@/_lib/site-content";
import { Navbar } from "@/_components/landing/navbar";
import { Footer } from "@/_components/landing/footer";
import { PostHogProvider } from "@/_components/posthog-provider";

const dmSans = DM_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-display",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const description = SITE_SETTINGS.defaultSeoDescription;

  return {
    metadataBase: new URL("https://keilhq.in"),
    title: {
      default: "KeilHQ - AI Work Platform for Modern Teams",
      template: "%s | KeilHQ",
    },
    description,
    keywords: [
      "KeilHQ",
      "Keil",
      "Keil HQ",
      "Keil App",
      "Keil Workspace",
      "Keil Land",
      "Keil Platform",
      "Keil GTM",
      "Clarity Engine",
      "work management platform",
      "task management software",
      "team collaboration",
      "meeting transcription AI",
      "multi agent workspace",
      "block document editor",
      "TipTap editor",
    ],
    authors: [{ name: "KeilHQ Team", url: "https://keilhq.in" }],
    creator: "KeilHQ",
    publisher: "KeilHQ",
    icons: {
      icon: [
        {
          url: "/keilhq.svg",
          media: "(prefers-color-scheme: light)",
          type: "image/svg+xml",
        },
        {
          url: "/keilhq-white.svg",
          media: "(prefers-color-scheme: dark)",
          type: "image/svg+xml",
        },
      ],
      // app/favicon.ico remains served at /favicon.ico for search listings.
      // Apple touch icon comes from app/apple-icon.tsx (mark on Warm Ink).
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://keilhq.in",
      siteName: "KeilHQ",
      title: "KeilHQ - AI Work Platform for Modern Teams",
      description,
      images: [
        {
          url: "/api/og",
          width: 1200,
          height: 630,
          alt: "KeilHQ - AI Work Platform for Modern Teams",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "KeilHQ - AI Work Platform for Modern Teams",
      description,
      images: ["/api/og"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        dmSans.variable,
        inter.variable,
        jetbrainsMono.variable,
        "font-sans",
        "bg-background text-foreground transition-colors duration-300"
      )}
      suppressHydrationWarning
    >
      <head>
        <JsonLd />
      </head>
      <body className="min-h-full flex flex-col">
        <PostHogProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem={true}
            disableTransitionOnChange
          >
            <SmoothScrolling>
              <div className="flex flex-col min-h-screen bg-background text-foreground select-text selection:bg-primary/10">
                <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-3 focus:text-foreground focus:outline-2">
                  Skip to content
                </a>
                <Navbar />
                <div id="main-content" tabIndex={-1} className="flex flex-1 flex-col scroll-mt-20">
                  {children}
                </div>
                <Footer />
              </div>
            </SmoothScrolling>
          </ThemeProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
