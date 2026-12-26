import React from "react";
import { Check, ChevronDown, type LucideIcon } from "lucide-react";
import { C, type Tone, TAG } from "./_palette";

/** The card shell. The foot fades out so the content reads as a longer page. */
export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`relative h-[208px] sm:h-[220px] w-full overflow-hidden rounded-md border ${C.hair} ${C.surface} ${C.text} text-left shadow-[0_12px_32px_rgba(0,0,0,0.35)]`}
    >
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1b1b1d] via-[#1b1b1d]/85 to-transparent"
      />
    </div>
  );
}

export function Pane({
  icon: Icon,
  title,
  meta,
  iconClass,
  flush,
  children,
}: {
  icon: LucideIcon;
  title: string;
  meta?: React.ReactNode;
  iconClass?: string;
  flush?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Frame>
      <div className={`flex h-9 items-center justify-between gap-3 border-b border-white/[0.06] px-3.5`}>
        <span className="inline-flex min-w-0 items-center gap-2 text-[11.5px] font-medium text-[#ededed]">
          <Icon className={`size-3.5 shrink-0 ${iconClass ?? C.muted}`} />
          <span className="truncate">{title}</span>
        </span>
        {meta && <span className={`whitespace-nowrap text-[10px] ${C.muted}`}>{meta}</span>}
      </div>
      <div className={flush ? "" : "px-3.5 py-2.5"}>{children}</div>
    </Frame>
  );
}

export function Tag({ tone = "gray", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-sm border px-2 py-0.5 text-[9.5px] font-medium leading-none ${TAG[tone]}`}
    >
      {children}
    </span>
  );
}

const AVATAR: Record<string, string> = {
  SJ: "bg-gradient-to-br from-[#f8a4a4] to-[#e86f7a] text-[#3a1216]",
  MR: "bg-gradient-to-br from-[#8b7cf6] to-[#5b4bd6] text-white",
  DK: "bg-gradient-to-br from-[#4b5563] to-[#1f2937] text-white",
  PS: "bg-gradient-to-br from-[#38bdf8] to-[#2563eb] text-white",
};

export function Avatar({ initials, size = 5 }: { initials: string; size?: 5 | 6 }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full text-[7.5px] font-semibold ${
        size === 6 ? "size-6" : "size-5"
      } ${AVATAR[initials] ?? AVATAR.DK}`}
    >
      {initials}
    </span>
  );
}

type Dot = "todo" | "progress" | "blocked" | "done";

/** The product's task status circle: ring, half-filled ring, amber ring, check. */
export function StatusDot({ kind }: { kind: Dot }) {
  if (kind === "done") {
    return (
      <span className="grid size-3.5 shrink-0 place-items-center rounded-full border border-[#34d399]/70 text-[#34d399]">
        <Check className="size-2" strokeWidth={3} />
      </span>
    );
  }
  if (kind === "progress") {
    return (
      <span
        className="size-3.5 shrink-0 rounded-full border-[1.5px] border-[#3b82f6]"
        style={{ background: "linear-gradient(90deg, #3b82f6 50%, transparent 50%)" }}
      />
    );
  }
  return (
    <span
      className={`size-3.5 shrink-0 rounded-full border-[1.5px] ${
        kind === "blocked" ? "border-[#f5b21b]" : "border-[#8b7cf6]"
      }`}
    />
  );
}

/** Uppercase section label from the app sidebar. */
export function Section({ children }: { children: React.ReactNode }) {
  return (
    <div className={`flex items-center gap-1.5 pb-1 pt-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${C.muted}`}>
      <ChevronDown className="size-2.5" />
      {children}
    </div>
  );
}

export function TaskRow({
  kind,
  children,
  right,
  dim,
  strike,
}: {
  kind: Dot;
  children: React.ReactNode;
  right?: React.ReactNode;
  dim?: boolean;
  strike?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between gap-3 py-1.5 ${dim ? "opacity-55" : ""}`}>
      <span className="inline-flex min-w-0 items-center gap-2">
        <StatusDot kind={kind} />
        <span
          className={`truncate text-[11.5px] font-medium ${strike ? "text-[#6b6b72] line-through" : "text-[#ededed]"}`}
        >
          {children}
        </span>
      </span>
      {right && <span className={`whitespace-nowrap text-[10px] ${C.muted}`}>{right}</span>}
    </div>
  );
}

/** Date pill with a hairline either side, as in the app's activity feed. */
export function DateDivider({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px flex-1 bg-white/[0.08]" />
      <span
        className={`rounded-sm border ${C.hair} ${C.raised} px-2.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.08em] ${C.muted}`}
      >
        {children}
      </span>
      <span className="h-px flex-1 bg-white/[0.08]" />
    </div>
  );
}
