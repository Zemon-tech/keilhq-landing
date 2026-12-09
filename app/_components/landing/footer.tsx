import Link from "next/link";
import Image from "next/image";
import { ToggleTheme } from "@/_components/ui/toggle-theme";
import { FooterWatermark } from "@/_components/landing/footer-watermark";

const SITE_NAME = "KeilHQ";
const LOGO = "/keilhq.svg";
const LOGO_WHITE = "/keilhq-white.svg";

const TWITTER_URL = "https://x.com/keilhq";
const INSTAGRAM_URL = "https://www.instagram.com/keilhq.in";
const LINKEDIN_URL = "https://www.linkedin.com/company/keil-hq/";
const YOUTUBE_URL = "https://www.youtube.com/@keilhqglobal";

const FOOTER_COLUMNS = [
  {
    title: "Features",
    links: [
      { label: "Smart Dashboard", href: "/features/smart-dashboard" },
      { label: "AI & Intelligence", href: "/features/ai-intelligence" },
      { label: "MCP & Integrations", href: "/features/integrations" },
      { label: "Motion", href: "/features/docs-notes" },
      { label: "Project Management", href: "/features/task-management" },
      { label: "Inbox", href: "/features/inbox" },
      { label: "CRM & CRM Agent", href: "/features/crm" },
      { label: "Finance", href: "/features/finance" },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Enterprise", href: "/enterprise" },
      { label: "Now", href: "/now" },
      { label: "Changelog", href: "/now?tab=changelog" },
      { label: "Press", href: "/now?tab=press" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Use Cases", href: "/use-cases" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Academy & Support", href: "/support" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "Brand", href: "/brand" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Legal & Trust", href: "/legal" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full min-h-[100dvh] bg-background relative z-10 flex flex-col justify-between pt-24 sm:pt-28 overflow-x-clip select-text">
      {/* Concave inward-rounded top corners framing the CTA → Footer scroll transition */}
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="pointer-events-none absolute -top-8 sm:-top-10 left-0 size-8 sm:size-10 fill-background"
      >
        <path d="M0 0 A40 40 0 0 0 40 40 L0 40 Z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="pointer-events-none absolute -top-8 sm:-top-10 right-0 size-8 sm:size-10 fill-background"
      >
        <path d="M40 0 A40 40 0 0 1 0 40 L40 40 Z" />
      </svg>
      {/* Top Links Section */}
      <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row justify-between gap-16 md:gap-8 z-10 relative">
        {/* Brand and Theme Toggle */}
        <div className="md:w-1/4 shrink-0 flex flex-col gap-6">
          <Link href="/home" className="flex items-center gap-2 w-fit">
            <Image src={LOGO} alt={SITE_NAME} width={22} height={22} className="dark:hidden" />
            <Image
              src={LOGO_WHITE}
              alt={SITE_NAME}
              width={22}
              height={22}
              className="hidden dark:block"
            />
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              {SITE_NAME}
            </span>
          </Link>

          <div>
            <ToggleTheme />
          </div>
        </div>

        {/* Links Grid (Features, Use Cases, Product, Resources, Company) */}
        <div className="w-full md:w-3/4 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 md:gap-x-8">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-4 text-left">
              <span className="text-[11px] font-sans tracking-widest text-muted-foreground uppercase">
                {column.title}
              </span>
              <nav className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[13px] text-muted-foreground hover:text-foreground transition-colors font-medium tracking-wide"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Legal + Social Bar & Cropped Char-by-Char Watermark */}
      <div className="w-full flex flex-col mt-20 sm:mt-28">
        <div className="max-w-[1400px] w-full mx-auto px-6 sm:px-8 lg:px-12 pb-8 sm:pb-12 flex flex-col sm:flex-row items-center justify-between gap-4 z-10 relative text-[13px] text-muted-foreground">
          <span>© {SITE_NAME} {currentYear}. Made in India.</span>

          <div className="flex items-center gap-5 sm:gap-6 flex-wrap justify-center">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>

            <span className="hidden sm:inline-block h-3.5 w-px bg-border" aria-hidden="true" />

            <div className="flex items-center gap-4 text-muted-foreground">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KeilHQ on Instagram"
                className="hover:text-foreground transition-colors"
              >
                <svg className="size-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KeilHQ on YouTube"
                className="hover:text-foreground transition-colors"
              >
                <svg className="size-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a
                href={TWITTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KeilHQ on X"
                className="hover:text-foreground transition-colors"
              >
                <svg className="size-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="KeilHQ on LinkedIn"
                className="hover:text-foreground transition-colors"
              >
                <svg className="size-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <FooterWatermark />
      </div>
    </footer>
  );
}
