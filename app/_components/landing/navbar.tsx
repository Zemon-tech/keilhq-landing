"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { APP_LOGIN_URL, APP_URL } from "@/_lib/site-content";
import { trackStartFreeClick } from "@/_lib/analytics";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { featureNavColumns } from "@/_lib/feature-nav";

const NAVIGATION = {
  links: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Now", href: "/now" },
    { label: "About", href: "/about" },
  ],
  cta: {
    label: "Start Free",
    href: APP_LOGIN_URL,
  },
} as const;

const SITE_SETTINGS = {
  siteName: "KeilHQ",
  logo: "/keilhq.svg",
} as const;

type MenuKey = "features" | "resources";

interface NavMenuItem {
  readonly label: string;
  readonly desc?: string;
  readonly href: string;
}

interface ResourceColumn {
  readonly id: string;
  readonly title: string;
  readonly items: readonly NavMenuItem[];
}

const RESOURCES_COLUMNS: readonly ResourceColumn[] = [
  {
    id: "build",
    title: "Build",
    items: [
      { label: "Use Cases", href: "/use-cases" },
    ],
  },
  {
    id: "company",
    title: "Company",
    items: [
      { label: "Legal", href: "/legal" },
      { label: "Manifesto", href: "/manifesto" },
      { label: "About", href: "/about" },
    ],
  },
  {
    id: "scale",
    title: "Scale",
    items: [
      { label: "Enterprise", href: "/enterprise" },
    ],
  },
] as const;

const MOBILE_TOP_LINKS: readonly { readonly label: string; readonly href: string }[] = [
  { label: "Now", href: "/now" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
] as const;

function BrandMark({
  logo,
  siteName,
  size = 26,
}: {
  logo: string | null;
  siteName: string;
  size?: number;
}) {
  const lightSrc = logo || "/keilhq.svg";
  const darkSrc = logo ? logo.replace(".svg", "-white.svg") : "/keilhq-white.svg";

  return (
    <>
      <Image
        src={lightSrc}
        alt={`${siteName} Logo`}
        width={size}
        height={size}
        className="dark:hidden shrink-0"
        priority
      />
      <Image
        src={darkSrc}
        alt={`${siteName} Logo`}
        width={size}
        height={size}
        className="hidden dark:block shrink-0"
        priority
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = lightSrc;
        }}
      />
    </>
  );
}

function hasActiveSessionCookie(): boolean {
  if (typeof document === "undefined") return false;
  const cookies = document.cookie ? document.cookie.split("; ") : [];

  for (const cookie of cookies) {
    const eqIdx = cookie.indexOf("=");
    if (eqIdx === -1) continue;
    const name = cookie.slice(0, eqIdx).trim();
    const value = cookie.slice(eqIdx + 1);

    if (name === "keilhq_session" && value === "1") {
      return true;
    }

    if (name.startsWith("sb-") && name.includes("-auth-token") && value) {
      try {
        const parsed = JSON.parse(decodeURIComponent(value));
        const nowSeconds = Math.floor(Date.now() / 1000);
        if (parsed?.access_token && typeof parsed?.expires_at === "number" && parsed.expires_at - 30 > nowSeconds) {
          return true;
        }
      } catch {
        // ignore invalid legacy JSON
      }
    }
  }

  return false;
}

function hasAlwaysOpenOrDismissed(): boolean {
  if (typeof window === "undefined") return true;
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  const hasAlwaysOpenCookie = cookies.some((c) => c.trim() === "keilhq_always_open=1");
  if (hasAlwaysOpenCookie) return true;

  try {
    if (localStorage.getItem("keilhq_always_open") === "1") return true;
    if (sessionStorage.getItem("keilhq_skip_prompt_dismissed") === "1") return true;
  } catch {
    // ignore storage access errors
  }

  return false;
}

