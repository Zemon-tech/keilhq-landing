
import React from "react";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  FileText,
  Folder,
  GitPullRequest,
  Globe,
  Link2,
  Lock,
  Mail,
  MessageSquare,
  Mic,
  Plug,
  Receipt,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { USE_CASE_VISUAL_DATA } from "./use-case-visual-data";
import { PM_VISUALS } from "@/_components/landing/visuals/use-case-pm/registry";
import { mergeRegistries } from "@/_components/landing/visuals/_shared/merge-registries";
import type { Tone, VisualSpec, IconName } from "./use-case-visual-data";

/**
 * Faux product UI for the use case pages. One small template per kind of
 * screen (list, board, thread, form, AI answer, approval, checklist, stats,
 * table, limit). Each card on each page supplies its own words through
 * `use-case-visual-data.ts`, so the UI always matches the copy next to it.
 */

const ICONS: Record<IconName, React.ComponentType<{ className?: string }>> = {
  alert: AlertCircle,
  calendar: Calendar,
  clock: Clock,
  file: FileText,
  folder: Folder,
  git: GitPullRequest,
  globe: Globe,
  link: Link2,
  lock: Lock,
  mail: Mail,
  chat: MessageSquare,
  mic: Mic,
  plug: Plug,
  receipt: Receipt,
  shield: ShieldCheck,
  spark: Sparkles,
  users: Users,
};

const TONE: Record<Tone, string> = {
  ok: "bg-copper/10 text-copper",
  warn: "bg-marigold/15 text-marigold",
  bad: "bg-clay/10 text-clay dark:text-sandstone",
  info: "bg-indigo/10 text-indigo dark:text-sandstone",
  mute: "bg-muted text-muted-foreground",
};

const DOT: Record<Tone, string> = {
  ok: "bg-copper",
  warn: "bg-marigold",
  bad: "bg-clay",
  info: "bg-indigo",
  mute: "bg-muted-foreground/40",
};

const PANEL =
  "w-full rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-2.5 text-left";

function Chip({ tone = "mute", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10.5px] font-medium whitespace-nowrap ${TONE[tone]}`}
    >
      {children}
    </span>
  );
}

function Head({ title, icon, right }: { title: string; icon?: IconName; right?: string }) {
  const Icon = icon ? ICONS[icon] : null;
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/70 pb-2">
      <span className="inline-flex items-center gap-2 min-w-0 text-[12px] font-semibold tracking-tight text-foreground">
        {Icon ? <Icon className="size-3.5 text-copper shrink-0" /> : <span className="size-2 rounded-full bg-copper shrink-0" />}
        <span className="truncate">{title}</span>
      </span>
      {right && <span className="text-[10.5px] text-muted-foreground whitespace-nowrap">{right}</span>}
    </div>
  );
}

function Foot({ children }: { children: React.ReactNode }) {
  return <p className="text-[10.5px] font-medium text-muted-foreground">{children}</p>;
}

function Button({ children, primary = false }: { children: React.ReactNode; primary?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap ${
        primary ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground font-medium"
      }`}
    >
      {children}
    </span>
  );
}

function ListVisual({ spec }: { spec: Extract<VisualSpec, { t: "list" }> }) {
  return (
    <div className={PANEL}>
      <Head title={spec.title} icon={spec.icon} right={spec.right} />
      <div className="flex flex-col divide-y divide-border/70 rounded-sm border border-border/80 bg-card/30 overflow-hidden">
        {spec.rows.map(([label, meta, tone], i) => (
          <div key={`${label}-${i}`} className="flex items-center justify-between gap-3 px-3 py-1.5">
            <span className="text-[12px] font-medium text-foreground truncate">{label}</span>
            {meta &&
              (tone ? (
                <Chip tone={tone}>{meta}</Chip>
              ) : (
                <span className="text-[11px] text-muted-foreground whitespace-nowrap">{meta}</span>
              ))}
          </div>
        ))}
      </div>
      {spec.foot && <Foot>{spec.foot}</Foot>}
    </div>
  );
}

