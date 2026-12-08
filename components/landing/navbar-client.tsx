"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { WAITLIST_URL, APP_URL } from "@/lib/waitlist";
import { trackStartFreeClick } from "@/lib/analytics";
import {
  Menu,
  X,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";
import { featureNavColumns } from "@/lib/feature-nav";

interface NavbarClientProps {
  navigation: {
    readonly links: readonly { readonly label: string; readonly href: string }[];
    readonly cta?: { readonly label: string; readonly href: string } | null;
  } | null;
  siteSettings: {
    readonly siteName: string;
    readonly logo: string | null;
  } | null;
}

type MenuKey = "features" | "resources";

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

const RESOURCES_AUDIENCES = [
  { label: "Teams & Agencies", href: "/features/smart-dashboard" },
  { label: "Product & Engineering", href: "/features/task-management" },
  { label: "Client Operations", href: "/features/crm" },
  { label: "Finance & Ops", href: "/features/finance" },
] as const;

const RESOURCES_DISCOVER = [
  { label: "What's New", href: "/now" },
  { label: "Platform Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Integrations", href: "/features/integrations" },
] as const;

const RESOURCES_COMPANY = [
  { label: "About KeilHQ", href: "/about" },
  { label: "Brand & Assets", href: "/brand" },
] as const;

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

export function NavbarClient({ navigation, siteSettings }: NavbarClientProps) {
  const mounted = useSyncExternalStore(
    () => () => { },
    () => true,
    () => false
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileActiveCategory, setMobileActiveCategory] = useState<MenuKey | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTooltipDismissed, setIsTooltipDismissed] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    : navigation?.cta || { label: "Start free", href: WAITLIST_URL };
  const siteName = siteSettings?.siteName || "KeilHQ";
  const logo = siteSettings?.logo || "/keilhq.svg";
  const isMenuOpen = activeMenu !== null;

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-background"
        onMouseLeave={handleMouseLeaveMenu}
      >
        <div className="relative max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
          {/* Desktop 3-Column Header: Left Nav | Centered Logo | Right Actions */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center h-16"
          >
            {/* Left Navigation Links */}
            <div className="flex items-center gap-1 justify-self-start -ml-3">
              <button
                type="button"
                onMouseEnter={() => handleMouseEnterMenu("features")}
                onClick={() => setActiveMenu(activeMenu === "features" ? null : "features")}
                aria-expanded={activeMenu === "features"}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13.5px] font-medium transition-colors duration-150 cursor-pointer ${activeMenu === "features"
                  ? "bg-muted text-foreground"
                  : "text-foreground/85 hover:text-foreground hover:bg-muted/60"
                  }`}
              >
                <span>Features</span>
              </button>

              <Link
                href="/now"
                onClick={closeMenu}
                onMouseEnter={closeMenu}
                className="px-3 py-1.5 rounded-full text-[13.5px] font-medium text-foreground/85 hover:text-foreground hover:bg-muted/60 transition-colors duration-150"
              >
                Now
              </Link>

              <button
                type="button"
                onMouseEnter={() => handleMouseEnterMenu("resources")}
                onClick={() => setActiveMenu(activeMenu === "resources" ? null : "resources")}
                aria-expanded={activeMenu === "resources"}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13.5px] font-medium transition-colors duration-150 cursor-pointer ${activeMenu === "resources"
                  ? "bg-muted text-foreground"
                  : "text-foreground/85 hover:text-foreground hover:bg-muted/60"
                  }`}
              >
                <span>Resources</span>
              </button>
            </div>

            {/* Centered Brand Logo */}
            <Link
              href="/home"
              onClick={closeMenu}
              onMouseEnter={closeMenu}
              aria-label={`${siteName} home`}
              className="justify-self-center flex items-center justify-center p-1.5 rounded-lg hover:opacity-80 transition-opacity duration-150"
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
                  className={`ml-1 inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[13.5px] font-medium transition-[background-color,color,opacity,transform] duration-150 active:scale-[0.97] whitespace-nowrap ${isScrolled
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "bg-muted hover:bg-muted/80 text-foreground"
                    }`}
                >
                  {cta.label}
                </a>

                {isLoggedIn && showAlwaysOpenTooltip && (
                  <div
                    role="dialog"
                    aria-label="Always open KeilHQ"
                    className="absolute right-0 top-[calc(100%+10px)] w-[240px] rounded-xl border border-border bg-background p-4 shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] animate-in fade-in zoom-in-95 duration-150 text-left z-50"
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
                )}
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
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackStartFreeClick({
                    location: "navbar_mobile",
                    label: cta.label,
                    href: cta.href,
                  })
                }
                className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-xs font-medium transition-[background-color,color,opacity,transform] duration-150 active:scale-[0.97] ${isScrolled
                  ? "bg-primary text-primary-foreground hover:opacity-90"
                  : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
              >
                {cta.label}
              </a>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-1.5 text-foreground hover:text-muted-foreground transition-colors cursor-pointer rounded-md active:scale-[0.95]"
                aria-label="Open Navigation Menu"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </nav>

          {/* ── FLOATING MEGAMENU POPOVER (Desktop) ── */}
          {isMenuOpen && (
            <div
              onMouseEnter={handleCancelClose}
              style={{
                transformOrigin: "top left",
                transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
              }}
              className="hidden md:block absolute left-6 sm:left-8 lg:left-12 top-[calc(100%-2px)] w-[min(780px,calc(100vw-4rem))] rounded-xl border border-border bg-background shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] animate-in fade-in zoom-in-[0.97] duration-150"
            >
              {activeMenu === "features" && (
                <div className="p-7">
                  <div className="grid grid-cols-3 gap-8 text-left">
                    {featureNavColumns.map((col) => (
                      <div key={col.id} className="flex flex-col">
                        <span className="text-[12px] font-medium text-muted-foreground mb-3">
                          {col.title}
                        </span>
                        <div className="flex flex-col gap-2">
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
              )}

              {activeMenu === "resources" && (
                <div className="p-7">
                  <div className="grid grid-cols-3 gap-8 text-left">
                    <div className="flex flex-col">
                      <span className="text-[12px] font-medium text-muted-foreground mb-3">
                        KeilHQ for
                      </span>
                      <div className="flex flex-col gap-2">
                        {RESOURCES_AUDIENCES.map((item) => (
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

                    <div className="flex flex-col">
                      <span className="text-[12px] font-medium text-muted-foreground mb-3">
                        Discover
                      </span>
                      <div className="flex flex-col gap-2">
                        {RESOURCES_DISCOVER.map((item) => (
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

                    <div className="flex flex-col">
                      <span className="text-[12px] font-medium text-muted-foreground mb-3">
                        Company
                      </span>
                      <div className="flex flex-col gap-2">
                        {RESOURCES_COMPANY.map((item) => (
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
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* ── MOBILE FULL-SCREEN HIERARCHICAL DRAWER ── */}
      {mounted &&
        isMobileMenuOpen &&
        createPortal(
          <div
            data-lenis-prevent="true"
            data-lenis-prevent-touch="true"
            data-lenis-prevent-wheel="true"
            className="fixed inset-0 z-[60] bg-background flex flex-col md:hidden h-[100dvh] max-h-[100dvh] overflow-hidden"
            style={{ touchAction: "pan-y" }}
            onTouchMove={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-border/60 shrink-0">
              <Link href="/home" onClick={closeMenu} className="flex items-center gap-2">
                <BrandMark logo={logo} siteName={siteName} size={24} />
                <span className="text-base font-semibold tracking-tight text-foreground font-display">
                  {siteName}
                </span>
              </Link>

              <div className="flex items-center gap-3">
                <a
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium active:scale-[0.97] transition-transform duration-150"
                >
                  {cta.label}
                </a>
                <button
                  type="button"
                  onClick={closeMenu}
                  className="p-1.5 text-foreground hover:text-muted-foreground transition-colors cursor-pointer rounded-md active:scale-[0.95]"
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            {mobileActiveCategory === null ? (
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-3 pb-20 flex flex-col justify-between animate-in fade-in slide-in-from-left-2 duration-150 touch-pan-y">
                <div className="flex flex-col divide-y divide-border/50">
                  <button
                    type="button"
                    onClick={() => setMobileActiveCategory("features")}
                    className="w-full flex items-center justify-between py-4 text-left font-display text-[15px] font-medium text-foreground hover:text-muted-foreground transition-colors cursor-pointer"
                  >
                    <span>Features</span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setMobileActiveCategory("resources")}
                    className="w-full flex items-center justify-between py-4 text-left font-display text-[15px] font-medium text-foreground hover:text-muted-foreground transition-colors cursor-pointer"
                  >
                    <span>Resources</span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </button>

                  {[
                    { label: "Pricing", href: "/pricing" },
                    { label: "Now", href: "/now" },
                    { label: "About", href: "/about" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      className="w-full flex items-center justify-between py-4 text-left font-display text-[15px] font-medium text-foreground hover:text-muted-foreground transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="size-3.5 text-muted-foreground" />
                    </Link>
                  ))}
                </div>

                <div className="py-6 border-t border-border/40 text-center">
                  <p className="text-xs text-muted-foreground font-sans">
                    Questions about KeilHQ?{" "}
                    <a href="mailto:hello@keilhq.in" onClick={closeMenu} className="text-foreground underline font-medium">
                      Contact us
                    </a>
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-1 min-h-0 flex flex-col overflow-hidden animate-in fade-in slide-in-from-right-3 duration-200">
                <button
                  type="button"
                  onClick={() => setMobileActiveCategory(null)}
                  className="flex items-center gap-2 px-5 py-3 border-b border-border/50 text-muted-foreground hover:text-foreground transition-colors bg-muted/20 cursor-pointer w-full text-left shrink-0"
                >
                  <ChevronLeft className="size-4 text-muted-foreground shrink-0" />
                  <span className="text-xs font-medium text-foreground">
                    {mobileActiveCategory === "features" ? "Features" : "Resources"}
                  </span>
                </button>

                <div
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4 pb-28 space-y-6 touch-pan-y"
                  style={{ WebkitOverflowScrolling: "touch" }}
                >
                  {mobileActiveCategory === "features" &&
                    featureNavColumns.map((col) => (
                      <div key={col.id} className="flex flex-col gap-2">
                        <span className="text-xs font-medium text-muted-foreground pb-1 border-b border-border/40">
                          {col.title}
                        </span>
                        <div className="flex flex-col gap-1">
                          {col.items.map((item) => (
                            <Link
                              key={item.id}
                              href={item.href}
                              onClick={closeMenu}
                              className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/40 transition-colors"
                            >
                              <div className="flex flex-col min-w-0 pr-2">
                                <span className="text-sm font-medium text-foreground font-display truncate">
                                  {item.title}
                                </span>
                                <span className="text-xs text-muted-foreground leading-tight line-clamp-1">
                                  {item.desc}
                                </span>
                              </div>
                              <ArrowRight className="size-3.5 text-muted-foreground shrink-0" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}

                  {mobileActiveCategory === "resources" && (
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-medium text-muted-foreground pb-1 border-b border-border/40">
                          KeilHQ for
                        </span>
                        {RESOURCES_AUDIENCES.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={closeMenu}
                            className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/40 text-sm font-medium text-foreground"
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="size-3.5 text-muted-foreground" />
                          </Link>
                        ))}
                      </div>
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-medium text-muted-foreground pb-1 border-b border-border/40">
                          Company
                        </span>
                        {RESOURCES_COMPANY.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={closeMenu}
                            className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/40 text-sm font-medium text-foreground"
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="size-3.5 text-muted-foreground" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>,
          document.body
        )}
    </>
  );
}