export function Navbar() {
  const navigation = NAVIGATION;
  const siteSettings = SITE_SETTINGS;
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileActiveCategory, setMobileActiveCategory] = useState<MenuKey | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTooltipDismissed, setIsTooltipDismissed] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const isLoggedIn = mounted && hasActiveSessionCookie();
  const showAlwaysOpenTooltip =
    isLoggedIn && !isTooltipDismissed && !hasAlwaysOpenOrDismissed();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        if (isMobileMenuOpen) {
          if (mobileActiveCategory) {
            setMobileActiveCategory(null);
          } else {
            setIsMobileMenuOpen(false);
          }
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen, mobileActiveCategory]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleMouseEnterMenu = (menuId: MenuKey) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveMenu(menuId);
  };

  const handleMouseLeaveMenu = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 140);
  };

  const handleCancelClose = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
  };

  const closeMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveMenu(null);
    setIsMobileMenuOpen(false);
    setMobileActiveCategory(null);
  };

  const handleDismissTooltip = () => {
    setIsTooltipDismissed(true);
    try {
      sessionStorage.setItem("keilhq_skip_prompt_dismissed", "1");
    } catch {
      // ignore storage access errors
    }
  };

  const handleAlwaysOpen = () => {
    const domainAttr =
      typeof window !== "undefined" && window.location.hostname.endsWith("keilhq.in")
        ? "; domain=.keilhq.in"
        : "";
    document.cookie = `keilhq_always_open=1; max-age=31536000; path=/; SameSite=Lax${domainAttr}`;
    try {
      localStorage.setItem("keilhq_always_open", "1");
    } catch {
      // ignore storage access errors
    }
    setIsTooltipDismissed(true);
    window.location.href = APP_URL;
  };

  const cta = isLoggedIn
    ? { label: "Open KeilHQ", href: APP_URL }
    : navigation?.cta || { label: "Start free", href: APP_LOGIN_URL };
  const siteName = siteSettings?.siteName || "KeilHQ";
  const logo = siteSettings?.logo || "/keilhq.svg";
  const isMenuOpen = activeMenu !== null;
  // The /download hero is light, so the resting header is clear with dark ink.
  const pathname = usePathname();
  const mobileHomeCta = pathname === "/" || pathname === "/home";
  const isOverLightHero =
    usePathname() === "/download" && !isScrolled && !isMenuOpen && !isMobileMenuOpen;

  const mobileCategoryTitle =
    mobileActiveCategory === "features" ? "Features" : "Resources";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[70] border-b border-transparent transition-colors duration-150 ${
          isOverLightHero
            ? "bg-transparent [--foreground:#0b0c0e] [--muted:rgb(11_12_14/0.08)] [&_img]:brightness-0"
            : "bg-background"
        }`}
        onMouseLeave={handleMouseLeaveMenu}
      >
        <div className="relative max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          {/* Desktop 3-Column Header: Left Nav | Centered Logo | Right Actions */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center h-16"
          >
            {/* Left Navigation Triggers */}
            <div className="flex items-center gap-1 justify-self-start -ml-3">
              {(
                [
                  { id: "features", label: "Features" },
                  { id: "resources", label: "Resources" },
                ] as const
              ).map((trigger) => {
                const isActive = activeMenu === trigger.id;
                return (
                  <button
                    key={trigger.id}
                    type="button"
                    onMouseEnter={() => handleMouseEnterMenu(trigger.id)}
                    onClick={() => setActiveMenu(isActive ? null : trigger.id)}
                    aria-expanded={isActive}
                    aria-haspopup="true"
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13.5px] font-medium transition-colors duration-150 active:scale-[0.97] cursor-pointer motion-reduce:transition-none ${
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-foreground/85 hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <span>{trigger.label}</span>
                  </button>
                );
              })}
              <Link
                href="/now"
                onClick={closeMenu}
                onMouseEnter={closeMenu}
                className="px-3 py-1.5 rounded-full text-[13.5px] font-medium text-foreground/85 hover:text-foreground hover:bg-muted/60 transition-colors duration-150"
              >
                Now
              </Link>
            </div>

            {/* Centered Brand Logo */}
            <Link
              href="/home"
              onClick={closeMenu}
              onMouseEnter={closeMenu}
              aria-label={`${siteName} home`}
              className="justify-self-center flex items-center justify-center p-1.5 rounded-sm hover:opacity-80 transition-opacity duration-150"
            >
              <BrandMark logo={logo} siteName={siteName} size={26} />
            </Link>

            {/* Right Actions */}
            <div className="flex items-center gap-2 justify-self-end" onMouseEnter={closeMenu}>
              <Link
                href="/pricing"
                onClick={closeMenu}
                className="px-3 py-1.5 rounded-full text-[13.5px] font-medium text-foreground/85 hover:text-foreground hover:bg-muted/60 transition-colors duration-150"
              >
                Pricing
              </Link>

              <div className="relative">
                <a
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackStartFreeClick({
                      location: "navbar_header",
                      label: cta.label,
                      href: cta.href,
                    })
                  }
                  className={`ml-1 inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[13.5px] font-medium transition-[background-color,color,opacity,transform] duration-150 active:scale-[0.97] whitespace-nowrap motion-reduce:transition-none ${
                    isScrolled
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
                >
                  {cta.label}
                </a>

                {isLoggedIn && showAlwaysOpenTooltip ? (
                  <div
                    role="dialog"
                    aria-label="Always open KeilHQ"
                    className="absolute right-0 top-[calc(100%+10px)] w-[240px] rounded-xl border border-border bg-background p-4 animate-in fade-in zoom-in-[0.97] duration-150 motion-reduce:animate-none text-left z-50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[13px] text-muted-foreground leading-snug">
                        Skip this page next time?
                      </span>
                      <button
                        type="button"
                        onClick={handleDismissTooltip}
                        aria-label="Dismiss"
                        className="p-0.5 -mr-1 -mt-0.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      >
                        <X className="size-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleAlwaysOpen}
                      className="mt-1.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-foreground hover:opacity-80 transition-opacity cursor-pointer"
                    >
                      <span>Always open KeilHQ</span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </nav>

          {/* Mobile Header */}
          <nav
            aria-label="Mobile navigation"
            className="flex md:hidden items-center justify-between h-14"
          >
            <Link href="/home" onClick={closeMenu} className="flex items-center gap-2 shrink-0">
              <BrandMark logo={logo} siteName={siteName} size={22} />
              <span className="text-sm font-semibold tracking-tight text-foreground font-display">
                {siteName}
              </span>
            </Link>

            <div className="flex items-center gap-2">
              <a
                href={mobileHomeCta ? APP_URL : cta.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackStartFreeClick({
                    location: "navbar_mobile",
                    label: mobileHomeCta ? "Open KeilHQ" : cta.label,
                    href: mobileHomeCta ? APP_URL : cta.href,
                  })
                }
                className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-xs font-medium transition-[background-color,color,opacity,transform] duration-150 active:scale-[0.97] motion-reduce:transition-none ${
                  isScrolled
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "bg-muted hover:bg-muted/80 text-foreground"
                }`}
              >
                {mobileHomeCta ? "Open KeilHQ" : cta.label}
              </a>

              <button
                type="button"
                onClick={() => {
                  if (isMobileMenuOpen) {
                    closeMenu();
                  } else {
                    setIsMobileMenuOpen(true);
                  }
                }}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:active:scale-95"
                aria-label={isMobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </nav>

          {/* ── FLOATING MEGAMENU POPOVER (Desktop) ── */}
          {isMenuOpen ? (
            <div
              onMouseEnter={handleCancelClose}
              style={{
                transformOrigin: "top left",
                transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
              }}
              className="hidden md:block absolute left-6 sm:left-8 lg:left-12 top-[calc(100%-2px)] w-[min(780px,calc(100vw-4rem))] rounded-2xl border border-border bg-background animate-in fade-in zoom-in-[0.97] duration-150 motion-reduce:animate-none"
            >
              {activeMenu === "features" ? (
                <div className="p-7">
                  <div className="grid grid-cols-3 gap-8 text-left">
                    {featureNavColumns.map((col) => (
                      <div key={col.id} className="flex flex-col">
                        <span className="text-[12px] font-medium text-muted-foreground mb-3">
                          {col.title}
                        </span>
                        <div className="flex flex-col gap-1">
                          {col.items.map((item) => (
                            <Link
                              key={item.id}
                              href={item.href}
                              onClick={closeMenu}
                              className="text-[13.5px] font-medium text-foreground/85 hover:text-foreground py-0.5 transition-colors duration-150"
                            >
                              {item.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {activeMenu === "resources" ? (
                <div className="p-7">
                  <div className="grid grid-cols-3 gap-8 text-left">
                    {RESOURCES_COLUMNS.map((col) => (
                      <div key={col.id} className="flex flex-col">
                        <span className="text-[12px] font-medium text-muted-foreground mb-3">
                          {col.title}
                        </span>
                        <div className="flex flex-col gap-1">
                          {col.items.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={closeMenu}
                              className="text-[13.5px] font-medium text-foreground/85 hover:text-foreground py-0.5 transition-colors duration-150"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </header>

      {/* ── MOBILE FULL-SCREEN HIERARCHICAL DRAWER (slides from top below identical header) ── */}
      {mounted
        ? createPortal(
            <AnimatePresence>
              {isMobileMenuOpen ? (
                <motion.div
                  key="mobile-drawer"
                  data-lenis-prevent="true"
                  data-lenis-prevent-touch="true"
                  data-lenis-prevent-wheel="true"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { transform: "translateY(-100%)", opacity: 0.96 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { transform: "translateY(0%)", opacity: 1 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { transform: "translateY(-100%)", opacity: 0.96 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.28,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                  className="fixed inset-x-0 top-14 bottom-0 z-[60] bg-background flex flex-col md:hidden overflow-hidden will-change-transform"
                  style={{ touchAction: "pan-y" }}
                  onTouchMove={(e) => e.stopPropagation()}
                  onWheel={(e) => e.stopPropagation()}
                >
                  <div className="relative flex-1 min-h-0 overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {mobileActiveCategory === null ? (
                        <motion.div
                          key="mobile-root"
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { transform: "translateX(-28px)", opacity: 0 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { transform: "translateX(0px)", opacity: 1 }
                          }
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { transform: "translateX(-28px)", opacity: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0.12 : 0.22,
                            ease: [0.32, 0.72, 0, 1],
                          }}
                          className="h-full overflow-y-auto overscroll-contain px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between touch-pan-y"
                        >
                          <div className="flex flex-col items-start gap-2.5">
                            {(
                              [
                                { id: "features", label: "Features" },
                                { id: "resources", label: "Resources" },
                              ] as const
                            ).map((cat) => (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => setMobileActiveCategory(cat.id)}
                                className="inline-flex items-center gap-2 py-1 text-left font-display text-[26px] font-semibold tracking-[-0.02em] leading-[1.25] text-foreground hover:text-foreground/75 transition-colors active:scale-[0.98] cursor-pointer"
                              >
                                <span>{cat.label}</span>
                                <ChevronRight className="size-4 text-muted-foreground mt-0.5" />
                              </button>
                            ))}

                            {MOBILE_TOP_LINKS.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeMenu}
                                className="py-1 text-left font-display text-[26px] font-semibold tracking-[-0.02em] leading-[1.25] text-foreground hover:text-foreground/75 transition-colors active:scale-[0.98]"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>

                          <div className="flex flex-col gap-2.5 pt-8">
                            <a
                              href={cta.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => {
                                trackStartFreeClick({
                                  location: "navbar_mobile_drawer",
                                  label: cta.label,
                                  href: cta.href,
                                });
                                closeMenu();
                              }}
                              className="w-full inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground py-3 text-[15px] font-medium hover:opacity-90 transition-opacity active:scale-[0.98]"
                            >
                              {cta.label}
                            </a>
                            <a
                              href="mailto:hello@keilhq.in"
                              onClick={closeMenu}
                              className="w-full inline-flex items-center justify-center rounded-full bg-muted text-foreground py-3 text-[15px] font-medium hover:bg-muted/80 transition-colors active:scale-[0.98]"
                            >
                              Contact us
                            </a>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key={`mobile-sub-${mobileActiveCategory}`}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { transform: "translateX(100%)", opacity: 0.9 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { transform: "translateX(0%)", opacity: 1 }
                          }
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { transform: "translateX(100%)", opacity: 0.9 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0.12 : 0.24,
                            ease: [0.32, 0.72, 0, 1],
                          }}
                          className="h-full overflow-y-auto overscroll-contain px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between bg-background touch-pan-y will-change-transform"
                          style={{ WebkitOverflowScrolling: "touch" }}
                        >
                          <div className="flex flex-col items-start">
                            <button
                              type="button"
                              onClick={() => setMobileActiveCategory(null)}
                              className="inline-flex items-center gap-1.5 pb-4 text-[13.5px] font-medium text-muted-foreground hover:text-foreground transition-colors active:scale-[0.98] cursor-pointer"
                            >
                              <ChevronLeft className="size-4 shrink-0" />
                              <span>{mobileCategoryTitle}</span>
                            </button>

                            <div className="w-full flex flex-col gap-6">
                              {mobileActiveCategory === "features"
                                ? featureNavColumns.map((col) => (
                                    <div key={col.id} className="flex flex-col items-start gap-1.5">
                                      <span className="text-[12px] font-medium text-muted-foreground mb-0.5">
                                        {col.title}
                                      </span>
                                      {col.items.map((item) => (
                                        <Link
                                          key={item.id}
                                          href={item.href}
                                          onClick={closeMenu}
                                          className="py-0.5 text-left font-display text-[24px] font-semibold tracking-[-0.02em] leading-[1.25] text-foreground hover:text-foreground/75 transition-colors active:scale-[0.98]"
                                        >
                                          {item.title}
                                        </Link>
                                      ))}
                                    </div>
                                  ))
                                : null}

                              {mobileActiveCategory === "resources"
                                ? RESOURCES_COLUMNS.map((col) => (
                                    <div key={col.id} className="flex flex-col items-start gap-1.5">
                                      <span className="text-[12px] font-medium text-muted-foreground mb-0.5">
                                        {col.title}
                                      </span>
                                      {col.items.map((item) => (
                                        <Link
                                          key={item.label}
                                          href={item.href}
                                          onClick={closeMenu}
                                          className="py-0.5 text-left font-display text-[24px] font-semibold tracking-[-0.02em] leading-[1.25] text-foreground hover:text-foreground/75 transition-colors active:scale-[0.98]"
                                        >
                                          {item.label}
                                        </Link>
                                      ))}
                                    </div>
                                  ))
                                : null}
                            </div>
                          </div>

                          <div className="flex flex-col gap-2.5 pt-8">
                            <a
                              href={cta.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => {
                                trackStartFreeClick({
                                  location: "navbar_mobile_drawer",
                                  label: cta.label,
                                  href: cta.href,
                                });
                                closeMenu();
                              }}
                              className="w-full inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground py-3 text-[15px] font-medium hover:opacity-90 transition-opacity active:scale-[0.98]"
                            >
                              {cta.label}
                            </a>
                            <a
                              href="mailto:hello@keilhq.in"
                              onClick={closeMenu}
                              className="w-full inline-flex items-center justify-center rounded-full bg-muted text-foreground py-3 text-[15px] font-medium hover:bg-muted/80 transition-colors active:scale-[0.98]"
                            >
                              Contact us
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
