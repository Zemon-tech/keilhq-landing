"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { WAITLIST_URL, APP_LOGIN_URL } from "@/lib/waitlist";
import { trackStartFreeClick } from "@/lib/analytics";
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  User,
  Sparkles,
  Download,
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

type MenuKey = "product" | "resources";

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
  { label: "Help & Support", href: "/support" },
] as const;

export function NavbarClient({ navigation, siteSettings }: NavbarClientProps) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileActiveCategory, setMobileActiveCategory] = useState<MenuKey | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const cta = navigation?.cta || { label: "Start free", href: WAITLIST_URL };
  const siteName = siteSettings?.siteName || "KeilHQ";
  const logo = siteSettings?.logo || "/keilhq.svg";
  const isMenuOpen = activeMenu !== null;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-background transition-colors duration-200 ${
          isScrolled ? "border-b border-border/60" : "border-b border-transparent"
        }`}
        onMouseLeave={handleMouseLeaveMenu}
      >
        <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          {/* Desktop 3-Column Header: Left Nav | Centered Logo | Right Actions */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center h-16"
          >
            {/* Left Navigation Links */}
            <div className="flex items-center gap-1 justify-self-start">
              <button
                type="button"
                onMouseEnter={() => handleMouseEnterMenu("product")}
                onClick={() => setActiveMenu(activeMenu === "product" ? null : "product")}
                aria-expanded={activeMenu === "product"}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13.5px] font-medium transition-colors duration-150 cursor-pointer ${
                  activeMenu === "product"
                    ? "bg-muted text-foreground"
                    : "text-foreground/85 hover:text-foreground hover:bg-muted/60"
                }`}
              >
                <span>Product</span>
                <ChevronDown
                  className={`size-3.5 text-muted-foreground transition-transform duration-150 ${
                    activeMenu === "product" ? "rotate-180 text-foreground" : ""
                  }`}
                />
              </button>

              <Link
                href="/features"
                onClick={closeMenu}
                onMouseEnter={closeMenu}
                className="px-3 py-1.5 rounded-full text-[13.5px] font-medium text-foreground/85 hover:text-foreground hover:bg-muted/60 transition-colors duration-150"
              >
                Features
              </Link>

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
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13.5px] font-medium transition-colors duration-150 cursor-pointer ${
                  activeMenu === "resources"
                    ? "bg-muted text-foreground"
                    : "text-foreground/85 hover:text-foreground hover:bg-muted/60"
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`size-3.5 text-muted-foreground transition-transform duration-150 ${
                    activeMenu === "resources" ? "rotate-180 text-foreground" : ""
                  }`}
                />
              </button>
            </div>

            {/* Centered Brand Logo */}
            <Link
              href="/"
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

              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  setIsLoginDialogOpen(true);
                }}
                className="px-3 py-1.5 rounded-full text-[13.5px] font-medium text-foreground/85 hover:text-foreground hover:bg-muted/60 transition-colors duration-150 cursor-pointer"
              >
                Log in
              </button>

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
                className={`ml-1 inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[13.5px] font-medium transition-[background-color,color,opacity,transform] duration-150 active:scale-[0.97] whitespace-nowrap ${
                  isScrolled
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "bg-muted hover:bg-muted/80 text-foreground"
                }`}
              >
                {cta.label}
              </a>
            </div>
          </nav>

          {/* Mobile Header */}
          <nav
            aria-label="Mobile navigation"
            className="flex md:hidden items-center justify-between h-14"
          >
            <Link href="/" onClick={closeMenu} className="flex items-center gap-2 shrink-0">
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
                className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-xs font-medium transition-[background-color,color,opacity,transform] duration-150 active:scale-[0.97] ${
                  isScrolled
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
              className="hidden md:block absolute left-5 sm:left-8 lg:left-10 top-[calc(100%-2px)] w-[min(780px,calc(100vw-4rem))] rounded-xl border border-border bg-background shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)] animate-in fade-in zoom-in-[0.97] duration-150"
            >
              {activeMenu === "product" && (
                <div className="p-7 pb-5">
                  <div className="grid grid-cols-3 gap-8 text-left">
                    {featureNavColumns.map((col, colIdx) => (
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
                              className={`transition-colors duration-150 hover:text-foreground ${
                                colIdx === 0
                                  ? "text-[16px] font-semibold text-foreground/90 py-0.5 font-display"
                                  : "text-[13.5px] font-medium text-foreground/85 py-0.5"
                              }`}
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
                <div className="p-7 pb-5">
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
                            className="text-[16px] font-semibold text-foreground/90 hover:text-foreground py-0.5 transition-colors duration-150 font-display"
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

              {/* Popover Footer Strip */}
              <div className="border-t border-border/60 px-7 py-3.5 flex items-center justify-between gap-4 text-[13px]">
                <Link
                  href="/now"
                  onClick={closeMenu}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-150 group"
                >
                  <Sparkles className="size-3.5 text-foreground/70 shrink-0" />
                  <span>
                    New: Supervisor AI connects docs, tasks, and CRM.{" "}
                    <strong className="font-semibold text-foreground">See what&apos;s new</strong>
                  </span>
                  <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/features"
                  onClick={closeMenu}
                  className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors duration-150 shrink-0 group"
                >
                  <Download className="size-3.5 text-foreground/70" />
                  <span>
                    Explore the <strong className="font-semibold text-foreground">KeilHQ platform</strong>
                  </span>
                  <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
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
              <Link href="/" onClick={closeMenu} className="flex items-center gap-2">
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
                    onClick={() => setMobileActiveCategory("product")}
                    className="w-full flex items-center justify-between py-4 text-left font-display text-[15px] font-medium text-foreground hover:text-muted-foreground transition-colors cursor-pointer"
                  >
                    <span>Product</span>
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
                    { label: "Features", href: "/features" },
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

                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsLoginDialogOpen(true);
                    }}
                    className="w-full flex items-center justify-between py-4 text-left font-display text-[14px] font-medium text-foreground hover:text-muted-foreground transition-colors cursor-pointer pt-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <User className="size-4 text-foreground" />
                      <span>Log in</span>
                    </div>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </button>
                </div>

                <div className="py-6 border-t border-border/40 text-center">
                  <p className="text-xs text-muted-foreground font-sans">
                    Questions about KeilHQ?{" "}
                    <Link href="/support" onClick={closeMenu} className="text-foreground underline font-medium">
                      Contact support
                    </Link>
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
                    {mobileActiveCategory === "product" ? "Product" : "Resources"}
                  </span>
                </button>

                <div
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4 pb-28 space-y-6 touch-pan-y"
                  style={{ WebkitOverflowScrolling: "touch" }}
                >
                  {mobileActiveCategory === "product" &&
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

      {/* ── LOGIN MODAL DIALOG ── */}
      {mounted &&
        isLoginDialogOpen &&
        createPortal(
          <div
            data-lenis-prevent="true"
            data-lenis-prevent-touch="true"
            data-lenis-prevent-wheel="true"
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          >
            <div
              onClick={() => setIsLoginDialogOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
            />

            <div className="relative w-full max-w-lg bg-card border border-border rounded-xl p-5 sm:p-6 shadow-md z-10 animate-in fade-in zoom-in-95 duration-200 select-text flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
              <button
                type="button"
                onClick={() => setIsLoginDialogOpen(false)}
                className="absolute top-4 right-4 p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="size-4.5" />
              </button>

              <div className="flex flex-col gap-0.5 pr-6">
                <h3 className="text-xl font-semibold text-foreground tracking-tight font-display">
                  Get started
                </h3>
                <p className="text-xs text-muted-foreground">
                  Welcome back — log in to your pilot workspace.
                </p>
              </div>

              <a
                href={APP_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3 px-4 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity mt-2 cursor-pointer"
              >
                <span className="text-xs font-semibold">Log in</span>
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
