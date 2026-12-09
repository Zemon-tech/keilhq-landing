"use client";

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

const WORD = "KeilHQ";
const CHAR_LIST = WORD.split("");
// Initial fallback offsets until SVG getStartPositionOfChar measures exact font kerning
const FALLBACK_X = [7.5, 198, 360, 428, 498, 728];

export function FooterWatermark() {
  const uid = useId().replace(/:/g, "");
  const gradId = `keil-grad-${uid}`;
  const maskGradId = `keil-mask-grad-${uid}`;
  const maskId = `keil-mask-${uid}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const maskGradRef = useRef<SVGRadialGradientElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [charX, setCharX] = useState<number[]>(FALLBACK_X);

  // Track pointer attraction target vs automatic ambient sweep
  const isHoveredRef = useRef(false);
  const targetRef = useRef({ cx: 50, cy: 55 });
  const currentRef = useRef({ cx: 50, cy: 55 });

  // Measure exact native font kerning positions for each character
  useLayoutEffect(() => {
    const el = measureRef.current;
    if (!el || typeof el.getStartPositionOfChar !== "function") return;
    try {
      const measured = CHAR_LIST.map((_, i) => el.getStartPositionOfChar(i).x);
      if (measured.every((x) => Number.isFinite(x))) {
        setCharX(measured);
      }
    } catch {
      // Keep fallback positions if SVG text is not yet laid out
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Damped spotlight loop: follows cursor when hovered, gently sweeps automatically otherwise
  useEffect(() => {
    if (!isVisible) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (!isHoveredRef.current) {
        const t = (now - startTime) * 0.00045;
        targetRef.current.cx = 50 + Math.sin(t) * 42;
        targetRef.current.cy = 55 + Math.cos(t * 0.7) * 18;
      }

      currentRef.current.cx += (targetRef.current.cx - currentRef.current.cx) * 0.08;
      currentRef.current.cy += (targetRef.current.cy - currentRef.current.cy) * 0.08;

      if (maskGradRef.current) {
        maskGradRef.current.setAttribute("cx", `${currentRef.current.cx.toFixed(2)}%`);
        maskGradRef.current.setAttribute("cy", `${currentRef.current.cy.toFixed(2)}%`);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    isHoveredRef.current = true;
    targetRef.current.cx = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    targetRef.current.cy = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
  };

  const textStyle: React.CSSProperties = {
    fontSize: "292px",
    letterSpacing: "-0.04em",
    paintOrder: "stroke fill",
  };

  const renderCharGroup = (
    char: string,
    idx: number,
    layerProps: React.SVGProps<SVGTextElement>
  ) => (
    <g
      key={`${char}-${idx}`}
      className="motion-reduce:!transform-none motion-reduce:!opacity-100 motion-reduce:transition-none"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translate3d(0, 0, 0)" : "translate3d(0, 45%, 0)",
        transition:
          "transform 1350ms cubic-bezier(0.16, 1, 0.3, 1), opacity 1100ms cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: `${idx * 120}ms`,
      }}
    >
      <text
        x={charX[idx]}
        y="218"
        fill="var(--background)"
        strokeLinejoin="round"
        strokeWidth={2.6}
        className="font-display font-bold"
        style={textStyle}
        {...layerProps}
      >
        {char}
      </text>
    </g>
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full overflow-hidden select-none cursor-default"
      aria-hidden="true"
    >
      <svg ref={svgRef} viewBox="0 0 1000 170" className="w-full h-auto block">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--color-marigold)" />
            <stop offset="35%" stopColor="var(--color-clay)" />
            <stop offset="70%" stopColor="var(--color-copper)" />
            <stop offset="100%" stopColor="var(--color-sandstone)" />
          </linearGradient>

          <radialGradient
            id={maskGradId}
            ref={maskGradRef}
            gradientUnits="userSpaceOnUse"
            r="26%"
            cx="50%"
            cy="55%"
          >
            <stop offset="0%" stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </radialGradient>

          <mask id={maskId}>
            <rect x="0" y="0" width="100%" height="100%" fill={`url(#${maskGradId})`} />
          </mask>
        </defs>

        {/* Hidden measurement element for exact native kerning per character */}
        <text
          ref={measureRef}
          x="500"
          y="218"
          textAnchor="middle"
          textLength="985"
          lengthAdjust="spacing"
          opacity={0}
          pointerEvents="none"
          className="font-display font-bold"
          style={textStyle}
        >
          {WORD}
        </text>

        {/* Base Outlined Text (char-by-char wave) */}
        <g className="stroke-foreground/15 dark:stroke-[#F7F4EE]/15">
          {CHAR_LIST.map((char, idx) => renderCharGroup(char, idx, {}))}
        </g>

        {/* Crisp Colored Stroke Layer (auto-sweeps & attracts to cursor) */}
        <g mask={`url(#${maskId})`}>
          {CHAR_LIST.map((char, idx) =>
            renderCharGroup(char, idx, {
              stroke: `url(#${gradId})`,
            })
          )}
        </g>
      </svg>
    </div>
  );
}