function BoardVisual({ spec }: { spec: Extract<VisualSpec, { t: "board" }> }) {
  return (
    <div className={PANEL}>
      <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${spec.cols.length}, minmax(0, 1fr))` }}>
        {spec.cols.map(([name, cards]) => (
          <div key={name} className="flex flex-col gap-2 rounded-sm bg-muted/50 p-2">
            <span className="text-[10.5px] font-semibold text-muted-foreground truncate">{name}</span>
            {cards.map(([label, tone], i) => (
              <div
                key={`${label}-${i}`}
                className="rounded-md border border-border bg-background px-2 py-1.5 text-[11px] font-medium text-foreground flex items-center justify-between gap-1.5"
              >
                <span className="truncate">{label}</span>
                {tone && <span className={`size-1.5 rounded-full shrink-0 ${DOT[tone]}`} />}
              </div>
            ))}
          </div>
        ))}
      </div>
      {spec.foot && <Foot>{spec.foot}</Foot>}
    </div>
  );
}

function ThreadVisual({ spec }: { spec: Extract<VisualSpec, { t: "thread" }> }) {
  return (
    <div className={PANEL}>
      <Head title={spec.title} icon="chat" />
      <div className="flex flex-col gap-2">
        {spec.msgs.map(([who, text], i) => (
          <div key={`${who}-${i}`} className="flex flex-col gap-0.5">
            <span className="text-[10px] font-semibold text-muted-foreground">{who}</span>
            <span className="self-start rounded-md rounded-tl-none bg-muted/70 px-2.5 py-1.5 text-[11.5px] leading-snug text-foreground">
              {text}
            </span>
          </div>
        ))}
      </div>
      {spec.note && <Chip tone="warn">{spec.note}</Chip>}
    </div>
  );
}

function ActivityVisual({ spec }: { spec: Extract<VisualSpec, { t: "activity" }> }) {
  return (
    <div className="w-full flex flex-col gap-3 text-left">
      <div className="rounded-lg border border-border bg-background p-3 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none">
        <div className="flex items-center gap-2 mb-2">
          <span className="grid size-5 place-items-center rounded-full bg-indigo/15 text-indigo dark:text-sandstone">
            <Sparkles className="size-3" />
          </span>
          <span className="text-[11.5px] font-semibold text-foreground">AI Summary</span>
        </div>
        <p className="text-[10.5px] leading-[1.5] text-muted-foreground">{spec.summary}</p>
      </div>
      <div className="flex flex-col gap-2.5 rounded-lg border border-border bg-background p-3 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none">
        {spec.entries.map((e) => (
          <div key={e.name} className="flex items-start gap-2">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-muted text-[8px] font-semibold text-foreground">
              {e.initials}
            </span>
            <div className="flex flex-col gap-0.5 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[10.5px] font-semibold text-foreground">{e.name}</span>
                {e.via && (
                  <span className="rounded bg-muted px-1 py-px text-[8.5px] text-foreground">{e.via}</span>
                )}
                <span className="text-[9px] text-muted-foreground whitespace-nowrap">{e.time}</span>
              </div>
              {e.lines.map((l) => (
                <span key={l} className="text-[11px] leading-snug text-foreground">
                  {l}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FormVisual({ spec }: { spec: Extract<VisualSpec, { t: "form" }> }) {
  return (
    <div className={PANEL}>
      <Head title={spec.title} />
      <div className="flex flex-col gap-2">
        {spec.fields.map(([label, value]) => (
          <div key={label} className="flex flex-col gap-1">
            <span className="text-[10px] font-medium text-muted-foreground">{label}</span>
            <span className="rounded-md border border-border bg-card/50 px-2.5 py-1.5 text-[11.5px] text-foreground truncate">
              {value}
            </span>
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <Button primary>{spec.cta}</Button>
      </div>
    </div>
  );
}

function AskVisual({ spec }: { spec: Extract<VisualSpec, { t: "ask" }> }) {
  return (
    <div className={PANEL}>
      <div className="rounded-sm border border-border bg-card/70 px-3 py-2 flex items-center gap-2">
        <Sparkles className="size-3.5 text-copper shrink-0" />
        <span className="text-[11.5px] font-medium text-foreground leading-snug">{spec.q}</span>
      </div>
      <div className="rounded-sm border border-border/80 bg-card/40 p-3 flex flex-col gap-2">
        <p className="text-[11.5px] leading-relaxed text-foreground/90">{spec.a}</p>
        <div className="flex flex-wrap gap-1.5">
          {spec.chips.map((c) => (
            <Chip key={c} tone="ok">
              {c}
            </Chip>
          ))}
        </div>
      </div>
      {spec.foot && (
        <div className="flex items-center justify-between rounded-sm border border-copper/25 bg-copper/[0.06] px-3 py-1.5 text-[11px]">
          <span className="font-medium text-foreground">{spec.foot}</span>
          <ArrowRight className="size-3 text-copper" />
        </div>
      )}
    </div>
  );
}

function ApproveVisual({ spec }: { spec: Extract<VisualSpec, { t: "approve" }> }) {
  return (
    <div className={PANEL}>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-copper">
          <ShieldCheck className="size-3.5" /> {spec.title}
        </span>
        <span className="text-[10.5px] text-muted-foreground">{spec.items.length} proposed</span>
      </div>
      <div className="rounded-sm border border-border bg-card/50 divide-y divide-border/70">
        {spec.items.map(([label, meta]) => (
          <div key={label} className="flex items-center justify-between gap-3 px-3 py-1.5">
            <span className="text-[11.5px] font-medium text-foreground truncate">{label}</span>
            <span className="text-[10.5px] text-muted-foreground whitespace-nowrap">{meta}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-end gap-2">
        <Button>Edit</Button>
        <Button primary>
          <Check className="size-3" /> {spec.cta}
        </Button>
      </div>
    </div>
  );
}

function CheckVisual({ spec }: { spec: Extract<VisualSpec, { t: "check" }> }) {
  return (
    <div className={PANEL}>
      <Head title={spec.title} right={spec.right} />
      <div className="flex flex-col gap-2">
        {spec.items.map(([label, done]) => (
          <div key={label} className="flex items-center gap-2.5">
            <span
              className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${
                done ? "border-copper bg-copper text-primary-foreground" : "border-border text-muted-foreground"
              }`}
            >
              {done ? <Check className="size-2.5" /> : <X className="size-2.5 opacity-60" />}
            </span>
            <span className={`text-[12px] ${done ? "text-foreground font-medium" : "text-muted-foreground"}`}>
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatsVisual({ spec }: { spec: Extract<VisualSpec, { t: "stats" }> }) {
  return (
    <div className={PANEL}>
      {spec.title && <Head title={spec.title} />}
      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${spec.tiles.length}, minmax(0, 1fr))` }}>
        {spec.tiles.map(([label, value]) => (
          <div key={label} className="rounded-sm border border-border/80 bg-card/60 p-2.5 flex flex-col gap-0.5">
            <span className="text-[10px] font-medium text-muted-foreground truncate">{label}</span>
            <span className="font-display text-[17px] font-semibold tracking-tight text-foreground">{value}</span>
          </div>
        ))}
      </div>
      {spec.rows && (
        <div className="flex flex-col divide-y divide-border/70 rounded-sm border border-border/80 bg-card/30 overflow-hidden">
          {spec.rows.map(([label, meta, tone]) => (
            <div key={label} className="flex items-center justify-between gap-3 px-3 py-1.5">
              <span className="text-[12px] font-medium text-foreground truncate">{label}</span>
              <Chip tone={tone ?? "mute"}>{meta}</Chip>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TableVisual({ spec }: { spec: Extract<VisualSpec, { t: "table" }> }) {
  const cols = { gridTemplateColumns: `repeat(${spec.cols.length}, minmax(0, 1fr))` };
  return (
    <div className={`${PANEL} gap-0 p-0 overflow-hidden`}>
      <div className="grid gap-2 border-b border-border/70 bg-muted/50 px-3.5 py-2" style={cols}>
        {spec.cols.map((c) => (
          <span key={c} className="text-[10.5px] font-semibold text-muted-foreground truncate">
            {c}
          </span>
        ))}
      </div>
      {spec.rows.map((row, i) => (
        <div key={i} className="grid gap-2 border-b border-border/60 px-3.5 py-1.5 last:border-b-0" style={cols}>
          {row.map((cell, j) => (
            <span
              key={j}
              className={`text-[11.5px] truncate ${j === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}
            >
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function LimitVisual({ spec }: { spec: Extract<VisualSpec, { t: "limit" }> }) {
  const Icon = ICONS[spec.icon];
  return (
    <div className="w-full rounded-sm border border-dashed border-border bg-background/70 p-5 flex flex-col items-center gap-2.5 text-center">
      <span className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Icon className="size-4" />
      </span>
      <span className="text-[13px] font-semibold tracking-tight text-foreground">{spec.title}</span>
      <Chip tone="mute">{spec.note}</Chip>
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-copper">
        <ArrowRight className="size-3" />
        {spec.use}
      </span>
    </div>
  );
}

function renderSpec(spec: VisualSpec): React.ReactNode {
  switch (spec.t) {
    case "list":
      return <ListVisual spec={spec} />;
    case "board":
      return <BoardVisual spec={spec} />;
    case "thread":
      return <ThreadVisual spec={spec} />;
    case "activity":
      return <ActivityVisual spec={spec} />;
    case "form":
      return <FormVisual spec={spec} />;
    case "ask":
      return <AskVisual spec={spec} />;
    case "approve":
      return <ApproveVisual spec={spec} />;
    case "check":
      return <CheckVisual spec={spec} />;
    case "stats":
      return <StatsVisual spec={spec} />;
    case "table":
      return <TableVisual spec={spec} />;
    case "limit":
      return <LimitVisual spec={spec} />;
  }
}

/** Visual map for use case cards, keyed by card id. */
/** Keys that the project-management visuals intentionally replace in the spec data. */
const PM_OVERRIDES_SPEC_DATA = [
  "pm-problem-1",
  "pm-problem-2",
  "pm-problem-3",
  "pm-know-1",
  "pm-know-2",
  "pm-know-3",
  "pm-step-1",
  "pm-step-2",
  "pm-step-3",
  "pm-step-4",
  "pm-out-1",
  "pm-out-2",
  "pm-out-3",
  "pm-out-4",
];

export const USE_CASE_VISUALS: Record<string, () => React.ReactNode> = mergeRegistries(
  "use-case",
  [
    Object.fromEntries(
      Object.entries(USE_CASE_VISUAL_DATA).map(([key, spec]) => [key, () => renderSpec(spec)])
    ),
    PM_VISUALS,
  ],
  { allowOverrides: PM_OVERRIDES_SPEC_DATA }
);
