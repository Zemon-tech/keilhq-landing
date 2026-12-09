"use client";

import React, { useState, useEffect, useId } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown } from "lucide-react";

export interface TocEntry {
  id: string;
  text: string;
  level: number;
}

const HEADER_OFFSET_PX = 140;

function useActiveHeading(items: TocEntry[]) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const elements = items
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

      // If scrolled to the very bottom, highlight the last heading
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        const lastId = elements[elements.length - 1].id;
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= HEADER_OFFSET_PX) {
          current = el.id;
        } else {
          break;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return [activeId, setActiveId] as const;
}

export function BlogTocDesktop({ items }: { items: TocEntry[] }) {
  const [activeId, setActiveId] = useActiveHeading(items);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setActiveId(id);
    el.scrollIntoView({ block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <aside className="hidden lg:flex lg:sticky lg:top-28 flex-col items-start">
      <Link
        href="/now"
        aria-label="Back to Now"
        className="size-8 rounded-md bg-muted/70 hover:bg-muted text-foreground inline-flex items-center justify-center"
      >
        <ArrowLeft className="size-4" />
      </Link>

      {items.length > 0 ? (
        <nav aria-label="Contents" className="flex flex-col mt-8 w-full">
          <span className="text-[13px] font-medium text-foreground mb-3">
            Contents
          </span>
          <ul className="flex flex-col gap-2">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleClick(e, item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`block text-[13px] leading-snug ${
                      item.level === 3 ? "pl-3" : ""
                    } ${
                      isActive
                        ? "text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </aside>
  );
}

export function BlogTocMobile({ items }: { items: TocEntry[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useActiveHeading(items);
  const listId = useId();

  if (items.length === 0) return null;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setActiveId(id);
    setIsOpen(false);
    el.scrollIntoView({ block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="lg:hidden w-full mb-7 border-b border-border">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={listId}
        className="w-full flex items-center justify-between py-3.5 text-left text-[15px] font-medium text-foreground cursor-pointer"
      >
        <span>In this guide</span>
        <ChevronDown
          className={`size-4 text-muted-foreground ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen ? (
        <nav id={listId} aria-label="In this guide" className="pb-5 pt-1">
          <ul className="flex flex-col gap-2.5">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleClick(e, item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`block text-[14px] leading-snug ${
                      item.level === 3 ? "pl-3" : ""
                    } ${
                      isActive
                        ? "text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
