import React from "react";
import {
  ArrowDown,
  ArrowUp,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  CalendarDays,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  CircleDashed,
  CircleDollarSign,
  CircleDot,
  Clock,
  Columns3,
  Copy,
  Database,
  Eye,
  FileSpreadsheet,
  FileText,
  Flag,
  FolderKanban,
  GitCommitHorizontal,
  GitPullRequest,
  Globe,
  Handshake,
  LifeBuoy,
  Link2,
  List,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Mic,
  Paperclip,
  Phone,
  Plus,
  Repeat,
  Sparkles,
  Terminal,
  Users,
  Video,
} from "lucide-react";

/**
 * Faux UI previews for FeatureShowcaseGrid. To add one, write a component and
 * register it in SHOWCASE_VISUALS, then use its key as a panel's visualKey.
 */

function ProjectStack() {
  // Back cards peek out above the front card, each one a separate project space.
  const cards = [
    { name: "Sales", inset: "inset-x-7", top: "top-0" },
    { name: "Marketing", inset: "inset-x-3.5", top: "top-5" },
  ];
  return (
    <div className="relative mx-auto h-[250px] w-full max-w-[270px]">
      {cards.map((c) => (
        <div
          key={c.name}
          className={`absolute ${c.inset} ${c.top} h-40 rounded-2xl border border-border bg-card shadow-[0_8px_24px_rgba(0,0,0,0.25)] overflow-hidden`}
        >
          <div className="h-[22px] bg-indigo/15 dark:bg-indigo/30 px-4 flex items-center">
            <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
              {c.name}
            </span>
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 top-11 rounded-2xl border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.35)] overflow-hidden">
        <div className="relative h-[68px] bg-gradient-to-b from-indigo/25 to-indigo/5 dark:from-indigo/45 dark:to-indigo/10 border-b border-border">
          <div className="absolute -bottom-5 left-4 grid size-11 place-items-center rounded-xl border border-border bg-background shadow-sm">
            <FolderKanban className="size-[18px] text-foreground" />
          </div>
          <span className="absolute right-4 top-3.5 rounded-full border border-border bg-background/70 px-2 py-0.5 text-[10px] text-muted-foreground">
            9 people
          </span>
        </div>
        <div className="px-4 pb-5 pt-8">
          <div className="font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">
            Development
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[13px] font-semibold text-foreground">
              <CheckCircle2 className="size-3.5 text-copper" />
              35 active
            </span>
            <span className="flex -space-x-1.5">
              {["RI", "AR", "NE"].map((n) => (
                <span
                  key={n}
                  className="grid size-5 place-items-center rounded-full border border-card bg-muted text-[8px] font-semibold text-foreground"
                >
                  {n}
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const OWNERS = {
  Saanvi: "/team/saanvi.png",
  Shivansh: "/team/shivansh.png",
  Harshit: "/team/harshit.jpg",
  Satyajit: "/team/satyajit.jpg",
} as const;

function StatusIcon({ state }: { state: "done" | "doing" | "todo" }) {
  if (state === "done")
    return <CheckCircle2 className="size-4 shrink-0 text-copper" />;
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" aria-hidden>
      <circle
        cx="8"
        cy="8"
        r="6.25"
        stroke={state === "doing" ? "#F59E0B" : "currentColor"}
        strokeWidth="1.5"
        strokeDasharray={state === "todo" ? "2.2 2.2" : undefined}
        className={state === "todo" ? "text-muted-foreground/60" : undefined}
      />
      {state === "doing" && <path d="M8 4a4 4 0 0 1 0 8z" fill="#F59E0B" />}
    </svg>
  );
}

function TaskOwners() {
  const rows: {
    title: string;
    due: string;
    owner: keyof typeof OWNERS;
    state: "done" | "doing" | "todo";
    soon?: boolean;
  }[] = [
    { title: "Build the project board", due: "Wed, 14 May", owner: "Saanvi", state: "doing", soon: true },
    { title: "Write the launch brief", due: "Fri, 16 May", owner: "Shivansh", state: "todo" },
    { title: "Review the pricing page", due: "Mon, 19 May", owner: "Harshit", state: "todo" },
    { title: "Share the weekly update", due: "Fri, 23 May", owner: "Satyajit", state: "todo" },
  ];
  return (
    <div className="mx-auto w-full max-w-[380px] rounded-2xl border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.3)] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <span className="font-display text-[14px] font-semibold text-foreground">
          Development
        </span>
        <span className="text-[11px] text-muted-foreground">4 open tasks</span>
      </div>
      {rows.map((r, i) => (
        <div
          key={r.title}
          className={`px-4 py-3 border-b border-border last:border-b-0 ${
            i === 0 ? "bg-muted/50" : ""
          }`}
        >
          <div className="flex items-center gap-2.5">
            <StatusIcon state={r.state} />
            <span className="truncate text-[13.5px] font-medium text-foreground">
              {r.title}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2 pl-[26px]">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] ${
                r.soon
                  ? "border-amber-500/40 text-amber-600 dark:text-amber-400"
                  : "border-border text-muted-foreground"
              }`}
            >
              <CalendarDays className="size-3" />
              {r.due}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background py-0.5 pl-0.5 pr-2.5 text-[11px] text-foreground">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={OWNERS[r.owner]}
                alt=""
                className="size-4 rounded-full object-cover"
              />
              {r.owner}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: "progress" | "review" | "done" | "todo";
}) {
  const tones = {
    progress: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
    review: "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400",
    done: "border-copper/30 bg-copper/10 text-copper",
    todo: "border-border bg-muted text-muted-foreground",
  };
  return (
    <span
      className={`shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${tones[tone]}`}
    >
      {label}
    </span>
  );
}

function ActivityTimeline() {
  const children = [
    { title: "Build the project board", change: "Todo \u2192 In Progress", pill: "In Progress", tone: "progress" as const },
    { title: "Review the pricing page", change: "In Progress \u2192 In Review", pill: "In Review", tone: "review" as const },
  ];
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-2xl border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.3)] overflow-hidden">
      {/* AI daily briefing */}
      <div className="m-3 rounded-xl border border-border bg-background/60 p-3.5">
        <div className="flex items-center gap-2">
          <span className="font-display text-[13px] font-semibold text-foreground">
            Daily Briefing
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10px] font-medium text-violet-600 dark:text-violet-400">
            <Sparkles className="size-2.5" />
            AI Summary
          </span>
          <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <CheckSquare className="size-3" />3
          </span>
        </div>
        <p className="mt-2 text-[12px] leading-[1.5] text-muted-foreground">
          The team completed the launch brief. Work is under way on the project
          board, and no tasks moved to the backlog.
        </p>
      </div>

      {/* Event with child updates */}
      <div className="px-4 pb-4 pt-1">
        <div className="flex items-start gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/team/satyajit.jpg"
            alt=""
            className="size-8 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <div className="text-[13px] text-foreground">
              <span className="font-semibold">Satyajit</span>
              <span className="text-muted-foreground"> &middot; Organized 2 tasks</span>
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              Development &middot; 7:21 pm
            </div>
          </div>
        </div>

        <div className="ml-4 mt-2 border-l border-border pl-4 space-y-2.5">
          {children.map((ch) => (
            <div key={ch.title} className="flex items-center gap-2.5">
              <span className="grid size-6 shrink-0 place-items-center rounded-md border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <CheckSquare className="size-3" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12.5px] font-medium text-foreground">
                  {ch.title}
                </div>
                <div className="truncate text-[11px] text-muted-foreground">
                  {ch.change}
                </div>
              </div>
              <StatusPill label={ch.pill} tone={ch.tone} />
            </div>
          ))}
        </div>

        {/* Next event peeks in below */}
        <div className="mt-5 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/team/saanvi.png"
            alt=""
            className="size-8 shrink-0 rounded-full object-cover"
          />
          <div className="text-[13px] text-foreground">
            <span className="font-semibold">Saanvi</span>
            <span className="text-muted-foreground"> &middot; Completed 1 task</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ViewWindow({
  className,
  label,
  icon,
  children,
}: {
  className: string;
  label: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`absolute h-[210px] w-[430px] overflow-hidden rounded-tl-xl border border-r-0 border-border bg-card shadow-[-12px_-8px_32px_rgba(0,0,0,0.35)] ${className}`}
    >
      {/* Soft coloured glow on the top-left corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_0%_0%,rgba(139,92,246,0.22),rgba(236,72,153,0.08)_45%,transparent_70%)]"
      />
      <div className="relative flex h-10 items-center gap-1.5 border-b border-border px-3.5">
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="ml-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2 py-0.5 text-[11px] font-medium text-foreground">
          {icon}
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

function ProjectViews() {
  const rows = [
    { title: "Write the launch brief", due: "Fri", done: true },
    { title: "Build the project board", due: "Wed" },
    { title: "Review the pricing page", due: "Mon" },
    { title: "Share the weekly update", due: "Fri" },
  ];
  return (
    <div className="relative h-[270px] w-full">
      <ViewWindow
        className="left-14 top-0"
        label="Calendar"
        icon={<CalendarDays className="size-3 text-muted-foreground" />}
      />
      <ViewWindow
        className="left-7 top-[46px]"
        label="Board"
        icon={<Columns3 className="size-3 text-muted-foreground" />}
      />
      <ViewWindow
        className="left-0 top-[92px]"
        label="List"
        icon={<List className="size-3 text-muted-foreground" />}
      >
        <div className="relative flex h-[170px]">
          <div className="w-[88px] shrink-0 space-y-2.5 border-r border-border p-3">
            {[56, 44, 52].map((w, i) => (
              <div
                key={i}
                className={`h-2 rounded-full ${i === 0 ? "bg-muted-foreground/40" : "bg-muted-foreground/20"}`}
                style={{ width: w }}
              />
            ))}
          </div>
          <div className="min-w-0 flex-1">
            {rows.map((r) => (
              <div
                key={r.title}
                className="flex items-center gap-2.5 border-b border-border px-3.5 py-2.5 last:border-b-0"
              >
                {r.done ? (
                  <CheckCircle2 className="size-3.5 shrink-0 text-copper" />
                ) : (
                  <span className="size-3.5 shrink-0 rounded-full border border-muted-foreground/50" />
                )}
                <span className="truncate text-[12.5px] text-foreground">{r.title}</span>
                <span className="ml-auto pr-3 text-[11px] text-muted-foreground">{r.due}</span>
              </div>
            ))}
          </div>
        </div>
      </ViewWindow>
    </div>
  );
}

function ProjectProgress() {
  // Tunables: edit these to change what the card shows.
  const done = 24;
  const total = 35;
  const percent = Math.round((done / total) * 100);
  const bars = [
    { label: "Build the project board", from: 0, to: 62, tone: "bg-copper/25 border-copper/50" },
    { label: "Review the pricing page", from: 28, to: 78, tone: "bg-sky-500/20 border-sky-500/50" },
    { label: "Share the weekly update", from: 52, to: 96, tone: "bg-violet-500/20 border-violet-500/50" },
  ];
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-display text-[16px] font-semibold text-foreground">
          Development
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-copper/30 bg-copper/10 px-2.5 py-0.5 text-[11px] font-medium text-copper">
          <span className="size-1.5 rounded-full bg-copper" />
          On track
        </span>
      </div>

      <div className="rounded-xl border border-border bg-background/60 p-4">
        <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10.5px] font-medium text-violet-600 dark:text-violet-400">
          <Sparkles className="size-3" />
          AI Summary
        </span>
        <p className="mt-2.5 text-[14px] leading-[1.55] text-foreground">
          Development is on track. {done} of {total} tasks are done, and nothing
          is blocked. The pricing page review is due Friday.
        </p>
      </div>

      <div className="flex items-end gap-5">
        <div>
          <div className="font-display text-[36px] font-semibold leading-none tracking-[-0.03em] text-foreground">
            {percent}%
          </div>
          <div className="mt-1.5 text-[12px] text-muted-foreground">
            {done} of {total} tasks done
          </div>
        </div>
        <div className="mb-1.5 h-2 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-copper" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="space-y-2.5 pt-1">
        {bars.map((b) => (
          <div key={b.label} className="relative h-8 rounded-md bg-muted/40">
            <div
              className={`absolute inset-y-0 flex items-center overflow-hidden rounded-md border px-2.5 ${b.tone}`}
              style={{ left: `${b.from}%`, width: `${b.to - b.from}%` }}
            >
              <span className="truncate text-[11.5px] font-medium text-foreground">
                {b.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const TEAM = {
  Shashi: "/team/shashi.png",
  Satyajit: "/team/satyajit.jpg",
  Harshit: "/team/harshit.jpg",
  Shivang: "/team/shivang.jpg",
} as const;
type Member = keyof typeof TEAM;

function Face({ name, className = "size-5" }: { name: Member; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={TEAM[name]} alt="" className={`${className} shrink-0 rounded-full object-cover`} />;
}

const STEP_CARD =
  "mx-auto w-full rounded-lg border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.3)] overflow-hidden";

/* Step 1: setting up a project */
function ProjectSetup() {
  const members: Member[] = ["Shashi", "Satyajit", "Harshit"];
  return (
    <div className={`${STEP_CARD} max-w-[460px]`}>
      <div className="border-b border-border px-5 py-4">
        <span className="font-display text-[17px] font-semibold text-foreground">
          New project
        </span>
      </div>

      <div className="space-y-5 px-5 py-5">
        <div>
          <div className="mb-2 text-[12px] font-medium text-muted-foreground">Name</div>
          <div className="flex items-center gap-3 rounded-md border border-border bg-background/60 px-3.5 py-3">
            <span className="grid size-9 place-items-center rounded-md border border-border bg-background">
              <FolderKanban className="size-4 text-foreground" />
            </span>
            <span className="text-[15px] font-medium text-foreground">
              Acme website
              <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground/70" />
            </span>
          </div>
        </div>

        <div>
          <div className="mb-2 text-[12px] font-medium text-muted-foreground">Members</div>
          <div className="flex flex-wrap gap-2">
            {members.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background/60 py-1 pl-1 pr-3 text-[13px] text-foreground"
              >
                <Face name={m} className="size-6" />
                {m}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 rounded-md border border-dashed border-border px-3 py-1 text-[13px] text-muted-foreground">
              <Plus className="size-3.5" />
              Add
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-md border border-border bg-background/60 px-3.5 py-3">
          <span className="grid size-9 place-items-center rounded-md border border-border bg-background">
            <Lock className="size-4 text-foreground" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-medium text-foreground">Private project</div>
            <div className="text-[12px] text-muted-foreground">
              Only the people you add can see it.
            </div>
          </div>
          <span className="flex h-5 w-9 items-center justify-end rounded-full bg-copper px-0.5">
            <span className="size-4 rounded-full bg-white" />
          </span>
        </div>
      </div>

      <div className="flex justify-end border-t border-border px-5 py-3.5">
        <span className="rounded-md bg-primary px-4 py-1.5 text-[13px] font-medium text-primary-foreground">
          Create project
        </span>
      </div>
    </div>
  );
}

/* Step 2: ask for a roadmap, AI builds it */
function RoadmapChat() {
  const rows: { milestone: string; window: string; owner: Member }[] = [
    { milestone: "Design and content", window: "Days 1-2", owner: "Shashi" },
    { milestone: "Website build", window: "Days 2-7", owner: "Satyajit" },
    { milestone: "AI chatbot build", window: "Days 3-7", owner: "Harshit" },
    { milestone: "QA and client demo", window: "Days 8-10", owner: "Shivang" },
  ];
  return (
    <div className="mx-auto w-full max-w-[520px] space-y-4">
      <div className="ml-auto max-w-[80%] rounded-2xl border border-border bg-muted/70 px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
        Plan a 2 week website for Acme. It needs home, about, products, case
        studies and contact pages, plus an AI chatbot for support.
      </div>

      <div className="rounded-lg border border-border bg-card p-4 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <Brain className="size-3.5" />
          Completed 5 workspace steps
        </div>
        <p className="mt-3 text-[14px] text-foreground">Here is the roadmap I will set up:</p>

        <div className="mt-3 overflow-hidden rounded-md border border-border">
          <div className="grid grid-cols-[1.5fr_0.8fr_1fr] bg-muted/50 px-3.5 py-2 text-[11px] font-medium text-muted-foreground">
            <span>Milestone</span>
            <span>Window</span>
            <span>Owner</span>
          </div>
          {rows.map((r) => (
            <div
              key={r.milestone}
              className="grid grid-cols-[1.5fr_0.8fr_1fr] items-center border-t border-border px-3.5 py-2.5 text-[13px] text-foreground"
            >
              <span className="truncate pr-2">{r.milestone}</span>
              <span className="text-muted-foreground">{r.window}</span>
              <span className="inline-flex items-center gap-1.5">
                <Face name={r.owner} className="size-4" />
                {r.owner}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-copper/40 bg-background/60 px-4 py-3 shadow-[0_0_28px_rgba(43,111,106,0.25)]">
        <span className="text-[13.5px] text-muted-foreground">
          Ask anything, or type @ to reference...
        </span>
        <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground">
          <ArrowUp className="size-3.5" />
        </span>
      </div>
    </div>
  );
}

/* Step 3: do the work with the task, context and activity at hand */
function TaskWork() {
  const faces: Member[] = ["Shashi", "Satyajit", "Harshit"];
  const log: { who: Member; text: string; time: string }[] = [
    { who: "Satyajit", text: "changed the status to In Progress", time: "now" },
    { who: "Shashi", text: "added the design system link", time: "5m" },
  ];
  return (
    <div className={`${STEP_CARD} max-w-[540px]`}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <span className="truncate text-[13px] text-muted-foreground">
          Tasks <span className="px-1">/</span>
          <span className="font-medium text-foreground">Website build</span>
        </span>
        <StatusPill label="In Progress" tone="progress" />
      </div>

      <div className="grid grid-cols-[1fr_170px]">
        <div className="px-4 py-4">
          <div className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            Description
          </div>
          <div className="mt-2 font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">
            Objective
          </div>
          <p className="mt-1.5 text-[13px] leading-[1.5] text-muted-foreground">
            Ship all 5 pages at production quality on a staging URL.
          </p>
          <ul className="mt-3 space-y-1.5 text-[13px] text-foreground">
            {["Each page matches the wireframe", "Works on mobile and desktop"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="size-3.5 shrink-0 text-copper" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3.5 border-l border-border px-4 py-4 text-[12px]">
          <div className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            Properties
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Assignees</span>
            <span className="flex -space-x-1.5">
              {faces.map((f) => (
                <Face key={f} name={f} className="size-5 border border-card" />
              ))}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Deadline</span>
            <span className="font-medium text-foreground">Wed, 17 Dec</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Priority</span>
            <span className="rounded-md border border-amber-500/40 px-2 py-0.5 text-[11px] text-amber-600 dark:text-amber-400">
              High
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-border px-4 py-3.5">
        {log.map((l) => (
          <div key={l.text} className="flex items-center gap-2.5 text-[12.5px]">
            <Face name={l.who} className="size-5" />
            <span className="truncate text-muted-foreground">
              <span className="text-foreground">{l.who}</span> {l.text}
            </span>
            <span className="ml-auto text-[11px] text-muted-foreground">{l.time}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-border bg-background/40 px-4 py-3 text-[13px] text-muted-foreground">
        <Sparkles className="size-3.5 text-violet-500" />
        Ask AI about this task...
      </div>
    </div>
  );
}

/* Step 4: the timeline of everything happening in the project */
function ProjectFeed() {
  const events: {
    who: Member | "AI";
    action: string;
    time: string;
    task: string;
    change: string;
    pill: string;
    tone: "progress" | "review" | "done" | "todo";
  }[] = [
    { who: "Satyajit", action: "Moved 1 task", time: "2:10 pm", task: "Build the website pages", change: "Todo \u2192 In Progress", pill: "In Progress", tone: "progress" },
    { who: "AI", action: "Created 2 tasks from the meeting", time: "1:40 pm", task: "Fix contact form emails", change: "Created task", pill: "Todo", tone: "todo" },
    { who: "Harshit", action: "Completed 1 task", time: "11:05 am", task: "Train the support chatbot", change: "In Review \u2192 Done", pill: "Done", tone: "done" },
  ];
  return (
    <div className={`${STEP_CARD} max-w-[480px] p-5`}>
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="rounded-md border border-border bg-background/60 px-3 py-0.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Today
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="space-y-5">
        {events.map((e) => (
          <div key={e.task}>
            <div className="flex items-center gap-3">
              {e.who === "AI" ? (
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  <Sparkles className="size-4" />
                </span>
              ) : (
                <Face name={e.who} className="size-8" />
              )}
              <div className="min-w-0 flex-1 text-[13px]">
                <span className="font-semibold text-foreground">
                  {e.who === "AI" ? "AI agent" : e.who}
                </span>
                <span className="text-muted-foreground"> &middot; {e.action}</span>
              </div>
              <span className="text-[11px] text-muted-foreground">{e.time}</span>
            </div>

            <div className="ml-4 mt-2 flex items-center gap-2.5 border-l border-border pl-5">
              <span className="grid size-6 shrink-0 place-items-center rounded-md border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <CheckSquare className="size-3" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12.5px] font-medium text-foreground">{e.task}</div>
                <div className="truncate text-[11px] text-muted-foreground">{e.change}</div>
              </div>
              <StatusPill label={e.pill} tone={e.tone} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Showcase cards for the project-management use case ---------- */

const SC_CARD =
  "w-full rounded-lg border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.3)] overflow-hidden";

function Chip({
  icon,
  children,
  tone = "default",
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  tone?: "default" | "amber" | "muted";
}) {
  const tones = {
    default: "text-foreground",
    amber: "text-amber-600 dark:text-amber-400",
    muted: "text-muted-foreground",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 text-[12px] font-medium ${tones[tone]}`}
    >
      {icon}
      {children}
    </span>
  );
}

/* 1. Task: simple by default, detailed when needed */
function TaskCreate() {
  return (
    <div className={`${SC_CARD} max-w-[460px]`}>
      <div className="flex items-center gap-1.5 border-b border-border px-5 py-3 text-[12px] text-muted-foreground">
        <span className="font-medium text-foreground">KeilHQ</span>
        <span>/</span>
        <span className="font-medium text-foreground">Development</span>
        <span>/</span>
        <span>New task</span>
      </div>
      <div className="px-5 pt-4">
        <div className="font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">
          Write the launch brief
        </div>
        <p className="mt-2 min-h-[44px] text-[13.5px] leading-[1.5] text-muted-foreground">
          Add the goal, the pages we need and the date the client wants to see
          the first draft.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 px-5 pb-4 pt-3">
        <Chip icon={<CircleDashed className="size-3.5 text-red-400" />}>Backlog</Chip>
        <Chip tone="amber" icon={<Flag className="size-3.5" />}>Medium</Chip>
        <Chip icon={<CalendarDays className="size-3.5" />}>Fri, 16 May</Chip>
        <Chip tone="muted" icon={<Users className="size-3.5" />}>Assignee</Chip>
        <Chip tone="muted" icon={<Paperclip className="size-3.5" />}>Attachment</Chip>
        <Chip icon={<Repeat className="size-3.5" />}>Does not repeat</Chip>
      </div>
      <div className="flex justify-end border-t border-border px-5 py-3">
        <span className="rounded-md bg-primary px-3.5 py-1.5 text-[13px] font-medium text-primary-foreground">
          Create task
        </span>
      </div>
    </div>
  );
}

/* 2. Event: team, Google Meet and outside guests */
function EventCreate() {
  const team: Member[] = ["Shashi", "Satyajit", "Harshit"];
  return (
    <div className={`${SC_CARD} max-w-[460px]`}>
      <div className="border-b border-border px-5 py-4">
        <div className="font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">
          Acme design review
        </div>
        <div className="mt-1 text-[12.5px] text-muted-foreground">
          Wed, 14 May &middot; 4:00 pm
        </div>
      </div>

      <div className="space-y-3 px-5 py-4">
        <div className="flex items-center gap-2.5 rounded-md border border-border px-3 py-2.5 text-[13px] text-muted-foreground">
          <MapPin className="size-4" />
          Add location...
        </div>

        <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
          <div>
            <div className="text-[13.5px] font-medium text-foreground">Schedule Google Meet</div>
            <div className="text-[11.5px] text-muted-foreground">
              A video link is added to the event for you.
            </div>
          </div>
          <span className="flex h-5 w-9 items-center justify-end rounded-full bg-copper px-0.5">
            <span className="size-4 rounded-full bg-white" />
          </span>
        </div>

        <div>
          <div className="mb-2 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            Attendees
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {team.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 py-1 pl-1 pr-2.5 text-[12px] text-foreground"
              >
                <Face name={m} className="size-5" />
                {m}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-border px-2.5 py-1 text-[12px] text-muted-foreground">
              <Plus className="size-3.5" />
              riya@acme.com
              <span className="rounded bg-muted px-1.5 text-[10px] text-foreground">Guest</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Booking page: others book your free slots */
function BookingPage() {
  const days = [
    [null, null, 1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10, 11, 12],
    [13, 14, 15, 16, 17, 18, 19],
    [20, 21, 22, 23, 24, 25, 26],
  ];
  const open = new Set([14, 15, 16, 17, 21, 22, 23, 24]);
  const slots = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM"];
  return (
    <div className={`${SC_CARD} w-[600px] max-w-none`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
        <Face name="Satyajit" className="size-9" />
        <div className="min-w-0 flex-1">
          <div className="text-[14px] font-semibold text-foreground">Book a call with Satyajit</div>
          <div className="mt-0.5 flex items-center gap-3 text-[11.5px] text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Clock className="size-3" />30 min</span>
            <span className="inline-flex items-center gap-1"><Video className="size-3" />Google Meet</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_104px]">
        <div className="px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-[15px] font-semibold text-foreground">December 2026</span>
            <span className="flex gap-2 text-muted-foreground">
              <ChevronLeft className="size-4" />
              <ChevronRight className="size-4" />
            </span>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-[10.5px] font-medium text-muted-foreground">
            {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 gap-2">
            {days.flat().map((d, i) => (
              <span
                key={i}
                className={`grid h-8 place-items-center rounded-md text-[12.5px] ${
                  d === 23
                    ? "bg-foreground font-semibold text-background"
                    : d && open.has(d)
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground/60"
                }`}
              >
                {d ?? ""}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-2 border-l border-border px-3 py-4">
          <div className="mb-1 text-[12.5px] font-semibold text-foreground">Wed 23rd</div>
          {slots.map((s) => (
            <div
              key={s}
              className="rounded-md border border-border py-1.5 text-center text-[12px] font-medium text-foreground"
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 4. Activity that logs itself from the IDE through the KeilHQ MCP */
function McpActivity() {
  const entries: {
    who: Member;
    time: string;
    lines: string[];
    task?: { title: string; pill: string; tone: "progress" | "todo" | "done" };
  }[] = [
    {
      who: "Shivang",
      time: "2m ago",
      lines: ["Added token auth to the MCP", "Left: OAuth login"],
      task: { title: "Add OAuth login", pill: "In Progress", tone: "progress" },
    },
    {
      who: "Harshit",
      time: "1h ago",
      lines: ["Fixed the contact form emails"],
      task: { title: "Contact form emails", pill: "Done", tone: "done" },
    },
    { who: "Satyajit", time: "3h ago", lines: ["Started the chatbot page"] },
  ];
  return (
    <div className={`${SC_CARD} max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="font-display text-[14px] font-semibold text-foreground">Activity</span>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-copper" />
          KeilHQ MCP connected
        </span>
      </div>
      <div className="divide-y divide-border">
        {entries.map((e) => (
          <div key={e.who} className="flex gap-3 px-5 py-3.5">
            <Face name={e.who} className="size-8" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[13px]">
                <span className="font-semibold text-foreground">{e.who}</span>
                <span className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
                  via agent
                </span>
                <span className="text-[11.5px] text-muted-foreground">{e.time}</span>
              </div>
              {e.lines.map((l) => (
                <div key={l} className="mt-1 text-[13.5px] leading-[1.45] text-foreground">
                  {l}
                </div>
              ))}
              {e.task && (
                <div className="mt-2.5 flex items-center gap-2.5 border-l border-border pl-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <CheckSquare className="size-3" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-foreground">
                    {e.task.title}
                  </span>
                  <StatusPill label={e.task.pill} tone={e.task.tone} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 5. Calendar synced with Google Calendar */
function CalendarSync() {
  const weeks: { d: number; today?: boolean; ev?: { t: string; time: string }[] }[][] = [
    [
      { d: 10, ev: [{ t: "Update brief", time: "12:00 am" }] },
      { d: 11, today: true, ev: [{ t: "Design system", time: "9:00 am" }, { t: "Site map", time: "9:00 am" }] },
      { d: 12 },
      { d: 13, ev: [{ t: "Build home page", time: "9:00 am" }] },
    ],
    [
      { d: 17, ev: [{ t: "Case studies", time: "9:00 am" }] },
      { d: 18, ev: [{ t: "Chatbot test", time: "9:00 am" }] },
      { d: 19 },
      { d: 20, ev: [{ t: "QA and demo", time: "9:00 am" }] },
    ],
  ];
  return (
    <div className={`${SC_CARD} w-[540px] max-w-none`}>
      <div className="grid grid-cols-4 border-b border-border text-center text-[10.5px] font-medium text-muted-foreground">
        {["THU", "FRI", "SAT", "SUN"].map((d) => (
          <span key={d} className="py-2">{d}</span>
        ))}
      </div>
      {weeks.map((w, wi) => (
        <div key={wi} className="grid grid-cols-4 border-b border-border last:border-b-0">
          {w.map((c) => (
            <div key={c.d} className="min-h-[96px] border-r border-border p-2 last:border-r-0">
              <span
                className={`mb-1.5 grid size-6 place-items-center rounded-full text-[12px] font-semibold ${
                  c.today ? "bg-indigo text-white" : "text-foreground"
                }`}
              >
                {c.d}
              </span>
              <div className="space-y-1">
                {c.ev?.map((e) => (
                  <div
                    key={e.t}
                    className="flex items-center gap-1.5 rounded-md border border-border bg-muted/50 px-1.5 py-1 text-[10.5px]"
                  >
                    <span className="size-2.5 shrink-0 rounded-full border border-indigo" />
                    <span className="truncate font-medium text-amber-600 dark:text-amber-400">{e.t}</span>
                    <span className="ml-auto shrink-0 text-muted-foreground">{e.time}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* 6. GitHub connected: pull requests, issues and commits in the feed */
function GithubMark({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function GithubFeed() {
  const rows: {
    kind: "pr" | "issue" | "commit";
    title: string;
    meta: string;
    state: string;
    tone: "done" | "review" | "progress" | "todo";
  }[] = [
    { kind: "pr", title: "Add the contact form", meta: "#42 by Harshit", state: "Merged", tone: "review" },
    { kind: "issue", title: "Chatbot fails on long messages", meta: "#38 opened by Shashi", state: "Open", tone: "done" },
    { kind: "pr", title: "Fix the mobile header spacing", meta: "#41 by Satyajit", state: "In review", tone: "progress" },
    { kind: "commit", title: "Update the pricing page copy", meta: "a41f9c2 by Shivang", state: "Commit", tone: "todo" },
  ];
  const Icon = { pr: GitPullRequest, issue: CircleDot, commit: GitCommitHorizontal };
  return (
    <div className={`${SC_CARD} max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
          <GithubMark className="size-4" />
          acme/website
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-copper" />
          Connected
        </span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => {
          const K = Icon[r.kind];
          return (
            <div key={r.title} className="flex items-center gap-3 px-5 py-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-muted/60 text-muted-foreground">
                <K className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-medium text-foreground">{r.title}</div>
                <div className="truncate text-[11.5px] text-muted-foreground">{r.meta}</div>
              </div>
              <StatusPill label={r.state} tone={r.tone} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- "What you get" cards for the project-management use case ---------- */

/* Outcome 2: one feed for people, AI agents, the IDE and GitHub */
function FeedSources() {
  const rows: {
    icon: React.ReactNode;
    text: React.ReactNode;
    source: string;
    time: string;
  }[] = [
    {
      icon: <Face name="Satyajit" className="size-8" />,
      text: <><b className="font-semibold">Satyajit</b> moved a task to In Progress</>,
      source: "KeilHQ",
      time: "2m",
    },
    {
      icon: (
        <span className="grid size-8 place-items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400">
          <Sparkles className="size-4" />
        </span>
      ),
      text: <><b className="font-semibold">AI agent</b> wrote the weekly summary</>,
      source: "AI agent",
      time: "14m",
    },
    {
      icon: (
        <span className="grid size-8 place-items-center rounded-md border border-border bg-muted/60 text-foreground">
          <Terminal className="size-4" />
        </span>
      ),
      text: <><b className="font-semibold">Shivang</b> logged work from the IDE</>,
      source: "KeilHQ MCP",
      time: "1h",
    },
    {
      icon: (
        <span className="grid size-8 place-items-center rounded-md border border-border bg-muted/60 text-foreground">
          <GithubMark className="size-4" />
        </span>
      ),
      text: <><b className="font-semibold">Harshit</b> merged pull request #42</>,
      source: "GitHub",
      time: "2h",
    },
  ];
  return (
    <div className={`${SC_CARD} max-w-[420px]`}>
      <div className="border-b border-border px-5 py-3">
        <span className="font-display text-[14px] font-semibold text-foreground">Project feed</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.source} className="flex items-center gap-3 px-5 py-3.5">
            {r.icon}
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] text-foreground">{r.text}</div>
              <div className="text-[11.5px] text-muted-foreground">{r.source}</div>
            </div>
            <span className="text-[11.5px] text-muted-foreground">{r.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Outcome 3: only the people you add can see the project */
function PrivateProject() {
  const people: Member[] = ["Shashi", "Satyajit", "Harshit"];
  const holds = ["Tasks", "Documents", "CRM", "Finance", "Chat"];
  return (
    <div className={`${SC_CARD} max-w-[420px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <span className="inline-flex items-center gap-2.5 font-display text-[15px] font-semibold text-foreground">
          <span className="grid size-8 place-items-center rounded-md border border-border bg-muted/60">
            <FolderKanban className="size-4" />
          </span>
          Acme website
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] font-medium text-foreground">
          <Lock className="size-3" />
          Private
        </span>
      </div>
      <div className="px-5 py-4">
        <div className="mb-2 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Who can see this project
        </div>
        <div className="space-y-2">
          {people.map((m) => (
            <div key={m} className="flex items-center gap-2.5 text-[13.5px] text-foreground">
              <Face name={m} className="size-6" />
              {m}
              <span className="ml-auto text-[11.5px] text-muted-foreground">Member</span>
            </div>
          ))}
          <div className="flex items-center gap-2.5 text-[13.5px] text-muted-foreground">
            <span className="grid size-6 place-items-center rounded-full border border-dashed border-border">
              <Lock className="size-3" />
            </span>
            Everyone else
            <span className="ml-auto text-[11.5px]">No access</span>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3.5">
          {holds.map((h) => (
            <span
              key={h}
              className="rounded-md border border-border bg-muted/50 px-2 py-0.5 text-[11.5px] text-muted-foreground"
            >
              {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Outcome 4 (wide): a short brief becomes a plan of tasks with owners */
function BriefToPlan() {
  const tasks: { title: string; owner: Member; due: string }[] = [
    { title: "Design the home and about pages", owner: "Shashi", due: "Day 2" },
    { title: "Build the products page", owner: "Satyajit", due: "Day 5" },
    { title: "Train the support chatbot", owner: "Harshit", due: "Day 7" },
    { title: "Client demo and sign-off", owner: "Shivang", due: "Day 10" },
  ];
  return (
    <div className="w-full space-y-3">
      <div className="rounded-lg border border-border bg-card p-4 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
        <div className="text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Your brief
        </div>
        <p className="mt-1.5 text-[14px] leading-[1.5] text-foreground">
          A 2 week website for Acme with 5 pages and an AI chatbot for support.
        </p>
      </div>

      <div className="flex items-center gap-2 pl-1 text-[12px] text-muted-foreground">
        <ArrowDown className="size-3.5" />
        <Sparkles className="size-3.5 text-violet-500" />
        AI created 4 tasks and assigned them
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
        {tasks.map((t) => (
          <div
            key={t.title}
            className="flex items-center gap-3 border-b border-border px-4 py-3 last:border-b-0"
          >
            <span className="size-3.5 shrink-0 rounded-full border border-muted-foreground/50" />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">
              {t.title}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 py-0.5 pl-0.5 pr-2 text-[11.5px] text-foreground">
              <Face name={t.owner} className="size-4" />
              {t.owner}
            </span>
            <span className="w-11 text-right text-[11.5px] text-muted-foreground">{t.due}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Hero cards for the client-management use case ---------- */

/* 1. Separate databases inside one project */
function CrmDatabases() {
  const dbs: {
    name: string;
    meta: string;
    icon: React.ReactNode;
    band: string;
    iconTone: string;
  }[] = [
    { name: "Leads", meta: "128 records", icon: <Users className="size-4" />, band: "bg-emerald-500/10", iconTone: "text-emerald-500" },
    { name: "Support tickets", meta: "46 records", icon: <LifeBuoy className="size-4" />, band: "bg-indigo/15 dark:bg-indigo/30", iconTone: "text-indigo-400" },
    { name: "Clients", meta: "24 records", icon: <Briefcase className="size-4" />, band: "bg-indigo/15 dark:bg-indigo/30", iconTone: "text-indigo-400" },
    { name: "Partners", meta: "12 records", icon: <Handshake className="size-4" />, band: "bg-emerald-500/10", iconTone: "text-emerald-500" },
  ];
  return (
    <div className={`${SC_CARD} max-w-[400px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="inline-flex items-center gap-2 font-display text-[14px] font-semibold text-foreground">
          <Database className="size-4 text-muted-foreground" />
          Databases
        </span>
        <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] text-muted-foreground">
          Acme website
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 p-4">
        {dbs.map((d) => (
          <div key={d.name} className="overflow-hidden rounded-md border border-border bg-background/60">
            <div className={`h-9 ${d.band}`} />
            <div className="-mt-4 px-3 pb-3">
              <span className={`grid size-8 place-items-center rounded-md border border-border bg-card ${d.iconTone}`}>
                {d.icon}
              </span>
              <div className="mt-2 truncate text-[13.5px] font-semibold text-foreground">{d.name}</div>
              <div className="text-[11.5px] text-muted-foreground">{d.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 2. Activity log on a record: everything that happens, by different people */
function RecordActivityLog() {
  const items: {
    who: Member;
    action: string;
    detail?: React.ReactNode;
  }[] = [
    {
      who: "Shashi",
      action: "logged a call",
      detail: "Discussed requirements. Interested in a product demo next week.",
    },
    {
      who: "Satyajit",
      action: "added a document",
      detail: (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[12px] text-foreground">
          <FileText className="size-3.5 text-muted-foreground" />
          Proposal.pdf
        </span>
      ),
    },
    {
      who: "Shivang",
      action: "logged an email",
      detail: "Sent the product introduction and pricing overview to Rahul.",
    },
    { who: "Harshit", action: "updated Status to Lead" },
    { who: "Shashi", action: "created the record" },
  ];
  return (
    <div className={`${SC_CARD} max-w-[420px] px-5 py-5`}>
      <div className="relative space-y-4">
        <span aria-hidden className="absolute bottom-3 left-4 top-3 w-px bg-border" />
        {items.map((it, i) => (
          <div key={i} className="relative flex gap-3">
            <Face name={it.who} className="relative size-8 ring-4 ring-card" />
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="text-[13.5px]">
                <span className="font-semibold text-foreground">{it.who}</span>{" "}
                <span className="text-muted-foreground">{it.action}</span>
              </div>
              {it.detail && (
                <div className="mt-1 text-[13px] leading-[1.45] text-foreground">{it.detail}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 3. AI prepares you before a call from logs, emails and transcripts */
function CallPrep() {
  const sources = [
    { icon: <Phone className="size-3.5" />, label: "3 call logs" },
    { icon: <Mail className="size-3.5" />, label: "5 emails" },
    { icon: <Mic className="size-3.5" />, label: "1 transcript" },
  ];
  const points = [
    "Asked for a product demo next week.",
    "Is waiting for the pricing overview.",
    "Prefers short calls in the morning.",
  ];
  return (
    <div className={`${SC_CARD} max-w-[420px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <div>
          <div className="text-[14px] font-semibold text-foreground">Call with Rahul</div>
          <div className="text-[11.5px] text-muted-foreground">Today, 4:00 pm</div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10.5px] font-medium text-violet-600 dark:text-violet-400">
          <Sparkles className="size-3" />
          AI prep
        </span>
      </div>
      <div className="px-5 py-4">
        <div className="mb-2 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Read from the record
        </div>
        <div className="flex flex-wrap gap-2">
          {sources.map((s) => (
            <span
              key={s.label}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 text-[12px] text-foreground"
            >
              {s.icon}
              {s.label}
            </span>
          ))}
        </div>
        <div className="mb-2 mt-4 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Before you call
        </div>
        <ul className="space-y-2">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-[13.5px] leading-[1.45] text-foreground">
              <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-copper" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- "How it works" tabs for the client-management use case ---------- */

/* Step 1: set up a database from a preset and connect it to a project */
function DatabaseSetup() {
  const presets: { name: string; note: string; icon: React.ReactNode; selected?: boolean }[] = [
    { name: "Custom", note: "Empty, add your own fields", icon: <Database className="size-4" /> },
    { name: "People", note: "Contacts and leads", icon: <Users className="size-4" />, selected: true },
    { name: "Companies", note: "Accounts and clients", icon: <Building2 className="size-4" /> },
    { name: "Deals", note: "Opportunities and pipelines", icon: <CircleDollarSign className="size-4" /> },
  ];
  return (
    <div className={`${SC_CARD} max-w-[480px]`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <span className="grid size-9 place-items-center rounded-md border border-border bg-muted/60">
          <Database className="size-4 text-foreground" />
        </span>
        <div>
          <div className="font-display text-[16px] font-semibold text-foreground">Create database</div>
          <div className="text-[12px] text-muted-foreground">Connect it to a project</div>
        </div>
      </div>

      <div className="space-y-4 px-5 py-4">
        <div>
          <div className="mb-1.5 text-[12px] font-medium text-foreground">Name</div>
          <div className="rounded-md border border-border bg-background/60 px-3 py-2.5 text-[14px] font-medium text-foreground">
            Leads
            <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground/70" />
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-[12px] font-medium text-foreground">Type</div>
          <div className="grid grid-cols-2 gap-2.5">
            {presets.map((p) => (
              <div
                key={p.name}
                className={`flex items-start gap-2.5 rounded-md border px-3 py-2.5 ${
                  p.selected ? "border-foreground/70 bg-muted/60" : "border-border bg-background/40"
                }`}
              >
                <span
                  className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-md ${
                    p.selected ? "bg-foreground text-background" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {p.icon}
                </span>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-foreground">{p.name}</div>
                  <div className="truncate text-[11.5px] text-muted-foreground">{p.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-[12px] font-medium text-foreground">Connect with project</div>
          <div className="flex items-center gap-2.5 rounded-md border border-border bg-background/60 px-3 py-2.5 text-[13.5px] text-foreground">
            <FolderKanban className="size-4 text-muted-foreground" />
            Acme website
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-border px-5 py-3.5">
        <span className="rounded-md bg-primary px-3.5 py-1.5 text-[13px] font-medium text-primary-foreground">
          Create database
        </span>
      </div>
    </div>
  );
}

/* Step 2: leads flow into the database from a CSV file or connected apps */
function LeadSources() {
  const left = [
    { label: "CSV file", icon: <FileSpreadsheet className="size-4" />, on: true },
    { label: "Gmail", icon: <Mail className="size-4" />, on: true },
    { label: "Web form", icon: <Globe className="size-4" />, on: false },
  ];
  const right = [
    { label: "Meta Lead Ads", icon: <Megaphone className="size-4" />, on: true },
    { label: "WhatsApp", icon: <MessageCircle className="size-4" />, on: false },
    { label: "Tally Forms", icon: <FileText className="size-4" />, on: false },
  ];
  const ys = [20, 118, 216];
  const node = (n: { label: string; icon: React.ReactNode; on: boolean }, x: number, y: number) => (
    <div
      key={n.label}
      className="absolute flex h-11 w-[150px] items-center gap-2.5 rounded-md border border-border bg-card px-3 shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
      style={{ left: x, top: y }}
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-foreground">
        {n.icon}
      </span>
      <span className="truncate text-[12.5px] font-medium text-foreground">{n.label}</span>
      <span
        className={`ml-auto size-1.5 shrink-0 rounded-full ${n.on ? "bg-copper" : "bg-muted-foreground/40"}`}
      />
    </div>
  );
  return (
    <div className="relative mx-auto h-[280px] w-[520px] max-w-full">
      <svg
        viewBox="0 0 520 280"
        className="absolute inset-0 size-full text-border"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden
      >
        <path d="M150 42 C190 42 180 110 212 110" />
        <path d="M150 140 H212" />
        <path d="M150 238 C190 238 180 170 212 170" />
        <path d="M370 42 C330 42 340 110 308 110" />
        <path d="M370 140 H308" />
        <path d="M370 238 C330 238 340 170 308 170" />
      </svg>

      {left.map((n, i) => node(n, 0, ys[i]))}
      {right.map((n, i) => node(n, 370, ys[i]))}

      <div className="absolute left-[212px] top-[92px] grid h-24 w-24 place-items-center rounded-lg border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
        <div className="text-center">
          <Database className="mx-auto size-6 text-foreground" />
          <div className="mt-1.5 text-[12.5px] font-semibold text-foreground">Leads</div>
        </div>
      </div>
    </div>
  );
}

/* Step 3: tasks, documents and meetings held together on one record */
function RecordCards() {
  return (
    <div className="mx-auto w-full max-w-[500px] space-y-3">
      <div className={`${SC_CARD} max-w-[380px] px-4 py-3.5`}>
        <div className="flex items-center gap-3">
          <span className="size-4 shrink-0 rounded-full border border-muted-foreground/50" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-medium text-foreground">Send the pricing overview</div>
            <div className="text-[11.5px] text-muted-foreground">Task &middot; Due Fri</div>
          </div>
          <Face name="Shivang" className="size-6" />
        </div>
      </div>

      <div className={`${SC_CARD} ml-8 max-w-[380px] px-4 py-3.5`}>
        <div className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-muted/60 text-muted-foreground">
            <FileText className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-medium text-foreground">Proposal.pdf</div>
            <div className="text-[11.5px] text-muted-foreground">Document &middot; Added by Satyajit</div>
          </div>
        </div>
      </div>

      <div className={`${SC_CARD} ml-16 max-w-[380px] px-4 py-3.5`}>
        <div className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-md border border-border bg-muted/60 text-muted-foreground">
            <Video className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-medium text-foreground">Discovery call with Rahul</div>
            <div className="text-[11.5px] text-muted-foreground">Meeting &middot; Transcript saved</div>
          </div>
          <Face name="Shashi" className="size-6" />
        </div>
      </div>
    </div>
  );
}

/* Step 4: ask the AI about your leads */
function LeadQuestions() {
  const leads: { name: string; company: string; why: string; tone: string }[] = [
    { name: "Rahul Mehta", company: "Northwind", why: "Asked for a demo", tone: "border-copper/30 bg-copper/10 text-copper" },
    { name: "Ananya Rao", company: "Finlytics", why: "Opened the proposal twice", tone: "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400" },
    { name: "Vikram Shah", company: "Acme Foods", why: "Replied this week", tone: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400" },
  ];
  return (
    <div className="mx-auto w-full max-w-[500px] space-y-4">
      <div className="ml-auto max-w-[78%] rounded-2xl border border-border bg-muted/70 px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
        Which leads should I call first?
      </div>

      <div className="rounded-lg border border-border bg-card p-4 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <Sparkles className="size-3.5 text-violet-500" />
          Looked at 128 leads
        </div>
        <p className="mt-2.5 text-[14px] text-foreground">Start with these three:</p>
        <div className="mt-3 overflow-hidden rounded-md border border-border">
          {leads.map((l, i) => (
            <div
              key={l.name}
              className="flex items-center gap-3 border-b border-border px-3.5 py-2.5 last:border-b-0"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-md bg-muted text-[11px] font-semibold text-foreground">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-medium text-foreground">{l.name}</div>
                <div className="text-[11.5px] text-muted-foreground">{l.company}</div>
              </div>
              <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-medium ${l.tone}`}>
                {l.why}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["Prepare me for my call with Rahul", "Fill in missing details"].map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2.5 py-1.5 text-[12px] text-foreground"
          >
            <Sparkles className="size-3 text-violet-500" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- "What you get" cards for the client-management use case ---------- */

/* Outcome 1 (wide): a view-only client update, with who opened it */
function ClientUpdatePage() {
  const done = [
    "Launched the new home page",
    "Fixed the contact form emails",
    "Started testing the support chatbot",
  ];
  const opens = [30, 55, 20, 80, 45, 95, 60];
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-display text-[17px] font-semibold text-foreground">
            Weekly update &middot; Northwind
          </div>
          <div className="text-[12px] text-muted-foreground">Week of 12 May</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] text-foreground">
          <Eye className="size-3" />
          View only
        </span>
      </div>

      <div className="rounded-md border border-border bg-background/60 p-4">
        <div className="mb-2 flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          <Sparkles className="size-3 text-violet-500" />
          Drafted from finished tasks
        </div>
        <ul className="space-y-2">
          {done.map((d) => (
            <li key={d} className="flex items-center gap-2.5 text-[13.5px] text-foreground">
              <CheckCircle2 className="size-3.5 shrink-0 text-copper" />
              {d}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-end justify-between rounded-md border border-border bg-background/60 px-4 py-3">
        <div>
          <div className="font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-foreground">
            2 opened
          </div>
          <div className="mt-1.5 text-[12px] text-muted-foreground">5 views &middot; last seen today</div>
        </div>
        <div className="flex h-10 items-end gap-1.5">
          {opens.map((h, i) => (
            <span key={i} className="w-2.5 rounded-sm bg-copper/70" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Outcome 2: renewals and account health in one view */
function RenewalsView() {
  const rows: { name: string; date: string; stage: string; health: string }[] = [
    { name: "Northwind", date: "14 Aug", stage: "90 days", health: "bg-copper" },
    { name: "Finlytics", date: "02 Sep", stage: "120 days", health: "bg-copper" },
    { name: "Acme Foods", date: "28 Jul", stage: "60 days", health: "bg-amber-500" },
    { name: "Bluepeak", date: "19 Jul", stage: "60 days", health: "bg-red-500" },
  ];
  return (
    <div className={`${SC_CARD} max-w-[400px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="font-display text-[14px] font-semibold text-foreground">Renewals</span>
        <span className="text-[11.5px] text-muted-foreground">By renewal date</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-3 px-4 py-3">
            <span className={`size-2 shrink-0 rounded-full ${r.health}`} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-medium text-foreground">{r.name}</div>
              <div className="text-[11.5px] text-muted-foreground">Renews {r.date}</div>
            </div>
            <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] text-foreground">
              {r.stage}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Outcome 3: share a page by link, view only, with an expiry date */
function ShareLink() {
  return (
    <div className={`${SC_CARD} max-w-[400px]`}>
      <div className="border-b border-border px-4 py-3">
        <span className="font-display text-[14px] font-semibold text-foreground">Share update</span>
      </div>
      <div className="space-y-3 px-4 py-4">
        <div className="flex items-center gap-2.5 rounded-md border border-border bg-background/60 px-3 py-2.5">
          <Link2 className="size-4 shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">keilhq.in/share/northwind-update</span>
          <Copy className="size-4 shrink-0 text-muted-foreground" />
        </div>
        <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5 text-[13px]">
          <span className="inline-flex items-center gap-2 text-foreground">
            <Eye className="size-4 text-muted-foreground" />
            Access
          </span>
          <span className="font-medium text-foreground">View only</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5 text-[13px]">
          <span className="inline-flex items-center gap-2 text-foreground">
            <Calendar className="size-4 text-muted-foreground" />
            Link expires
          </span>
          <span className="font-medium text-foreground">30 Jun 2026</span>
        </div>
      </div>
      <div className="border-t border-border px-4 py-3 text-[12.5px] font-medium text-red-500">
        Revoke link
      </div>
    </div>
  );
}

/* Outcome 4 (wide): one record that shows the whole client */
function ClientRecord() {
  const items: { icon: React.ReactNode; title: string; who: Member; time: string }[] = [
    { icon: <Phone className="size-3.5" />, title: "Call logged: pricing questions", who: "Shashi", time: "2d" },
    { icon: <Mail className="size-3.5" />, title: "Email logged: sent the overview", who: "Shivang", time: "4d" },
    { icon: <FileText className="size-3.5" />, title: "Proposal.pdf added", who: "Satyajit", time: "1w" },
  ];
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-3 font-display text-[18px] font-semibold text-foreground">
          <span className="grid size-9 place-items-center rounded-md border border-border bg-muted/60 text-[14px]">
            N
          </span>
          Northwind
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-copper/30 bg-copper/10 px-2 py-0.5 text-[11.5px] font-medium text-copper">
          <span className="size-1.5 rounded-full bg-copper" />
          Healthy
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-md border border-border bg-background/60 p-3.5 text-[12px]">
        <div>
          <div className="text-muted-foreground">Owner</div>
          <div className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-foreground">
            <Face name="Shashi" className="size-5" />
            Shashi
          </div>
        </div>
        <div>
          <div className="text-muted-foreground">Renews</div>
          <div className="mt-1.5 font-medium text-foreground">14 Aug 2026</div>
        </div>
        <div>
          <div className="text-muted-foreground">Project</div>
          <div className="mt-1.5 font-medium text-foreground">Acme website</div>
        </div>
      </div>

      <div className="divide-y divide-border rounded-md border border-border bg-background/60">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-3 px-3.5 py-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-muted/60 text-muted-foreground">
              {it.icon}
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{it.title}</span>
            <Face name={it.who} className="size-5" />
            <span className="w-7 text-right text-[11.5px] text-muted-foreground">{it.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const SHOWCASE_VISUALS: Record<string, React.ComponentType> = {
  "project-stack": ProjectStack,
  "task-owners": TaskOwners,
  "project-views": ProjectViews,
  // Used by FeatureBentoGrid in place of the older pm-out-1 visual.
  "pm-out-1": ProjectProgress,
  "pm-out-2": FeedSources,
  "pm-out-3": PrivateProject,
  "pm-out-4": BriefToPlan,
  // How it works tabs on the project-management page (FeatureSegmentedShowcase).
  "pm-step-1": ProjectSetup,
  "pm-step-2": RoadmapChat,
  "pm-step-3": TaskWork,
  "pm-step-4": ProjectFeed,
  // Showcase cards on the project-management page (FeatureShowcaseGrid).
  "task-create": TaskCreate,
  "event-create": EventCreate,
  "booking-page": BookingPage,
  "mcp-activity": McpActivity,
  "calendar-sync": CalendarSync,
  "github-feed": GithubFeed,
  // Client-management hero cards.
  "crm-databases": CrmDatabases,
  "record-activity": RecordActivityLog,
  "call-prep": CallPrep,
  // How it works tabs for the client-management page.
  "cm-step-1": DatabaseSetup,
  "cm-step-2": LeadSources,
  "cm-step-3": RecordCards,
  "cm-step-4": LeadQuestions,
  // "What you get" cards for the client-management page (FeatureBentoGrid).
  "cm-out-1": ClientUpdatePage,
  "cm-out-2": RenewalsView,
  "cm-out-3": ShareLink,
  "cm-out-4": ClientRecord,
  "activity-timeline": ActivityTimeline,
};

export function hasShowcaseVisual(visualKey: string): boolean {
  return visualKey in SHOWCASE_VISUALS;
}

export function ShowcaseVisual({ visualKey }: { visualKey: string }) {
  const Visual = SHOWCASE_VISUALS[visualKey];
  return Visual ? <Visual /> : null;
}
