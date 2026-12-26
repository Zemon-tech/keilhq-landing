import {
  ArrowUp,
  Check,
  ChevronDown,
  FolderKanban,
  Plus,
} from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { FM_FILES, FM_FOLDERS } from "./files.data";
import { FM_CSS } from "./files.css";
import { FmTile } from "./_parts";

/* ---------- Files: drop files into a funnel, Keil AI files and indexes them (animated) ----------
   One 16s loop, all CSS:
   0.5-6s   six files fly from the drop area into the funnel, one by one
   ~2-7s    each lands in its folder on the right with an "Indexed" tick
   7.5s     "6 files indexed"
   8.5-10.5 a question is typed into Ask Keil AI
   10.5-12  Keil AI finds the file; its row lights up
   15-16    fade back to the start
   Units below are canvas --spacing units (4px on the 1280-wide canvas). */

export function FilesFunnel() {
  return (
    <HeroCanvas>
      <style>{FM_CSS}</style>
      <HeroRail active={3} />
      <div className="fm-cycle relative flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
          <FolderKanban className="size-4 text-muted-foreground" strokeWidth={1.8} />
          <span className={`font-semibold ${T[14]}`}>Files</span>
          <span className={`text-muted-foreground ${T[13]}`}>&middot; Acme workspace</span>
          <span className={`ml-auto inline-flex items-center gap-2 bg-foreground px-3.5 py-1.5 font-semibold text-background ${R.md} ${T[13]}`}>
            <Plus className="size-3.5" strokeWidth={2.4} />
            Upload
          </span>
        </div>

        <div className="relative flex-1">
          {/* Drop area */}
          <div className={`absolute left-4 top-4 bottom-4 w-[calc(var(--spacing)*86)] border border-dashed border-border ${R.xl}`}>
            <span className={`absolute bottom-4 left-0 right-0 text-center text-muted-foreground ${T[13]}`}>Drop anything here</span>
          </div>
          {FM_FILES.map((f, i) => (
            <div
              key={f.name}
              className={`fm-f${i} absolute z-10 flex w-[calc(var(--spacing)*46)] items-center gap-2.5 border border-border bg-card px-2.5 py-2 shadow-[0_8px_20px_rgba(0,0,0,0.25)] ${R.lg}`}
              style={{ left: `calc(var(--spacing)*${f.x})`, top: `calc(var(--spacing)*${f.y})` }}
            >
              <FmTile type={f.type} />
              <span className={`min-w-0 flex-1 truncate font-medium ${T[12]}`}>{f.name}</span>
            </div>
          ))}

          {/* Funnel, wide mouth on the left, spout on the right */}
          <div className="absolute left-[calc(var(--spacing)*92)] top-[calc(var(--spacing)*30)] h-[calc(var(--spacing)*106)] w-[calc(var(--spacing)*80)]">
            <svg viewBox="0 0 80 106" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
              <path d="M0 0 L52 40 L80 44 L80 62 L52 66 L0 106 Z" className="fill-card stroke-border" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="absolute left-[calc(var(--spacing)*30)] top-1/2 -translate-y-1/2">
              <span className="grid size-14 place-items-center rounded-2xl bg-foreground shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/keilhq-white.svg" alt="" className="size-7 dark:hidden" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/keilhq.svg" alt="" className="hidden size-7 dark:block" />
              </span>
            </div>
          </div>
          {/* Spout to the folders */}
          <div className="absolute left-[calc(var(--spacing)*172)] top-[calc(var(--spacing)*83)] h-px w-[calc(var(--spacing)*10)] bg-border" />

          {/* Status under the funnel */}
          <div className={`absolute left-[calc(var(--spacing)*92)] top-[calc(var(--spacing)*142)] w-[calc(var(--spacing)*80)] text-center ${T[13]}`}>
            <span className="fm-busy absolute inset-x-0 inline-flex items-center justify-center gap-2 text-muted-foreground">
              <span className="fm-pulse size-2 rounded-full bg-orange-400" />
              Keil AI is filing and indexing
            </span>
            <span className="fm-done absolute inset-x-0 inline-flex items-center justify-center gap-2 font-medium">
              <Check className="size-4 text-copper" strokeWidth={2.6} />
              6 files indexed
            </span>
          </div>

          {/* Folders */}
          <div className={`absolute bottom-4 right-6 top-4 flex w-[calc(var(--spacing)*112)] flex-col border border-border bg-card ${R.xl}`}>
            <div className="flex-1 overflow-hidden px-4 pt-4">
              {FM_FOLDERS.map((folder) => (
                <div key={folder} className="mb-2">
                  <div className={`flex items-center gap-2 px-1 py-1.5 font-semibold ${T[13]}`}>
                    <ChevronDown className="size-3.5 text-muted-foreground" />
                    <FolderKanban className="size-4 text-muted-foreground" strokeWidth={1.8} />
                    {folder}
                  </div>
                  {FM_FILES.map((f, i) =>
                    f.folder !== folder ? null : (
                      <div key={f.name} className={`fm-r${i} ml-6 ${R.md}`}>
                        <div className={`${i === 0 ? "fm-hit" : ""} flex items-center gap-2.5 px-2 py-1.5 ${R.md}`}>
                          <FmTile type={f.type} className="size-6" />
                          <span className={`min-w-0 flex-1 truncate ${T[13]}`}>{f.name}</span>
                          <span className={`inline-flex items-center gap-1 text-copper ${T[11]}`}>
                            <Check className="size-3" strokeWidth={2.6} />
                            Indexed
                          </span>
                        </div>
                      </div>
                    )
                  )}
                </div>
              ))}
            </div>

            {/* Ask Keil AI */}
            <div className="border-t border-border p-4">
              <div className="relative mb-3 h-[calc(var(--spacing)*15)]">
                <div className={`fm-think absolute inset-x-0 top-1/2 -translate-y-1/2 text-muted-foreground ${T[13]}`}>Searching 6 files&hellip;</div>
                <div className={`fm-answer absolute inset-0 flex items-center gap-3 border border-border bg-background/60 px-3 ${R.lg}`}>
                  <FmTile type="ppt" />
                  <div className="min-w-0 flex-1">
                    <div className={`truncate font-semibold ${T[13]}`}>Acme pitch v3.pptx</div>
                    <div className={`truncate text-muted-foreground ${T[11]}`}>In Sales &middot; pricing is on slide 4</div>
                  </div>
                </div>
              </div>
              <div className={`flex items-center gap-3 border border-border bg-background px-3.5 py-2.5 ${R.lg}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/keilhq.svg" alt="" className="size-3.5 dark:hidden" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/keilhq-white.svg" alt="" className="hidden size-3.5 dark:block" />
                <span className={`relative min-w-0 flex-1 ${T[13]}`}>
                  <span className="fm-ph absolute inset-0 text-muted-foreground">Ask Keil AI for any file&hellip;</span>
                  <span className="fm-type">Where is the Acme pitch deck?</span>
                </span>
                <span className="grid size-6 place-items-center rounded-full bg-foreground text-background">
                  <ArrowUp className="size-3" strokeWidth={2.6} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
