"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  EyeOff,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
} from "lucide-react";
import {
  AMBER_ROSE_DEFAULT,
  BLEND_MODES,
  BlendModeOption,
  GradientConfig,
  StyleMode,
  buildSeparatedLayers,
  generateProductionCss,
  generateRandomPalette,
  getDefaultForMode,
  layersToCssStrings,
  renderGradientToCanvas,
} from "./presets";

type ExportResolution = "1920x1080" | "2560x1440" | "3840x2160" | "viewport";

const RESOLUTION_OPTIONS: { value: ExportResolution; label: string }[] = [
  { value: "1920x1080", label: "1920 × 1080 (FHD)" },
  { value: "2560x1440", label: "2560 × 1440 (QHD)" },
  { value: "3840x2160", label: "3840 × 2160 (4K)" },
  { value: "viewport", label: "Current Viewport" },
];

export default function GradientPlaygroundPage() {
  const [config, setConfig] = useState<GradientConfig>(AMBER_ROSE_DEFAULT);
  const [panelOpen, setPanelOpen] = useState<boolean>(true);
  const [showCssCode, setShowCssCode] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [resolution, setResolution] = useState<ExportResolution>("1920x1080");
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      if (e.key === "h" || e.key === "H") {
        setPanelOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const { baseStyle, overlayStyle, hasOverlay } = useMemo(() => {
    const { baseLayers, overlayLayers, overlayBlendMode } =
      buildSeparatedLayers(config);
    const baseCss = layersToCssStrings(baseLayers);
    const overlayCss = layersToCssStrings(overlayLayers);

    return {
      hasOverlay: overlayLayers.length > 0,
      baseStyle: {
        backgroundColor: config.darkBase,
        backgroundImage: baseCss.backgroundImage,
        backgroundBlendMode: baseCss.backgroundBlendMode,
      } as React.CSSProperties,
      overlayStyle: {
        backgroundImage: overlayCss.backgroundImage,
        backgroundBlendMode: overlayCss.backgroundBlendMode,
        mixBlendMode: overlayBlendMode,
        filter: config.lineBlur > 0 ? `blur(${config.lineBlur}px)` : undefined,
      } as React.CSSProperties,
    };
  }, [config]);

  const productionCss = useMemo(() => generateProductionCss(config), [config]);

  const updateConfig = useCallback(
    <K extends keyof GradientConfig>(key: K, value: GradientConfig[K]) => {
      setConfig((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleStyleModeChange = useCallback((mode: StyleMode) => {
    setConfig(getDefaultForMode(mode));
  }, []);

  const handleRandomize = useCallback(() => {
    setConfig((prev) => generateRandomPalette(prev));
  }, []);

  const handleReset = useCallback(() => {
    setConfig(getDefaultForMode(config.styleMode));
  }, [config.styleMode]);

  const handleCopyCss = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(productionCss);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = productionCss;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }, [productionCss]);

  const handleDownloadPng = useCallback(() => {
    setIsExporting(true);
    requestAnimationFrame(() => {
      try {
        let width = 1920;
        let height = 1080;
        if (resolution === "2560x1440") {
          width = 2560;
          height = 1440;
        } else if (resolution === "3840x2160") {
          width = 3840;
          height = 2160;
        } else if (resolution === "viewport") {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          width = Math.round(window.innerWidth * dpr);
          height = Math.round(window.innerHeight * dpr);
        }

        const offscreen = document.createElement("canvas");
        renderGradientToCanvas(offscreen, config, width, height);

        offscreen.toBlob((blob) => {
          if (!blob) {
            setIsExporting(false);
            return;
          }
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `${config.styleMode}-gradient-${width}x${height}.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          setIsExporting(false);
        }, "image/png");
      } catch {
        setIsExporting(false);
      }
    });
  }, [config, resolution]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        originX: config.offsetX,
        originY: config.offsetY,
      };
    },
    [config.offsetX, config.offsetY]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragRef.current) return;
      const dxPct =
        ((e.clientX - dragRef.current.startX) / window.innerWidth) * 100;
      const dyPct =
        ((e.clientY - dragRef.current.startY) / window.innerHeight) * 100;
      const nextX = Math.max(
        -50,
        Math.min(50, Math.round(dragRef.current.originX + dxPct))
      );
      const nextY = Math.max(
        -50,
        Math.min(50, Math.round(dragRef.current.originY + dyPct))
      );
      setConfig((prev) =>
        prev.offsetX === nextX && prev.offsetY === nextY
          ? prev
          : { ...prev, offsetX: nextX, offsetY: nextY }
      );
    },
    []
  );

  const handlePointerUp = useCallback(() => {
    dragRef.current = null;
    setIsDragging(false);
  }, []);

  const isFluted = config.styleMode === "fluted";
  const isSlate = config.styleMode === "slate";
  const isAmberRose = config.styleMode === "amber-rose";
  const hasRibs = isFluted || isSlate;

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      {/* Full-viewport 60fps gradient canvas (drag to pan color pattern) */}
      <div
        aria-label="Interactive gradient canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`absolute inset-0 h-full w-full touch-none select-none overflow-hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={baseStyle}
      >
        {hasOverlay && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-12"
            style={overlayStyle}
          />
        )}
      </div>

      {/* Collapsed floating toggle pill */}
      {!panelOpen && (
        <button
          type="button"
          onClick={() => setPanelOpen(true)}
          className="fixed top-5 right-5 z-30 flex items-center gap-2 rounded-full border border-white/15 bg-[#111214]/85 px-3.5 py-2 text-xs font-medium text-[#F7F8F8] shadow-lg backdrop-blur-md transition hover:border-white/30 hover:bg-[#18191C]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#9CA0A6]" />
          <span>Controls</span>
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#9CA0A6]">
            H
          </kbd>
        </button>
      )}

      {/* Floating Control Panel */}
      {panelOpen && (
        <aside className="fixed top-4 right-4 z-30 flex max-h-[calc(100vh-32px)] w-[336px] flex-col rounded-xl border border-white/10 bg-[#111214]/92 text-[#F7F8F8] shadow-2xl backdrop-blur-xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  background: `linear-gradient(135deg, ${config.secondaryColor}, ${config.accentColor})`,
                }}
              />
              <h1 className="text-[13px] font-medium tracking-tight text-[#F7F8F8]">
                Gradient Studio
              </h1>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset to Reference"
                className="rounded-md p-1.5 text-[#8A8F98] transition hover:bg-white/[0.06] hover:text-[#F7F8F8]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                title="Hide controls (H)"
                className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-[#8A8F98] transition hover:bg-white/[0.06] hover:text-[#F7F8F8]"
              >
                <EyeOff className="h-3.5 w-3.5" />
                <span>Hide</span>
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="gp-scroll flex-1 space-y-5 overflow-y-auto px-4 py-4">
            {/* Design Switcher */}
            <section>
              <span className="mb-2 block text-[11px] font-medium uppercase tracking-wider text-[#8A8F98]">
                Design
              </span>
              <div className="grid grid-cols-2 gap-1 rounded-lg border border-white/[0.08] bg-[#0B0C0E] p-1">
                <button
                  type="button"
                  onClick={() => handleStyleModeChange("fluted")}
                  className={`rounded-md px-2 py-1.5 text-[11px] font-medium transition ${
                    isFluted
                      ? "bg-white/[0.12] text-[#F7F8F8]"
                      : "text-[#8A8F98] hover:text-[#F7F8F8]"
                  }`}
                >
                  Fluted Glass
                </button>
                <button
                  type="button"
                  onClick={() => handleStyleModeChange("streaks")}
                  className={`rounded-md px-2 py-1.5 text-[11px] font-medium transition ${
                    config.styleMode === "streaks"
                      ? "bg-white/[0.12] text-[#F7F8F8]"
                      : "text-[#8A8F98] hover:text-[#F7F8F8]"
                  }`}
                >
                  Violet Streaks
                </button>
                <button
                  type="button"
                  onClick={() => handleStyleModeChange("slate")}
                  className={`rounded-md px-2 py-1.5 text-[11px] font-medium transition ${
                    isSlate
                      ? "bg-white/[0.12] text-[#F7F8F8]"
                      : "text-[#8A8F98] hover:text-[#F7F8F8]"
                  }`}
                >
                  Slate Reed
                </button>
                <button
                  type="button"
                  onClick={() => handleStyleModeChange("amber-rose")}
                  className={`rounded-md px-2 py-1.5 text-[11px] font-medium transition ${
                    isAmberRose
                      ? "bg-white/[0.12] text-[#F7F8F8]"
                      : "text-[#8A8F98] hover:text-[#F7F8F8]"
                  }`}
                >
                  Amber Rose
                </button>
              </div>
            </section>

            {/* Color Stops */}
            <section>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#8A8F98]">
                  Palette
                </span>
                <button
                  type="button"
                  onClick={handleRandomize}
                  className="flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-[#F7F8F8] transition hover:border-white/20 hover:bg-white/[0.08]"
                >
                  <Shuffle className="h-3 w-3 text-[#9CA0A6]" />
                  <span>Randomize</span>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <ColorStopInput
                  label={
                    isFluted
                      ? "Void Base"
                      : isSlate
                        ? "Shadow Trough"
                        : isAmberRose
                          ? "Deep Black"
                          : "Dark Base"
                  }
                  value={config.darkBase}
                  onChange={(v) => updateConfig("darkBase", v)}
                />
                <ColorStopInput
                  label={
                    isFluted
                      ? "Amber Glow"
                      : isSlate
                        ? "Charcoal Slate"
                        : isAmberRose
                          ? "Golden Amber"
                          : "Deep Violet"
                  }
                  value={config.secondaryColor}
                  onChange={(v) => updateConfig("secondaryColor", v)}
                />
                <ColorStopInput
                  label={
                    isFluted
                      ? "Crest Light"
                      : isSlate
                        ? "Gunmetal Light"
                        : isAmberRose
                          ? "Hot Rose"
                          : "Magenta Core"
                  }
                  value={config.primaryColor}
                  onChange={(v) => updateConfig("primaryColor", v)}
                />
                <ColorStopInput
                  label={
                    isFluted
                      ? "Electric Blue"
                      : isSlate
                        ? "Mid Shadow"
                        : isAmberRose
                          ? "Deep Crimson"
                          : "Periwinkle"
                  }
                  value={config.accentColor}
                  onChange={(v) => updateConfig("accentColor", v)}
                />
                {(hasRibs || isAmberRose) && (
                  <div className="col-span-2">
                    <ColorStopInput
                      label={
                        isSlate
                          ? "Right Sheen"
                          : isAmberRose
                            ? "Espresso Edge"
                            : "Top-Right Corner Accent"
                      }
                      value={config.cornerAccent}
                      onChange={(v) => updateConfig("cornerAccent", v)}
                    />
                  </div>
                )}
              </div>
            </section>

            {/* Direction & Optics */}
            <section className="space-y-3.5">
              <span className="block text-[11px] font-medium uppercase tracking-wider text-[#8A8F98]">
                {hasRibs ? "Fluted Optics & Geometry" : "Streaks & Geometry"}
              </span>

              <SliderControl
                label="Angle"
                value={config.angle}
                min={0}
                max={360}
                unit="°"
                onChange={(v) => updateConfig("angle", v)}
              />

              <SliderControl
                label="Band Spread"
                value={config.spread}
                min={40}
                max={180}
                unit="%"
                onChange={(v) => updateConfig("spread", v)}
              />

              <SliderControl
                label="Curvature"
                value={config.curvature}
                min={-100}
                max={100}
                unit=""
                onChange={(v) => updateConfig("curvature", v)}
              />

              {hasRibs ? (
                <>
                  <SliderControl
                    label="Rib Width"
                    value={config.ribWidth}
                    min={12}
                    max={64}
                    unit="px"
                    onChange={(v) => updateConfig("ribWidth", v)}
                  />
                  <SliderControl
                    label="Rib Depth"
                    value={config.ribDepth}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(v) => updateConfig("ribDepth", v)}
                  />
                  <SliderControl
                    label="Line Blur"
                    value={config.lineBlur}
                    min={0}
                    max={16}
                    step={0.5}
                    unit="px"
                    onChange={(v) => updateConfig("lineBlur", v)}
                  />
                </>
              ) : (
                <>
                  <SliderControl
                    label="Streak Intensity"
                    value={config.streakIntensity}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(v) => updateConfig("streakIntensity", v)}
                  />
                  <SliderControl
                    label="Glow Intensity"
                    value={config.glowIntensity}
                    min={0}
                    max={100}
                    unit="%"
                    onChange={(v) => updateConfig("glowIntensity", v)}
                  />
                  <SliderControl
                    label="Streak Blur"
                    value={config.lineBlur}
                    min={0}
                    max={20}
                    step={0.5}
                    unit="px"
                    onChange={(v) => updateConfig("lineBlur", v)}
                  />
                </>
              )}

              {/* X / Y Position Offset */}
              <div className="space-y-3 border-t border-white/[0.06] pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#8A8F98]">
                    Pattern Position
                  </span>
                  {(config.offsetX !== 0 || config.offsetY !== 0) && (
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          offsetX: 0,
                          offsetY: 0,
                        }))
                      }
                      className="text-[11px] text-[#8A8F98] transition hover:text-[#F7F8F8]"
                    >
                      Center
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <SliderControl
                    label="X Offset"
                    value={config.offsetX}
                    min={-50}
                    max={50}
                    unit="%"
                    onChange={(v) => updateConfig("offsetX", v)}
                  />
                  <SliderControl
                    label="Y Offset"
                    value={config.offsetY}
                    min={-50}
                    max={50}
                    unit="%"
                    onChange={(v) => updateConfig("offsetY", v)}
                  />
                </div>
              </div>

              {/* Blend Mode */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#9CA0A6]">Blend Mode</span>
                </div>
                <div className="grid grid-cols-3 gap-1">
                  {BLEND_MODES.map((bm) => (
                    <button
                      key={bm.value}
                      type="button"
                      onClick={() =>
                        updateConfig("blendMode", bm.value as BlendModeOption)
                      }
                      className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition ${
                        config.blendMode === bm.value
                          ? "border-white/30 bg-white/[0.1] text-[#F7F8F8]"
                          : "border-white/[0.07] bg-white/[0.02] text-[#8A8F98] hover:border-white/15 hover:text-[#F7F8F8]"
                      }`}
                    >
                      {bm.label}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Export & Copy */}
            <section className="space-y-2.5 border-t border-white/[0.08] pt-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#8A8F98]">
                  Export
                </span>
                <button
                  type="button"
                  onClick={() => setShowCssCode((prev) => !prev)}
                  className="flex items-center gap-1 text-[11px] text-[#8A8F98] transition hover:text-[#F7F8F8]"
                >
                  {showCssCode ? (
                    <Eye className="h-3 w-3" />
                  ) : (
                    <Code2 className="h-3 w-3" />
                  )}
                  <span>{showCssCode ? "Hide CSS" : "View CSS"}</span>
                </button>
              </div>

              {showCssCode && (
                <pre className="gp-scroll max-h-36 overflow-auto rounded-lg border border-white/[0.08] bg-[#090A0B] p-2.5 font-mono text-[10px] leading-relaxed text-[#9CA0A6]">
                  {productionCss}
                </pre>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopyCss}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#F7F8F8] px-3 py-2 text-xs font-medium text-[#0D0E10] transition hover:bg-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied CSS</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy CSS</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <select
                  aria-label="PNG Export Resolution"
                  value={resolution}
                  onChange={(e) =>
                    setResolution(e.target.value as ExportResolution)
                  }
                  className="h-8 flex-1 rounded-lg border border-white/10 bg-[#16171A] px-2 text-[11px] text-[#F7F8F8] outline-none focus:border-white/25"
                >
                  {RESOLUTION_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={isExporting}
                  className="flex h-8 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 text-xs font-medium text-[#F7F8F8] transition hover:border-white/25 hover:bg-white/[0.12] disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{isExporting ? "Saving..." : "PNG"}</span>
                </button>
              </div>
            </section>
          </div>
        </aside>
      )}
    </main>
  );
}

// ── Subcomponents ────────────────────────────────────────────────────────────

function ColorStopInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-2.5 py-2 transition hover:border-white/15 hover:bg-white/[0.04]">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        className="h-5 w-5 shrink-0 cursor-pointer appearance-none rounded border border-white/20 bg-transparent p-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded [&::-webkit-color-swatch]:border-none"
      />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[11px] text-[#9CA0A6]">{label}</div>
        <div className="font-mono text-[11px] font-medium text-[#F7F8F8]">
          {value.toUpperCase()}
        </div>
      </div>
    </label>
  );
}

function SliderControl({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (val: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#9CA0A6]">{label}</span>
        <span className="font-mono text-[11px] text-[#F7F8F8]">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="gp-slider"
      />
    </div>
  );
}
