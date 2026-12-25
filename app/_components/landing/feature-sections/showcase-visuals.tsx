import React from "react";
import {
  ArrowDown,
  ArrowUp,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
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
  GitMerge,
  GitPullRequest,
  Globe,
  Handshake,
  LifeBuoy,
  Link2,
  List,
  ListChecks,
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
  X,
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
  Shivansh: "/team/shivansh.png",
  Saanvi: "/team/saanvi.png",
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

/* Merging a linked pull request in GitHub marks its KeilHQ task done */
function PrMergeDone() {
  const entries: {
    who: Member;
    time: string;
    action: string;
    pr: { num: string; title: string; state: "Merged" | "Open" };
    task?: { title: string; pill: string; tone: "done" | "progress" };
  }[] = [
    {
      who: "Harshit",
      time: "2m ago",
      action: "Merged",
      pr: { num: "#128", title: "Retry slow payments", state: "Merged" },
      task: { title: "Checkout timeout", pill: "Done", tone: "done" },
    },
    {
      who: "Shivang",
      time: "1h ago",
      action: "Opened",
      pr: { num: "#134", title: "Timeout tests", state: "Open" },
    },
  ];
  return (
    // min-h makes the card run past the preview's bottom edge into the fade.
    <div className={`${SC_CARD} max-w-[460px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/github.svg" alt="" className="size-4 shrink-0 object-contain dark:invert" />
          keilhq/web
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-copper" />
          Connected
        </span>
      </div>
      <div className="divide-y divide-border">
        {entries.map((e) => {
          const PrIcon = e.pr.state === "Merged" ? GitMerge : GitPullRequest;
          return (
            <div key={e.pr.num} className="flex gap-3 px-5 py-3.5">
              <Face name={e.who} className="size-8" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[13px]">
                  <span className="font-semibold text-foreground">{e.who}</span>
                  <span className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
                    via GitHub
                  </span>
                  <span className="text-[11.5px] text-muted-foreground">{e.time}</span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-[13.5px] leading-[1.45] text-foreground">
                  <PrIcon
                    className={`size-3.5 shrink-0 ${e.pr.state === "Merged" ? "text-violet-600 dark:text-violet-400" : "text-muted-foreground"}`}
                  />
                  <span className="truncate">
                    {e.action} {e.pr.num} {e.pr.title}
                  </span>
                </div>
                {e.task && (
                  <div className="mt-2.5 flex items-center gap-2.5 border-l border-border pl-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md border border-copper/30 bg-copper/10 text-copper">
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
          );
        })}
      </div>
    </div>
  );
}

/* How it works, step 1: GitHub connects to KeilHQ, and KeilHQ connects to coding agents.
   No card behind it: tiles and labels sit straight on the section background. */
function ConnectSources() {
  const agents = [
    { name: "Claude", src: "/brand/claude.svg" },
    { name: "Codex", src: "/brand/codex.svg" },
    { name: "Antigravity", src: "/brand/antigravity.png" },
  ];
  const tile =
    "grid shrink-0 place-items-center border border-black/5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.35)]";
  const label =
    "rounded-full border border-border bg-card px-3 py-1 text-[12.5px] font-semibold text-foreground shadow-[0_6px_16px_rgba(0,0,0,0.25)]";
  const linkLabel =
    "relative rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground";
  const line = "bg-white/45";

  const Link = ({ text }: { text: string }) => (
    <div className="relative flex h-16 items-center justify-center">
      <span className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 ${line}`} />
      <span className={linkLabel}>{text}</span>
    </div>
  );

  return (
    <div className="mx-auto flex w-full max-w-[420px] flex-col items-center">
      {/* GitHub */}
      <span className={`${tile} size-14 rounded-2xl`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/github.svg" alt="" className="size-7 object-contain" />
      </span>
      <span className={`mt-2.5 ${label}`}>
        GitHub <span className="font-mono text-[11px] font-normal text-muted-foreground">keilhq/web</span>
      </span>

      <Link text="Issues, PRs" />

      {/* KeilHQ */}
      <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-border bg-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/keilhq-logo-white.svg" alt="" className="size-8 object-contain dark:hidden" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/keilhq.svg" alt="" className="hidden size-8 object-contain dark:block" />
      </span>
      <span className={`mt-2.5 ${label}`}>KeilHQ</span>

      <Link text="MCP" />

      {/* Branch out to the three coding agents */}
      <div className="relative w-full">
        <span className={`absolute left-[16.667%] right-[16.667%] top-0 h-px ${line}`} />
        <div className="grid grid-cols-3">
          {agents.map((a) => (
            <div key={a.name} className="flex flex-col items-center">
              <span className={`h-5 w-px ${line}`} />
              <span className={`${tile} size-12 rounded-xl`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.src} alt="" className="size-6 object-contain" />
              </span>
              <span className={`mt-2.5 ${label}`}>{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* How it works, step 2: the developer tells the coding agent what they are working on.
   A Claude Code terminal; it stays dark in both themes, as a terminal would. */
function AgentTerminal() {
  const CORAL = "text-[#D97757]";
  const prompt =
    "I\u2019m fixing the checkout timeout on slow networks. Create a task for it in KeilHQ and log progress as we go.";
  const task = "Fix checkout timeout on slow networks";
  return (
    <div className="w-[calc(100%+20px)] sm:w-[calc(100%+32px)] overflow-hidden rounded-l-xl border border-r-0 border-white/10 bg-[#1F1F1F] font-mono text-[#E6E6E6] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      {/* Title bar */}
      <div className="flex items-center gap-2 bg-[#2A2A2A] px-4 py-3">
        <span className="size-3 rounded-full bg-white/25" />
        <span className="size-3 rounded-full bg-white/25" />
        <span className="size-3 rounded-full bg-white/25" />
        <span className="ml-3 text-[11.5px] text-white/45">claude &mdash; keilhq-web</span>
      </div>

      <div className="max-w-[520px] px-6 pb-6 pt-5 text-[13px] leading-[1.65]">
        <div>
          <span className={CORAL}>*</span> Welcome to <span className={CORAL}>Claude Code</span>!
        </div>

        {/* What the developer types */}
        <div className="mt-4 flex gap-2.5 rounded-md bg-white/[0.06] px-3 py-2.5 text-[#F7F8F8]">
          <span className="text-white/50">&gt;</span>
          <span>{prompt}</span>
        </div>

        {/* The agent calls the KeilHQ MCP */}
        <div className="mt-4 flex gap-2.5">
          <span className="text-emerald-400">&#9679;</span>
          <span>
            <span className="font-semibold">keilhq</span>
            <span className="text-white/55"> &middot; create_task (MCP)</span>
          </span>
        </div>
        <div className="flex gap-2.5 pl-1 text-white/60">
          <span>&#9492;</span>
          <span>
            Created &ldquo;<span className="text-[#F7F8F8]">{task}</span>&rdquo; in Development
          </span>
        </div>

        <div className="mt-3 flex gap-2.5">
          <span className="text-white/80">&#9679;</span>
          <span>Task created. I&rsquo;ll log updates to it as I work, starting with the payment call.</span>
        </div>

        <div className={`mt-4 ${CORAL}`}>* Simmering&hellip;</div>

        {/* Input */}
        <div className="mt-4 rounded-md border border-white/15 px-3 py-3 text-white/80">&gt;</div>
      </div>
    </div>
  );
}

/* How it works, step 3: the agent logs its progress on the task, as a timeline */
function AgentTimeline() {
  const task = { title: "Fix checkout timeout on slow networks", owner: "Shivang" as Member };
  const entries = [
    { time: "10:12 am", text: "Started the task. Plan: retry the payment call, then add tests." },
    { time: "11:40 am", text: "Added a retry with backoff. Tests pass on my machine." },
    { time: "12:05 pm", text: "Updated the description. Left: a note in the docs." },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <StatusIcon state="doing" />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold text-foreground">{task.title}</span>
        <StatusPill label="In Progress" tone="progress" />
      </div>
      <div className="px-5 py-5">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <Face name={task.owner} className="size-5" />
          <span className="font-medium text-foreground">{task.owner}</span>
          <span className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px]">via agent</span>
        </div>
        <ol className="relative mt-4 ml-[9px] border-l border-border">
          {entries.map((e, i) => (
            <li key={e.time} className={`relative pl-5 ${i < entries.length - 1 ? "pb-5" : ""}`}>
              <span
                className={`absolute -left-[4.5px] top-[6px] size-2 rounded-full ${i === entries.length - 1 ? "bg-sky-500" : "bg-muted-foreground/50"}`}
              />
              <div className="text-[11px] text-muted-foreground">{e.time}</div>
              <div className="mt-0.5 text-[13.5px] leading-[1.45] text-foreground">{e.text}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* How it works, step 4: the PR merges, the task turns Done, and an AI summary sums up the work */
function MergeSummary() {
  const task = "Fix checkout timeout on slow networks";
  const summary =
    "Shashi reported checkout failing after 30 seconds. Shivang\u2019s agent added a retry with backoff and tests. Harshit merged #128, so the fix is live. Left: a note in the docs.";
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <StatusIcon state="done" />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold text-foreground">{task}</span>
        <StatusPill label="Done" tone="done" />
      </div>

      <div className="space-y-4 px-5 py-5">
        {/* The merge, from GitHub */}
        <div className="flex gap-3">
          <Face name="Harshit" className="size-8" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[13px]">
              <span className="font-semibold text-foreground">Harshit</span>
              <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/github.svg" alt="" className="size-2.5 object-contain dark:invert" />
                via GitHub
              </span>
              <span className="text-[11.5px] text-muted-foreground">2m ago</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[13.5px] text-foreground">
              <GitMerge className="size-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
              <span className="truncate">Merged #128 Retry slow payments</span>
            </div>
            {/* Status change on the linked task */}
            <div className="mt-2 flex items-center gap-2 text-[12px] text-muted-foreground">
              <StatusPill label="In Progress" tone="progress" />
              <span>&rarr;</span>
              <StatusPill label="Done" tone="done" />
            </div>
          </div>
        </div>

        {/* AI summary of the task */}
        <div className="rounded-xl border border-border bg-background/60 p-3.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10.5px] font-medium text-violet-600 dark:text-violet-400">
              <Sparkles className="size-2.5" />
              AI Summary
            </span>
            <span className="ml-auto text-[11px] text-muted-foreground">Updated just now</span>
          </div>
          <p className="mt-2 text-[12.5px] leading-[1.55] text-muted-foreground">{summary}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- "What you get" cards for the engineer and agent tracking use case ---------- */

function ViaTag({ via }: { via: "GitHub" | "agent" }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
      {via === "GitHub" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/github.svg" alt="" className="size-2.5 object-contain dark:invert" />
      )}
      via {via}
    </span>
  );
}

/* Outcome 1 (wide panel, no chrome): the task description the agent keeps up to date */
function AgentDescription() {
  const task = "Fix checkout timeout on slow networks";
  const items: { text: string; done: boolean }[] = [
    { text: "Retry the payment call with backoff", done: true },
    { text: "Add tests for the timeout case", done: true },
    { text: "Write a note in the docs", done: false },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2.5">
        <StatusIcon state="doing" />
        <span className="min-w-0 flex-1 truncate font-display text-[16px] font-semibold text-foreground">{task}</span>
        <StatusPill label="In Progress" tone="progress" />
      </div>
      <div className="mt-5 flex items-center gap-2 text-[11.5px] text-muted-foreground">
        <span className="font-semibold uppercase tracking-[0.08em]">Description</span>
        <span className="ml-auto inline-flex items-center gap-1.5">
          <Face name="Shivang" className="size-4" />
          Updated 12:05 pm
        </span>
        <ViaTag via="agent" />
      </div>
      <div className="mt-2.5 rounded-xl border border-border bg-card p-4">
        <p className="text-[13.5px] leading-[1.55] text-foreground">
          Checkout times out after 30 seconds on slow networks. The payment call now retries with backoff.
        </p>
        <ul className="mt-3.5 space-y-2.5">
          {items.map((it) => (
            <li key={it.text} className="flex items-center gap-2.5 text-[13px]">
              <StatusIcon state={it.done ? "done" : "todo"} />
              <span className={it.done ? "text-muted-foreground line-through decoration-border" : "text-foreground"}>
                {it.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Outcome 2: GitHub comments and contributors synced onto the linked task */
function GithubContext() {
  const people: Member[] = ["Harshit", "Shivang", "Shashi"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px]`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <GitPullRequest className="size-3.5 text-violet-600 dark:text-violet-400" />
        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">#128 Retry slow payments</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/github.svg" alt="" className="size-4 shrink-0 object-contain dark:invert" />
      </div>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <span className="text-[11.5px] text-muted-foreground">Contributors</span>
        <span className="ml-auto flex -space-x-1.5">
          {people.map((p) => (
            <Face key={p} name={p} className="size-6 ring-2 ring-card" />
          ))}
        </span>
      </div>
      <div className="flex gap-3 px-4 py-3.5">
        <Face name="Shashi" className="size-7" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="font-semibold text-foreground">Shashi</span>
            <ViaTag via="GitHub" />
          </div>
          <p className="mt-1 text-[13px] leading-[1.45] text-foreground">Tested on a slow network. Checkout goes through now.</p>
        </div>
      </div>
    </div>
  );
}

/* Outcome 3: a list of what shipped, each task with the pull request that closed it */
function ShippedList() {
  const rows = [
    { title: "Fix checkout timeout", pr: "#128", when: "Today" },
    { title: "Add the contact form", pr: "#42", when: "Mon" },
    { title: "Fix mobile header spacing", pr: "#41", when: "Mon" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Recently completed</span>
        <span className="text-[11.5px] text-muted-foreground">Development</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.pr} className="flex items-center gap-2.5 px-4 py-3">
            <StatusIcon state="done" />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-violet-600 dark:text-violet-400">
              <GitMerge className="size-3" />
              {r.pr}
            </span>
            <span className="w-9 shrink-0 text-right text-[11px] text-muted-foreground">{r.when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Outcome 4 (wide panel, no chrome): task statuses that moved on their own, with the source */
function AutoStatusList() {
  const rows: {
    title: string;
    state: "done" | "doing" | "todo";
    pill: string;
    tone: "done" | "review" | "progress" | "todo";
    via: "GitHub" | "agent";
    time: string;
  }[] = [
    { title: "Fix checkout timeout on slow networks", state: "done", pill: "Done", tone: "done", via: "GitHub", time: "2m" },
    { title: "Add tests for the checkout timeout", state: "doing", pill: "In Review", tone: "review", via: "GitHub", time: "1h" },
    { title: "Add OAuth login", state: "doing", pill: "In Progress", tone: "progress", via: "agent", time: "3h" },
    { title: "Move docs search to the new index", state: "doing", pill: "In Progress", tone: "progress", via: "agent", time: "5h" },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <FolderKanban className="size-4 text-muted-foreground" />
        <span className="font-display text-[15px] font-semibold text-foreground">Development</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Updated from GitHub and agents</span>
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-2.5 px-4 py-3">
            <StatusIcon state={r.state} />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <ViaTag via={r.via} />
            <StatusPill label={r.pill} tone={r.tone} />
            <span className="w-6 shrink-0 text-right text-[11px] text-muted-foreground">{r.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Roadmap planning use case (Acme website, two-week build) ---------- */

function KeilAiTag({ label = "Keil AI" }: { label?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] font-medium text-muted-foreground">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/keilhq.svg" alt="" className="size-2.5 dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/keilhq-white.svg" alt="" className="hidden size-2.5 dark:block" />
      {label}
    </span>
  );
}

const PRIORITY = {
  Urgent: "text-amber-600 dark:text-amber-400",
  High: "text-sky-600 dark:text-sky-400",
  Medium: "text-muted-foreground",
} as const;

/* Outcome card 1: the suggested order of work */
function SuggestedOrder() {
  const rows: { title: string; p: keyof typeof PRIORITY; due: string }[] = [
    { title: "Wireframes for 5 pages", p: "Urgent", due: "Tue 9" },
    { title: "AI support chatbot", p: "High", due: "Mon 15" },
    { title: "Home and about pages", p: "High", due: "Mon 15" },
    { title: "Contact page", p: "Medium", due: "Wed 17" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Suggested order</span>
        <KeilAiTag />
      </div>
      <div className="divide-y divide-border">
        {rows.map((r, i) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <span className="w-3 shrink-0 font-mono text-[11.5px] text-muted-foreground">{i + 1}</span>
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <span className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-medium ${PRIORITY[r.p]}`}>
              <Flag className="size-3" />
              {r.p}
            </span>
            <span className="w-11 shrink-0 text-right text-[11px] text-muted-foreground">{r.due}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Outcome card 2: each person's load for the week, with one person over */
function TeamLoad() {
  const rows: { who: Member; tasks: number; pct: number; over?: boolean }[] = [
    { who: "Satyajit", tasks: 4, pct: 100, over: true },
    { who: "Harshit", tasks: 2, pct: 55 },
    { who: "Shashi", tasks: 2, pct: 50 },
    { who: "Shivang", tasks: 1, pct: 25 },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">This week</span>
        <span className="text-[11.5px] text-muted-foreground">Mon 8 to Fri 12</span>
      </div>
      <div className="space-y-3.5 px-4 py-4">
        {rows.map((r) => (
          <div key={r.who} className="flex items-center gap-3">
            <Face name={r.who} className="size-7" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="font-medium text-foreground">{r.who}</span>
                <span className={r.over ? "font-medium text-amber-600 dark:text-amber-400" : "text-muted-foreground"}>
                  {r.over ? "Over capacity" : `${r.tasks} tasks`}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className={`h-full rounded-full ${r.over ? "bg-amber-500" : "bg-sky-500/70"}`} style={{ width: `${r.pct}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Outcome card 3: the agreed plan, every task with an owner and a date */
function AgreedPlan() {
  const rows: { title: string; who: Member; due: string }[] = [
    { title: "Visual design", who: "Shashi", due: "Thu 11" },
    { title: "AI support chatbot", who: "Satyajit", due: "Mon 15" },
    { title: "Products and case studies", who: "Harshit", due: "Tue 16" },
    { title: "Page copy", who: "Shivang", due: "Wed 10" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <FolderKanban className="size-3.5 text-muted-foreground" />
        <span className="text-[13.5px] font-semibold text-foreground">Acme website</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Go-live Fri 19</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <StatusIcon state="todo" />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <Face name={r.who} className="size-6" />
            <span className="w-12 shrink-0 rounded-full border border-border bg-muted/60 py-0.5 text-center text-[10.5px] text-muted-foreground">
              {r.due}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* How it works 1: share the roadmap with Keil AI */
function RoadmapShare() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Project roadmap</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Keil AI</span>
      </div>
      <div className="flex flex-col items-end gap-2.5 px-5 py-5">
        <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-2.5 py-1.5 text-[12px] text-foreground">
          <FileText className="size-3.5 text-muted-foreground" />
          Acme roadmap.pdf
        </span>
        <div className="max-w-[88%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.55] text-foreground">
          Plan the Acme website: home, about, products, case studies and contact, plus an AI support chatbot. We have two weeks. Go-live is Fri 19.
        </div>
      </div>
      {/* Keil AI gathering context before it plans (no answer yet) */}
      <div className="mx-5 mb-4 rounded-xl border border-border bg-background/60 px-4 py-3.5">
        <div className="flex items-center gap-2">
          <KeilAiTag />
          <span className="text-[12.5px] font-medium text-foreground">Gathering context</span>
        </div>
        <div className="mt-3 space-y-2 text-[12.5px]">
          {[
            { text: "Read Acme roadmap.pdf", done: true },
            { text: "Checked the Development project", done: true },
            { text: "Checked 4 team calendars and current tasks", done: true },
            { text: "Planning around the schedule", done: false },
          ].map((s) => (
            <div key={s.text} className="flex items-center gap-2.5">
              {s.done ? (
                <CheckCircle2 className="size-3.5 shrink-0 text-copper" />
              ) : (
                <span className="size-3.5 shrink-0 animate-spin rounded-full border-[1.5px] border-muted-foreground/30 border-t-foreground" />
              )}
              <span className={s.done ? "text-muted-foreground" : "font-medium text-foreground"}>
                {s.text}
                {!s.done && <>&hellip;</>}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-5 mb-5 rounded-xl border border-border px-4 py-3 text-[13px] text-muted-foreground">
        Ask anything, or type @ to reference&hellip;
      </div>
    </div>
  );
}

/* How it works 2: Keil AI answers with a draft plan */
function RoadmapDraft() {
  const rows: { m: string; when: string; who: Member; team: Member[] }[] = [
    { m: "Design and copy", when: "Days 1\u20134", who: "Shashi", team: ["Shashi", "Shivang"] },
    { m: "Home and about pages", when: "Days 4\u20136", who: "Satyajit", team: ["Satyajit", "Shashi"] },
    { m: "Products and case studies", when: "Days 5\u20137", who: "Harshit", team: ["Harshit", "Shivang"] },
    { m: "AI support chatbot", when: "Days 3\u20138", who: "Satyajit", team: ["Satyajit", "Harshit"] },
    { m: "Contact page", when: "Day 8", who: "Harshit", team: ["Harshit"] },
    { m: "Testing and go-live", when: "Days 8\u201310", who: "Harshit", team: ["Harshit", "Satyajit", "Shashi"] },
  ];
  const cols = "grid-cols-[1fr_78px_92px_64px]";
  return (
    <div className={`${SC_CARD} mx-auto max-w-[540px]`}>
      <div className="px-5 pb-5 pt-4">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <CheckCircle2 className="size-3.5 text-copper" />
          Checked the Development project and 4 team calendars
        </div>
        <p className="mt-3 text-[13.5px] leading-[1.55] text-foreground">
          Here&rsquo;s a draft plan. Satyajit is on the chatbot until Mon 15, so Harshit takes testing.
        </p>
        <div className="mt-4 overflow-hidden rounded-xl border border-border">
          <div className={`grid ${cols} gap-2 bg-muted/60 px-4 py-2 text-[11px] font-medium text-muted-foreground`}>
            <span>Milestone</span>
            <span>Window</span>
            <span>Assignee</span>
            <span>Team</span>
          </div>
          {rows.map((r) => (
            <div key={r.m} className={`grid ${cols} items-center gap-2 border-t border-border px-4 py-2.5 text-[12.5px]`}>
              <span className="truncate font-medium text-foreground">{r.m}</span>
              <span className="text-muted-foreground">{r.when}</span>
              <span className="inline-flex min-w-0 items-center gap-1.5 text-foreground">
                <Face name={r.who} className="size-5" />
                <span className="truncate">{r.who}</span>
              </span>
              <span className="flex -space-x-1.5">
                {r.team.map((t) => (
                  <Face key={t} name={t} className="size-5 ring-2 ring-card" />
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* How it works 3: review the suggestions, change one, then assign */
function RoadmapReview() {
  const rows: { title: string; who: Member; was?: Member; due: string; moved?: boolean }[] = [
    { title: "Visual design", who: "Shashi", due: "Thu 11" },
    { title: "AI support chatbot", who: "Harshit", was: "Satyajit", due: "Tue 16", moved: true },
    { title: "Page copy", who: "Shashi", was: "Shivang", due: "Wed 10" },
    { title: "Testing and revisions", who: "Harshit", due: "Thu 18" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Review the plan</span>
        <KeilAiTag label="Suggested" />
      </div>
      {/* Why the plan changed: a new high-priority task for Satyajit */}
      <div className="flex items-start gap-2.5 border-b border-border bg-amber-500/5 px-5 py-3">
        <Face name="Satyajit" className="size-6" />
        <p className="min-w-0 flex-1 text-[12.5px] leading-[1.5] text-muted-foreground">
          <span className="font-medium text-foreground">Satyajit</span> got a new task:{" "}
          <span className="font-medium text-foreground">Fix the payment bug</span>.{" "}
          Keil AI moved the chatbot to Harshit.
        </p>
        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-amber-600 dark:text-amber-400">
          <Flag className="size-3" />
          Urgent
        </span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className={`flex items-center gap-3 px-5 py-3 ${r.moved ? "bg-amber-500/5" : ""}`}>
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            {r.was && (
              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground line-through">
                {r.was}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-[12px] text-foreground">
              <Face name={r.who} className="size-5" />
              {r.who}
            </span>
            <span className="w-12 shrink-0 text-right text-[11px] text-muted-foreground">{r.due}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-border px-5 py-3">
        <span className="text-[11.5px] text-muted-foreground">1 change by you &middot; 1 rescheduled</span>
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Assign 4 tasks</span>
      </div>
    </div>
  );
}

/* Showcase 1: a roadmap goal broken into tasks */
function TaskBreakdown() {
  const subs = ["Product grid with filters", "Case study template", "Write 3 case studies", "Link products to case studies"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <Flag className="size-3.5 text-sky-600 dark:text-sky-400" />
        <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-foreground">Products and case studies</span>
        <KeilAiTag label="4 tasks" />
      </div>
      <div className="ml-6 py-1.5">
        {subs.map((s) => (
          <div key={s} className="flex items-center gap-2.5 py-2 pl-4 pr-4">
            <StatusIcon state="todo" />
            <span className="truncate text-[13px] text-foreground">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Showcase 2: who could take a task, with the reason */
function OwnerSuggestions() {
  const rows: { who: Member; note: string; best?: boolean }[] = [
    { who: "Harshit", note: "Free from Tue 16", best: true },
    { who: "Shivang", note: "1 task this week" },
    { who: "Satyajit", note: "On the chatbot until Mon 15" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="border-b border-border px-4 py-3">
        <div className="text-[11px] text-muted-foreground">Who could take</div>
        <div className="mt-0.5 text-[13.5px] font-semibold text-foreground">Testing and client revisions</div>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.who} className="flex items-center gap-3 px-4 py-3">
            <Face name={r.who} className="size-7" />
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-foreground">{r.who}</div>
              <div className="text-[11.5px] text-muted-foreground">{r.note}</div>
            </div>
            {r.best && <StatusPill label="Best fit" tone="done" />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Showcase 3: a proposed slot that fits around work already planned */
function ProposedSlot() {
  const days = ["M 15", "T 16", "W 17", "T 18", "F 19"];
  const lanes: { who: Member; blocks: { start: number; len: number; label: string; proposed?: boolean }[] }[] = [
    { who: "Satyajit", blocks: [{ start: 0, len: 1, label: "Chatbot" }, { start: 4, len: 1, label: "Go-live" }] },
    { who: "Harshit", blocks: [{ start: 0, len: 1, label: "Contact" }, { start: 1, len: 3, label: "Testing", proposed: true }] },
    { who: "Shashi", blocks: [{ start: 2, len: 2, label: "Design fixes" }] },
  ];
  // One-day blocks are too narrow for a label at card width, so they show as booked time only.
  const showLabel = (len: number) => len >= 2;
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Week 2</span>
        <KeilAiTag label="Proposed" />
      </div>
      <div className="px-4 py-3">
        <div className="ml-9 grid grid-cols-5 text-center text-[10.5px] text-muted-foreground">
          {days.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="mt-2 space-y-2.5">
          {lanes.map((l) => (
            <div key={l.who} className="flex items-center gap-3">
              <Face name={l.who} className="size-6" />
              <div className="relative h-9 flex-1 rounded-md bg-muted/50">
                {l.blocks.map((b) => (
                  <div
                    key={b.label}
                    className={`absolute inset-y-1 flex items-center truncate rounded px-2 text-[11px] font-medium ${b.proposed ? "border border-dashed border-copper/60 bg-copper/10 text-copper" : "bg-muted-foreground/15 text-muted-foreground"}`}
                    style={{ left: `calc(${b.start * 20}% + 2px)`, width: `calc(${b.len * 20}% - 4px)` }}
                    title={b.label}
                  >
                    {showLabel(b.len) && b.label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* Legend, so unlabelled blocks still read */}
        <div className="mt-3.5 flex items-center gap-4 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm bg-muted-foreground/15" />
            Booked
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm border border-dashed border-copper/60 bg-copper/10" />
            Proposed
          </span>
        </div>
      </div>
    </div>
  );
}

/* What you get 1 (wide panel, no chrome): tasks grouped by what to do first */
function PriorityGroups() {
  const groups: { name: string; tone: string; rows: { title: string; due: string }[] }[] = [
    { name: "Do first", tone: "bg-amber-500", rows: [{ title: "Wireframes for 5 pages", due: "Tue 9" }, { title: "Page copy", due: "Wed 10" }] },
    { name: "Next", tone: "bg-sky-500", rows: [{ title: "AI support chatbot", due: "Mon 15" }, { title: "Home and about pages", due: "Mon 15" }] },
    { name: "Can wait", tone: "bg-muted-foreground/50", rows: [{ title: "Blog section", due: "After launch" }] },
  ];
  return (
    <div className="w-full max-w-[520px] space-y-4">
      {groups.map((g) => (
        <div key={g.name}>
          <div className="flex items-center gap-2 px-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            <span className={`size-1.5 rounded-full ${g.tone}`} />
            {g.name}
          </div>
          <div className="mt-2 divide-y divide-border rounded-xl border border-border bg-card">
            {g.rows.map((r) => (
              <div key={r.title} className="flex items-center gap-3 px-4 py-2.5">
                <StatusIcon state="todo" />
                <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
                <span className="text-[11.5px] text-muted-foreground">{r.due}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* What you get 2: suggested owners shown beside their current load */
function SuggestedOwners() {
  const rows: { title: string; who: Member; load: string }[] = [
    { title: "Visual design", who: "Shashi", load: "2 tasks" },
    { title: "Contact page", who: "Harshit", load: "2 tasks" },
    { title: "Page copy", who: "Shivang", load: "1 task" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Suggested owners</span>
        <KeilAiTag />
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
            <span className="rounded-full border border-dashed border-copper/60 p-0.5">
              <Face name={r.who} className="size-6" />
            </span>
            <span className="w-14 shrink-0 text-right text-[11px] text-muted-foreground">{r.load}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* What you get 3: proposed dates on a short timeline */
function ProposedDates() {
  // Bars are wide enough for their full label at card width (about 380px).
  const bars = [
    { title: "Visual design", start: 0, len: 4, tone: "border-violet-500/35 bg-violet-500/15 text-violet-700 dark:text-violet-300" },
    { title: "AI support chatbot", start: 2, len: 6, tone: "border-sky-500/35 bg-sky-500/15 text-sky-700 dark:text-sky-300" },
    { title: "Contact page", start: 4, len: 4, tone: "border-sky-500/35 bg-sky-500/15 text-sky-700 dark:text-sky-300" },
    { title: "Testing", start: 6, len: 4, tone: "border-dashed border-copper/60 bg-copper/10 text-copper" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Proposed dates</span>
        <span className="text-[11.5px] text-muted-foreground">8 to 19 June</span>
      </div>
      <div className="relative px-4 py-4">
        <div className="absolute inset-x-4 inset-y-0 grid grid-cols-10">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="border-r border-border/50" />
          ))}
        </div>
        <div className="relative space-y-2.5">
          {bars.map((b) => (
            <div key={b.title} className="relative h-8">
              <div
                className={`absolute inset-y-0 flex items-center truncate rounded-md border px-2 text-[11.5px] font-medium ${b.tone}`}
                style={{ left: `${b.start * 10}%`, width: `${b.len * 10}%` }}
              >
                {b.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* What you get 4 (wide panel, no chrome): changes you made before assigning */
function PlanEdits() {
  const edits: { task: string; field: string; from: string; to: string }[] = [
    { task: "Page copy", field: "Owner", from: "Shivang", to: "Shashi" },
    { task: "Testing and revisions", field: "Dates", from: "Tue 16", to: "Wed 17" },
    { task: "Blog section", field: "Order", from: "Next", to: "Can wait" },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <span className="font-display text-[15px] font-semibold text-foreground">Your changes</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Before you assign</span>
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        {edits.map((e) => (
          <div key={e.task} className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-medium text-foreground">{e.task}</div>
              <div className="text-[11px] text-muted-foreground">{e.field}</div>
            </div>
            <span className="text-[12px] text-muted-foreground line-through">{e.from}</span>
            <span className="text-[12px] text-muted-foreground">&rarr;</span>
            <span className="rounded-full border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] font-medium text-foreground">{e.to}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-end">
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Assign 9 tasks</span>
      </div>
    </div>
  );
}

/* ---------- Daily scheduling use case (Tue 9 June). Static, no motion. ---------- */

type DayKind = "meeting" | "task" | "urgent";
// Same pastel tones as the daily-scheduling hero.
const DAY_TONE: Record<DayKind, string> = {
  meeting: "border-sky-300/20 bg-sky-300/[0.06]",
  task: "border-violet-300/20 bg-violet-300/[0.06]",
  urgent: "border-amber-300/35 bg-amber-300/[0.09]",
};
const DAY_DOT: Record<DayKind, string> = {
  meeting: "bg-sky-300/70",
  task: "bg-violet-300/70",
  urgent: "bg-amber-300/80",
};

function DayRow({ time, title, kind, note }: { time: string; title: string; kind: DayKind; note?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span className="w-11 shrink-0 text-[11.5px] text-muted-foreground">{time}</span>
      <span className={`h-5 w-1 shrink-0 rounded-full ${DAY_DOT[kind]}`} />
      <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate text-[13.5px] font-medium text-foreground">
        {kind === "meeting" && <Video className="size-3.5 shrink-0 text-sky-500/80 dark:text-sky-300/80" />}
        {kind === "urgent" && <Flag className="size-3.5 shrink-0 text-amber-500/90 dark:text-amber-300/90" />}
        <span className="truncate">{title}</span>
      </span>
      {note}
    </div>
  );
}

function YouSaid({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-auto max-w-[88%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
      {children}
    </div>
  );
}

/* Outcome 1: today's plan, tasks between meetings */
function DayAgenda() {
  const rows: { time: string; title: string; kind: DayKind }[] = [
    { time: "9:00", title: "Team standup", kind: "meeting" },
    { time: "9:30", title: "Fix the mobile header", kind: "task" },
    { time: "10:30", title: "Client call with Acme", kind: "meeting" },
    { time: "12:00", title: "Write the blog draft", kind: "task" },
    { time: "2:00", title: "Update the roadmap", kind: "task" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Today</span>
        <span className="text-[11.5px] text-muted-foreground">Tue 9 June</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <DayRow key={r.time} {...r} />
        ))}
      </div>
    </div>
  );
}

/* Outcome 2: what changed when the call ran over */
function DayChanged() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Plan updated</span>
        <KeilAiTag />
      </div>
      <div className="flex items-center gap-2 border-b border-border bg-amber-300/[0.05] px-4 py-2.5 text-[12px] text-muted-foreground">
        <Clock className="size-3.5 shrink-0" />
        Client call ran 30 minutes over
      </div>
      <div className="divide-y divide-border">
        <DayRow
          time="1:00"
          title="Review the Acme proposal"
          kind="urgent"
          note={<span className="text-[11px] text-muted-foreground">New</span>}
        />
        <DayRow
          time="4:00"
          title="Write the blog draft"
          kind="task"
          note={<span className="text-[11px] text-muted-foreground line-through">12:00</span>}
        />
        <DayRow
          time="Wed"
          title="Update the roadmap"
          kind="task"
          note={<span className="text-[11px] text-muted-foreground">Tomorrow</span>}
        />
      </div>
    </div>
  );
}

/* Outcome 3: what still fits today and what can move */
function FitsToday() {
  const fits = ["Review the Acme proposal", "Design review", "Write the blog draft"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Still fits today</span>
        <span className="text-[11.5px] text-muted-foreground">3 of 4</span>
      </div>
      <div className="space-y-2.5 px-4 py-3.5">
        {fits.map((f) => (
          <div key={f} className="flex items-center gap-2.5 text-[13.5px] text-foreground">
            <CheckCircle2 className="size-4 shrink-0 text-copper" />
            <span className="truncate">{f}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-border px-4 py-3.5">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Can move</div>
        <div className="mt-2.5 flex items-center gap-2.5 text-[13.5px] text-foreground">
          <StatusIcon state="todo" />
          <span className="min-w-0 flex-1 truncate">Update the roadmap</span>
          <span className="text-[11.5px] text-muted-foreground">Wed 10</span>
        </div>
      </div>
    </div>
  );
}

/* How it works 1: ask Keil AI to plan the day */
function DayPlanAsk() {
  const plan: { time: string; title: string; kind: DayKind }[] = [
    { time: "9:30", title: "Fix the mobile header", kind: "task" },
    { time: "12:00", title: "Write the blog draft", kind: "task" },
    { time: "2:00", title: "Update the roadmap", kind: "task" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Tue 9 June</span>
      </div>
      <div className="space-y-4 px-5 py-5">
        <YouSaid>Plan my day around my meetings.</YouSaid>
        <div>
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <CheckCircle2 className="size-3.5 text-copper" />
            Checked your calendar, 6 open tasks and their due dates
          </div>
          <p className="mt-2.5 text-[13.5px] leading-[1.55] text-foreground">
            3 tasks fit around your 3 meetings today. The rest can wait until Thursday.
          </p>
          <div className="mt-3 divide-y divide-border overflow-hidden rounded-xl border border-border">
            {plan.map((p) => (
              <DayRow key={p.time} {...p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* How it works 2: tell Keil AI what changed */
function DayUpdateTell() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">12:30 pm</span>
      </div>
      <div className="space-y-3 px-5 py-5">
        <div className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 ${DAY_TONE.meeting}`}>
          <Video className="size-3.5 shrink-0 text-sky-500/80 dark:text-sky-300/80" />
          <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">Client call with Acme</span>
          <span className="text-[11.5px] text-muted-foreground">
            10:30 to <span className="line-through">12:00</span> 12:30
          </span>
        </div>
        <YouSaid>My client call ran 30 minutes over, and I need to review a proposal before 3.</YouSaid>
      </div>
      <div className="mx-5 mb-5 rounded-xl border border-border px-4 py-3 text-[13px] text-muted-foreground">
        Ask anything&hellip;
      </div>
    </div>
  );
}

/* How it works 3: the updated schedule, with what moved */
function DayReplanned() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Rest of today</span>
        <KeilAiTag label="Updated" />
      </div>
      <div className="divide-y divide-border">
        <DayRow time="1:00" title="Review the Acme proposal" kind="urgent" note={<StatusPill label="New" tone="review" />} />
        <DayRow time="3:00" title="Design review" kind="meeting" />
        <DayRow
          time="4:00"
          title="Write the blog draft"
          kind="task"
          note={<span className="text-[11px] text-muted-foreground">Moved from 12:00</span>}
        />
      </div>
      <div className="flex items-center gap-2.5 border-t border-border px-5 py-3 text-[12.5px] text-muted-foreground">
        <CalendarDays className="size-3.5 shrink-0" />
        <span className="min-w-0 flex-1 truncate">Update the roadmap moved to Wed 10</span>
      </div>
    </div>
  );
}

/* What you get 1 (wide panel, no chrome): the whole day, meetings and tasks together */
function DayTimeline() {
  const hours = ["9", "10", "11", "12", "1", "2", "3"];
  const blocks: { title: string; time: string; top: number; len: number; kind: DayKind }[] = [
    { title: "Team standup", time: "9:00", top: 0, len: 0.5, kind: "meeting" },
    { title: "Fix the mobile header", time: "9:30 to 10:30", top: 0.5, len: 1, kind: "task" },
    { title: "Client call with Acme", time: "10:30 to 12:00", top: 1.5, len: 1.5, kind: "meeting" },
    { title: "Write the blog draft", time: "12:00 to 1:00", top: 3, len: 1, kind: "task" },
    { title: "Update the roadmap", time: "2:00 to 3:00", top: 5, len: 1, kind: "task" },
    { title: "Design review", time: "3:00", top: 6, len: 0.5, kind: "meeting" },
  ];
  const H = 46; // px per hour
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <span className="font-display text-[15px] font-semibold text-foreground">Tue 9 June</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">3 meetings &middot; 3 tasks</span>
      </div>
      <div className="relative rounded-xl border border-border bg-card" style={{ height: H * 7 + 8 }}>
        {hours.map((h, i) => (
          <div key={h} className="absolute inset-x-0 flex items-center" style={{ top: 4 + i * H }}>
            <span className="w-10 shrink-0 pr-2 text-right text-[10.5px] text-muted-foreground">{h}</span>
            <span className="h-px flex-1 bg-border/70" />
          </div>
        ))}
        <div className="absolute inset-y-0 left-11 right-3">
          {blocks.map((b) => (
            <div
              key={b.title}
              className={`absolute inset-x-0 flex items-center gap-2 overflow-hidden rounded-md border px-2.5 ${DAY_TONE[b.kind]}`}
              style={{ top: 4 + b.top * H + 2, height: b.len * H - 4 }}
            >
              <span className={`h-3/5 w-1 shrink-0 rounded-full ${DAY_DOT[b.kind]}`} />
              <span className="truncate text-[12.5px] font-medium text-foreground">{b.title}</span>
              <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">{b.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* What you get 2: time set aside for focused work */
function FocusBlocks() {
  const rows = [
    { time: "9:30 to 10:30", title: "Fix the mobile header", len: "1h" },
    { time: "1:00 to 2:30", title: "Review the Acme proposal", len: "1h 30m" },
    { time: "4:00 to 5:00", title: "Write the blog draft", len: "1h" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Focus time</span>
        <span className="text-[11.5px] text-muted-foreground">3h 30m today</span>
      </div>
      <div className="space-y-2.5 px-4 py-4">
        {rows.map((r) => (
          <div key={r.time} className={`rounded-lg border px-3.5 py-2.5 ${DAY_TONE.task}`}>
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>{r.time}</span>
              <span>{r.len}</span>
            </div>
            <div className="mt-0.5 truncate text-[13px] font-medium text-foreground">{r.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* What you get 3: the day before and after the change */
function BeforeAfterDay() {
  const cols: { label: string; items: { title: string; kind: DayKind }[] }[] = [
    { label: "Before", items: [{ title: "Call", kind: "meeting" }, { title: "Blog draft", kind: "task" }, { title: "Roadmap", kind: "task" }] },
    { label: "After", items: [{ title: "Call", kind: "meeting" }, { title: "Proposal", kind: "urgent" }, { title: "Blog draft", kind: "task" }] },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">This afternoon</span>
        <KeilAiTag label="Revised" />
      </div>
      <div className="grid grid-cols-2 gap-3 px-4 py-4">
        {cols.map((c) => (
          <div key={c.label}>
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{c.label}</div>
            <div className="mt-2.5 space-y-2">
              {c.items.map((it) => (
                <div key={it.title} className={`truncate rounded-md border px-2.5 py-2 text-[12.5px] font-medium text-foreground ${DAY_TONE[it.kind]}`}>
                  {it.title}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* What you get 4 (wide panel, no chrome): the next task, with what comes after */
function NextTask() {
  return (
    <div className="w-full max-w-[520px]">
      <div className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Up next at 1:00 pm</div>
      <div className={`mt-2.5 rounded-xl border p-4 ${DAY_TONE.urgent}`}>
        <div className="flex items-center gap-2">
          <Flag className="size-4 shrink-0 text-amber-500/90 dark:text-amber-300/90" />
          <span className="min-w-0 flex-1 truncate font-display text-[16px] font-semibold text-foreground">Review the Acme proposal</span>
          <span className="text-[12px] text-muted-foreground">1h 30m</span>
        </div>
        <div className="mt-2 flex items-center gap-3 text-[12px] text-muted-foreground">
          <span>Due before 3:00</span>
          <span>&middot;</span>
          <span className="inline-flex items-center gap-1.5">
            <Face name="Shashi" className="size-4" />
            From Shashi
          </span>
        </div>
      </div>
      <div className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">After that</div>
      <div className="mt-2.5 divide-y divide-border rounded-xl border border-border bg-card">
        <DayRow time="3:00" title="Design review" kind="meeting" />
        <DayRow time="4:00" title="Write the blog draft" kind="task" />
      </div>
    </div>
  );
}

/* ---------- Meetings use case (Acme website kickoff, Tue 9 June). Static, no motion. ---------- */

const MEET_TITLE = "Acme website kickoff";

function MeetRecorder() {
  const bars = [0.5, 0.8, 0.6, 1, 0.7, 0.9, 0.55, 0.85, 1, 0.65, 0.75, 0.95, 0.6, 0.8, 0.5, 0.9];
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.3)]">
      <span className="size-2.5 rounded-full bg-red-500" />
      <span className="text-[13px] font-semibold tabular-nums text-foreground">24:19</span>
      <span className="flex h-5 items-center gap-[3px]">
        {bars.map((h, i) => (
          <span key={i} className="w-1 rounded-full bg-foreground/80" style={{ height: `${h * 100}%` }} />
        ))}
      </span>
    </div>
  );
}

function SummaryTag() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10.5px] font-medium text-violet-600 dark:text-violet-400">
      <Sparkles className="size-2.5" />
      AI Summary
    </span>
  );
}

function ApproveButtons({ done }: { done?: boolean }) {
  if (done)
    return (
      <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-copper">
        <CheckCircle2 className="size-3.5" />
        Approved
      </span>
    );
  return (
    <span className="flex shrink-0 gap-1.5">
      <span className="grid size-6 place-items-center rounded-md border border-border text-muted-foreground">
        <X className="size-3" />
      </span>
      <span className="grid size-6 place-items-center rounded-md bg-sky-500 text-white">
        <Check className="size-3" strokeWidth={2.6} />
      </span>
    </span>
  );
}

type MeetKind = "task" | "doc" | "crm" | "finance";
const MEET_KIND: Record<MeetKind, { label: string; Icon: React.ComponentType<{ className?: string }> }> = {
  task: { label: "Task", Icon: ListChecks },
  doc: { label: "Document", Icon: FileText },
  crm: { label: "CRM", Icon: Handshake },
  finance: { label: "Finance", Icon: CircleDollarSign },
};

function KindChip({ kind }: { kind: MeetKind }) {
  const { label, Icon } = MEET_KIND[kind];
  return (
    <span className="inline-flex w-[84px] shrink-0 items-center gap-1.5 rounded-md border border-border px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
      <Icon className="size-3" />
      {label}
    </span>
  );
}

/* Outcome 1: the decisions, in writing, with who said them */
function MeetDecisions() {
  const quotes: { who: Member; t: string; text: string }[] = [
    { who: "Harshit", t: "03:40", text: "I can take testing and fix the bugs." },
    { who: "Satyajit", t: "12:30", text: "Let\u2019s ship the first draft by Friday." },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="truncate text-[13.5px] font-semibold text-foreground">{MEET_TITLE}</span>
        <SummaryTag />
      </div>
      <p className="px-4 pt-3.5 text-[13px] leading-[1.55] text-muted-foreground">
        Scope is locked. Testing and the hero motion run in parallel, and the first draft ships on Friday.
      </p>
      <div className="mt-3 space-y-3 border-t border-border px-4 py-3.5">
        {quotes.map((q) => (
          <div key={q.t} className="flex gap-2.5">
            <Face name={q.who} className="size-6" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11.5px]">
                <span className="font-semibold text-foreground">{q.who}</span>
                <span className="font-mono text-muted-foreground">{q.t}</span>
              </div>
              <div className="mt-0.5 truncate text-[13px] text-foreground/90">{q.text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Outcome 2: the proposed follow-up, each with a suggested owner */
function MeetFollowUp() {
  const rows: { kind: MeetKind; title: string; who: Member }[] = [
    { kind: "task", title: "Test the site and fix the bugs", who: "Harshit" },
    { kind: "task", title: "Build the hero motion", who: "Shivansh" },
    { kind: "doc", title: "Acme website scope", who: "Shashi" },
    { kind: "task", title: "Ship the first draft", who: "Satyajit" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Proposed follow-up</span>
        <span className="rounded-full border border-copper/30 bg-copper/10 px-2 py-0.5 text-[10.5px] font-medium text-copper">4 items</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <KindChip kind={r.kind} />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.title}</span>
            <Face name={r.who} className="size-6" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Outcome 3: approved actions land in the right part of the workspace */
function MeetLanded() {
  const rows: { kind: MeetKind; title: string; where: string }[] = [
    { kind: "task", title: "Test the site and fix the bugs", where: "Development" },
    { kind: "doc", title: "Acme website scope", where: "Docs" },
    { kind: "crm", title: "Acme moved to Proposal", where: "CRM" },
    { kind: "finance", title: "Deposit invoice for Acme", where: "Finance" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Approved</span>
        <span className="text-[11.5px] text-muted-foreground">4 of 4</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => {
          const { Icon } = MEET_KIND[r.kind];
          return (
            <div key={r.title} className="flex items-center gap-3 px-4 py-3">
              <CheckCircle2 className="size-4 shrink-0 text-copper" />
              <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.title}</span>
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
                <Icon className="size-3" />
                {r.where}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* How it works 1: the meeting is set up, and will be recorded */
function MeetSetup() {
  const people: Member[] = ["Shashi", "Harshit", "Saanvi", "Shivansh", "Satyajit", "Shivang"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <CalendarDays className="size-4 text-muted-foreground" />
        <span className="text-[13.5px] font-semibold text-foreground">New meeting</span>
      </div>
      <div className="space-y-4 px-5 py-5">
        <div className="font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">{MEET_TITLE}</div>
        <div className="space-y-2.5 text-[13px]">
          <div className="flex items-center gap-3">
            <span className="w-24 text-muted-foreground">When</span>
            <span className="text-foreground">Tue 9 June, 11:00 to 11:30</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-24 text-muted-foreground">Participants</span>
            <span className="flex -space-x-1.5">
              {people.map((p) => (
                <Face key={p} name={p} className="size-6 ring-2 ring-card" />
              ))}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-24 text-muted-foreground">Recording</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-[11.5px] font-medium text-red-500">
              <span className="size-1.5 rounded-full bg-red-500" />
              Participants told
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* How it works 2: record in the room or from an online call */
function MeetRecord() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-1 border-b border-border p-2">
        <span className="flex-1 rounded-md border border-border bg-muted py-1.5 text-center text-[12.5px] font-medium text-foreground">In person</span>
        <span className="flex-1 py-1.5 text-center text-[12.5px] text-muted-foreground">Online call</span>
      </div>
      <div className="flex flex-col items-center gap-4 px-5 py-9">
        <MeetRecorder />
        <span className="text-[12.5px] text-muted-foreground">{MEET_TITLE} &middot; recording in the room</span>
      </div>
    </div>
  );
}

/* How it works 3: transcript and summary, side by side in tabs */
function MeetReview() {
  const lines: { who: Member; t: string; text: string }[] = [
    { who: "Shashi", t: "00:02", text: "Let\u2019s lock the scope for the Acme site today." },
    { who: "Harshit", t: "03:40", text: "I can take testing and fix the bugs from QA." },
    { who: "Shivansh", t: "08:15", text: "I\u2019ll do the motion work for the hero." },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-1 border-b border-border p-2">
        {["Transcript", "Summary", "Action items"].map((t, i) => (
          <span
            key={t}
            className={`flex-1 rounded-md py-1.5 text-center text-[12.5px] ${i === 0 ? "border border-border bg-muted font-medium text-foreground" : "text-muted-foreground"}`}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="space-y-4 px-5 py-5">
        {lines.map((l) => (
          <div key={l.t} className="flex gap-3">
            <Face name={l.who} className="size-7" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[12px]">
                <span className="font-semibold text-foreground">{l.who}</span>
                <span className="font-mono text-muted-foreground">{l.t}</span>
              </div>
              <div className="mt-0.5 text-[13.5px] text-foreground/90">{l.text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* How it works 4: approve the follow-up */
function MeetApprove() {
  const items: { title: string; who: Member; done?: boolean }[] = [
    { title: "Test the site and fix the bugs", who: "Harshit", done: true },
    { title: "Build the hero motion", who: "Shivansh", done: true },
    { title: "Ship the first draft", who: "Satyajit" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Identified action items</span>
        <span className="rounded-full border border-copper/30 bg-copper/10 px-2 py-0.5 text-[10.5px] font-medium text-copper">3 items</span>
      </div>
      <div className="space-y-2.5 p-4">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-3">
            <KindChip kind="task" />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{it.title}</span>
            <Face name={it.who} className="size-5" />
            <ApproveButtons done={it.done} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Showcase 1: the recorder running over an online call in the browser */
function MeetBrowserRecorder() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2 border-b border-border px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="ml-2 flex-1 truncate rounded-md bg-muted/70 px-2.5 py-1 font-mono text-[10.5px] text-muted-foreground">
          meet.google.com/acm-kick-off
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {(["Shashi", "Harshit", "Shivansh"] as Member[]).map((p) => (
          <div key={p} className="grid aspect-[4/3] place-items-center rounded-lg bg-muted/60">
            <Face name={p} className="size-9" />
          </div>
        ))}
      </div>
      <div className="flex justify-center pb-4 pt-2">
        <MeetRecorder />
      </div>
    </div>
  );
}

/* Showcase 2: summary on top, the transcript underneath */
function MeetSummaryTranscript() {
  const lines: { who: Member; t: string; text: string }[] = [
    { who: "Shashi", t: "00:02", text: "Let\u2019s lock the scope today." },
    { who: "Harshit", t: "03:40", text: "I can take testing." },
    { who: "Shivansh", t: "08:15", text: "I\u2019ll do the hero motion." },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="border-b border-border px-4 py-3.5">
        <SummaryTag />
        <p className="mt-2 text-[13px] leading-[1.5] text-foreground">Scope is locked. First draft ships on Friday.</p>
      </div>
      <div className="space-y-2.5 px-4 py-3.5">
        {lines.map((l) => (
          <div key={l.t} className="flex items-center gap-2.5 text-[12.5px]">
            <span className="w-10 shrink-0 font-mono text-[11px] text-muted-foreground">{l.t}</span>
            <Face name={l.who} className="size-5" />
            <span className="font-semibold text-foreground">{l.who}</span>
            <span className="truncate text-muted-foreground">{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Showcase 3: every kind of action, each waiting for approval */
function MeetActionKinds() {
  const rows: { kind: MeetKind; title: string }[] = [
    { kind: "task", title: "Ship the first draft" },
    { kind: "doc", title: "Acme website scope" },
    { kind: "crm", title: "Move Acme to Proposal" },
    { kind: "finance", title: "Deposit invoice for Acme" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Waiting for approval</span>
        <span className="text-[11.5px] text-muted-foreground">4</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <KindChip kind={r.kind} />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.title}</span>
            <ApproveButtons />
          </div>
        ))}
      </div>
    </div>
  );
}

/* What you get 1 (wide panel, no chrome): the transcript, filtered to one speaker */
function MeetRecordFilter() {
  const people: Member[] = ["Shashi", "Harshit", "Shivansh", "Satyajit"];
  const lines = [
    { t: "03:40", text: "I can take testing and fix the bugs from QA." },
    { t: "14:05", text: "I\u2019ll need the staging link by Wednesday." },
    { t: "21:50", text: "Bug list goes in the Development project." },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <span className="font-display text-[15px] font-semibold text-foreground">Transcript</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">{MEET_TITLE} &middot; 24 min</span>
      </div>
      <div className="flex flex-wrap gap-1.5 pb-3">
        {people.map((p) => (
          <span
            key={p}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[11.5px] ${p === "Harshit" ? "border-foreground/30 bg-muted font-medium text-foreground" : "border-border text-muted-foreground"}`}
          >
            <Face name={p} className="size-4" />
            {p}
          </span>
        ))}
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        {lines.map((l) => (
          <div key={l.t} className="flex gap-3 px-4 py-3">
            <span className="w-10 shrink-0 pt-0.5 font-mono text-[11px] text-muted-foreground">{l.t}</span>
            <span className="text-[13.5px] leading-[1.5] text-foreground">{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* What you get 2: approved tasks with their owners, in the project */
function MeetOwners() {
  const rows: { title: string; who: Member; due: string }[] = [
    { title: "Test the site and fix the bugs", who: "Harshit", due: "Thu 11" },
    { title: "Build the hero motion", who: "Shivansh", due: "Thu 11" },
    { title: "Ship the first draft", who: "Satyajit", due: "Fri 12" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <FolderKanban className="size-3.5 text-muted-foreground" />
        <span className="text-[13.5px] font-semibold text-foreground">Development</span>
        <span className="ml-auto text-[11px] text-muted-foreground">From the kickoff</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <StatusIcon state="todo" />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.title}</span>
            <Face name={r.who} className="size-6" />
            <span className="w-11 shrink-0 text-right text-[11px] text-muted-foreground">{r.due}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* What you get 3: where each approved update went */
function MeetPlaces() {
  const rows: { kind: MeetKind; place: string; title: string }[] = [
    { kind: "doc", place: "Docs", title: "Acme website scope" },
    { kind: "crm", place: "CRM", title: "Acme \u00b7 Proposal" },
    { kind: "finance", place: "Finance", title: "Deposit invoice" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="border-b border-border px-4 py-3 text-[13.5px] font-semibold text-foreground">Updated from the meeting</div>
      <div className="space-y-2.5 p-4">
        {rows.map((r) => {
          const { Icon } = MEET_KIND[r.kind];
          return (
            <div key={r.place} className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border bg-muted/60 text-muted-foreground">
                <Icon className="size-4" />
              </span>
              <div className="min-w-0">
                <div className="text-[11px] text-muted-foreground">{r.place}</div>
                <div className="truncate text-[13px] font-medium text-foreground">{r.title}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* What you get 4 (wide panel, no chrome): ask Keil AI about the meeting later */
function MeetAskLater() {
  return (
    <div className="w-full max-w-[520px] space-y-4">
      <div className="ml-auto max-w-[85%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
        What did we decide about the first draft in the Acme kickoff?
      </div>
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <KeilAiTag />
        </div>
        <p className="mt-2.5 text-[13.5px] leading-[1.55] text-foreground">
          The first draft ships on Fri 12 June. Satyajit owns it, and Harshit tests it before then.
        </p>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2 py-1 text-[11px] text-muted-foreground">
          <Mic className="size-3" />
          {MEET_TITLE} &middot; 12:30
        </div>
      </div>
    </div>
  );
}

/* ---------- Brainstorming use case (doc "Acme launch ideas"). Static, no motion. ---------- */

const BS_DOC = "Acme launch ideas";
// Same colour per person as the brainstorming hero.
const BS_COLOR: Partial<Record<Member, string>> = {
  Satyajit: "#38BDF8",
  Harshit: "#A78BFA",
  Shashi: "#FBBF24",
};

function BsDocHeader({ right }: { right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 border-b border-border px-4 py-3">
      <FileText className="size-3.5 shrink-0 text-sky-500" />
      <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-foreground">{BS_DOC}</span>
      {right}
    </div>
  );
}

/** An idea line with the colour bar and photo of whoever added it. */
function BsIdea({ who, text, ai }: { who?: Member; text: string; ai?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span
        className={`h-5 w-1 shrink-0 rounded-full ${ai ? "bg-orange-400/80" : ""}`}
        style={who ? { background: BS_COLOR[who] } : undefined}
      />
      <span className="min-w-0 flex-1 truncate text-[13.5px] text-foreground">{text}</span>
      {ai ? <KeilAiTag /> : who && <Face name={who} className="size-6" />}
    </div>
  );
}

function BsPeople() {
  return (
    <span className="flex -space-x-1.5">
      {(["Satyajit", "Harshit", "Shashi"] as Member[]).map((p) => (
        <Face key={p} name={p} className="size-6 ring-2 ring-card" />
      ))}
    </span>
  );
}

/* Outcome 1: everyone's ideas in one place, even at different times */
function BsTeamIdeas() {
  const rows: { who: Member; text: string; when: string }[] = [
    { who: "Shashi", text: "Launch thread on LinkedIn", when: "Mon" },
    { who: "Harshit", text: "Live demo on launch day", when: "Tue" },
    { who: "Satyajit", text: "Free month on the yearly plan", when: "Wed" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <BsDocHeader right={<BsPeople />} />
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.text} className="flex items-center gap-3 px-4 py-3">
            <span className="h-5 w-1 shrink-0 rounded-full" style={{ background: BS_COLOR[r.who] }} />
            <span className="min-w-0 flex-1 truncate text-[13.5px] text-foreground">{r.text}</span>
            <Face name={r.who} className="size-6" />
            <span className="w-8 shrink-0 text-right text-[11px] text-muted-foreground">{r.when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Outcome 2: AI that already knows the workspace notes */
function BsKnownNotes() {
  const sources = ["Q1 launch retro", "Pricing research", "Customer interviews"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="text-[11.5px] text-muted-foreground">Read 3 docs</span>
      </div>
      <div className="px-4 py-3.5">
        <p className="text-[13.5px] leading-[1.55] text-foreground">
          Your retro says referrals worked in the last launch. Try a referral link for each sign-up.
        </p>
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {sources.map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2 py-1 text-[11px] text-muted-foreground">
              <FileText className="size-3" />
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Outcome 3: the idea the team agreed to try */
function BsAgreed() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <BsDocHeader />
      <div className="px-4 py-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Decision</div>
        <div className="mt-2 flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-copper" />
          <span className="text-[14px] font-medium leading-[1.45] text-foreground">Try the referral link in launch week</span>
        </div>
        <div className="mt-4 flex items-center gap-2 text-[12px] text-muted-foreground">
          <span>Agreed by</span>
          <BsPeople />
        </div>
      </div>
    </div>
  );
}

/* How it works 1: the question, written down with its limits */
function BsQuestion() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <BsDocHeader right={<Face name="Satyajit" className="size-6" />} />
      <div className="px-6 py-6">
        <div className="font-display text-[22px] font-bold tracking-[-0.02em] text-foreground">{BS_DOC}</div>
        <div className="mt-5 text-[14px] font-semibold text-foreground">Question</div>
        <p className="mt-1 text-[13.5px] leading-[1.55] text-foreground/90">How do we get the first 100 sign-ups in launch week?</p>
        <div className="mt-4 text-[14px] font-semibold text-foreground">Limits</div>
        <ul className="mt-1.5 space-y-1.5 text-[13.5px] text-foreground/90">
          <li className="flex gap-2.5"><span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-foreground/60" />No paid ads</li>
          <li className="flex gap-2.5"><span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-foreground/60" />Two people for one week</li>
        </ul>
      </div>
    </div>
  );
}

/* How it works 2: teammates add ideas to the shared doc */
function BsCollect() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <BsDocHeader
        right={
          <span className="inline-flex items-center gap-2">
            <BsPeople />
            <span className="rounded-md border border-border px-2.5 py-1 text-[11.5px] font-medium text-foreground">Share</span>
          </span>
        }
      />
      <div className="px-2 py-1">
        <div className="px-4 pt-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Ideas</div>
        <BsIdea who="Shashi" text="Post a launch thread on LinkedIn" />
        <BsIdea who="Harshit" text="Run a live demo on launch day" />
        <BsIdea who="Satyajit" text="Offer a free month on the yearly plan" />
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="h-5 w-1 shrink-0 rounded-full" style={{ background: BS_COLOR.Harshit }} />
          <span className="text-[13.5px] text-foreground">Post in two founder groups</span>
          <span className="h-4 w-0.5" style={{ background: BS_COLOR.Harshit }} />
        </div>
      </div>
    </div>
  );
}

/* How it works 3: ask Keil AI for more options from workspace docs */
function BsExplore() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Keil AI</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">{BS_DOC}</span>
      </div>
      <div className="space-y-4 px-5 py-5">
        <div className="ml-auto max-w-[88%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
          Suggest two more ideas. Use our past launch notes.
        </div>
        <div>
          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <CheckCircle2 className="size-3.5 text-copper" />
            Read Q1 launch retro and Customer interviews
          </div>
          <div className="mt-3 space-y-2">
            {["Add a referral link for each sign-up", "Ask 10 past users for a short quote"].map((t) => (
              <div key={t} className="flex items-center gap-3 rounded-xl border border-orange-400/50 px-3.5 py-2.5">
                <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{t}</span>
                <span className="rounded-md bg-foreground px-2 py-0.5 text-[11px] font-semibold text-background">Add</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* How it works 4: the decision and next step, in the same doc */
function BsDecide() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <BsDocHeader right={<BsPeople />} />
      <div className="space-y-4 px-6 py-5">
        <div>
          <div className="text-[14px] font-semibold text-foreground">Decision</div>
          <div className="mt-2 flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-copper" />
            <span className="text-[13.5px] leading-[1.5] text-foreground">Try the referral link in launch week.</span>
          </div>
        </div>
        <div>
          <div className="text-[14px] font-semibold text-foreground">Next step</div>
          <div className="mt-2 flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-2.5">
            <StatusIcon state="todo" />
            <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">Build the referral link</span>
            <Face name="Harshit" className="size-5" />
            <span className="text-[11px] text-muted-foreground">Fri 12</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* What you get 1 (wide panel, no chrome): the shared list, one AI idea among the team's */
function BsIdeaList() {
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <span className="font-display text-[15px] font-semibold text-foreground">Ideas</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">5 ideas from 3 people and Keil AI</span>
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        <BsIdea who="Shashi" text="Post a launch thread on LinkedIn" />
        <BsIdea who="Harshit" text="Run a live demo on launch day" />
        <BsIdea ai text="Add a referral link for each sign-up" />
        <BsIdea who="Satyajit" text="Offer a free month on the yearly plan" />
      </div>
    </div>
  );
}

/* What you get 2: the notes behind an idea, kept next to it */
function BsReferences() {
  const refs = [
    { title: "Q1 launch retro", note: "Referrals brought the most sign-ups" },
    { title: "Customer interviews", note: "Users share tools with teammates" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="border-b border-border px-4 py-3">
        <div className="text-[11px] text-muted-foreground">Idea</div>
        <div className="mt-0.5 text-[13.5px] font-semibold text-foreground">Add a referral link for each sign-up</div>
      </div>
      <div className="space-y-2.5 p-4">
        {refs.map((r) => (
          <div key={r.title} className="flex items-start gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-3">
            <FileText className="mt-0.5 size-4 shrink-0 text-sky-500" />
            <div className="min-w-0">
              <div className="truncate text-[13px] font-medium text-foreground">{r.title}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{r.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* What you get 3: a shortlist, checked against the limits */
function BsShortlist() {
  const rows = [
    { idea: "Referral link", ads: true, team: true },
    { idea: "Live demo", ads: true, team: true },
    { idea: "Paid founder group", ads: false, team: true },
  ];
  const Mark = ({ ok }: { ok: boolean }) =>
    ok ? <Check className="mx-auto size-3.5 text-copper" strokeWidth={2.6} /> : <X className="mx-auto size-3.5 text-muted-foreground" />;
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="border-b border-border px-4 py-3 text-[13.5px] font-semibold text-foreground">Shortlist</div>
      <div className="grid grid-cols-[1fr_64px_64px] border-b border-border px-4 py-2 text-[11px] text-muted-foreground">
        <span>Idea</span>
        <span className="text-center">No ads</span>
        <span className="text-center">2 people</span>
      </div>
      {rows.map((r) => (
        <div key={r.idea} className="grid grid-cols-[1fr_64px_64px] items-center border-b border-border px-4 py-3 last:border-b-0">
          <span className="truncate text-[13px] font-medium text-foreground">{r.idea}</span>
          <Mark ok={r.ads} />
          <Mark ok={r.team} />
        </div>
      ))}
    </div>
  );
}

/* What you get 4 (wide panel, no chrome): the decision, the reason and the next step */
function BsDecisionRecord() {
  return (
    <div className="w-full max-w-[520px] rounded-xl border border-border bg-card px-5 py-5">
      <div className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
        <FileText className="size-3.5 text-sky-500" />
        {BS_DOC} &middot; Decided Fri 5 June
      </div>
      <div className="mt-4 space-y-3.5 text-[13.5px] leading-[1.5]">
        <div>
          <div className="font-semibold text-foreground">What we chose</div>
          <div className="mt-0.5 text-foreground/90">A referral link for each sign-up.</div>
        </div>
        <div>
          <div className="font-semibold text-foreground">Why</div>
          <div className="mt-0.5 text-foreground/90">It worked in the last launch and needs no ad spend.</div>
        </div>
        <div>
          <div className="font-semibold text-foreground">What we&rsquo;ll try next</div>
          <div className="mt-1.5 flex items-center gap-2.5">
            <StatusIcon state="todo" />
            <span className="text-foreground/90">Build the referral link</span>
            <Face name="Harshit" className="size-5" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- File management use case (Acme workspace). Static, no motion. ---------- */

type FileType = "ppt" | "mp4" | "pdf" | "xls" | "png" | "doc";
// Same soft tiles as the files hero.
const FILE_TYPE: Record<FileType, { label: string; tone: string }> = {
  ppt: { label: "PPT", tone: "bg-orange-300/15 text-orange-600 dark:text-orange-300" },
  mp4: { label: "MP4", tone: "bg-rose-300/15 text-rose-600 dark:text-rose-300" },
  pdf: { label: "PDF", tone: "bg-red-300/15 text-red-600 dark:text-red-300" },
  xls: { label: "XLS", tone: "bg-emerald-300/15 text-emerald-600 dark:text-emerald-300" },
  png: { label: "PNG", tone: "bg-sky-300/15 text-sky-600 dark:text-sky-300" },
  doc: { label: "DOC", tone: "bg-blue-300/15 text-blue-600 dark:text-blue-300" },
};

function FileTile({ type, className = "size-7" }: { type: FileType; className?: string }) {
  const t = FILE_TYPE[type];
  return (
    <span className={`grid shrink-0 place-items-center rounded-md text-[9.5px] font-bold tracking-[0.02em] ${t.tone} ${className}`}>{t.label}</span>
  );
}

function DriveMark({ className = "size-4" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/google-drive.svg" alt="" className={`${className} shrink-0 object-contain`} />;
}

function FileRow({ type, name, meta, drive }: { type: FileType; name: string; meta: string; drive?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      <FileTile type={type} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-medium text-foreground">{name}</div>
        <div className="truncate text-[11px] text-muted-foreground">{meta}</div>
      </div>
      {drive && <DriveMark className="size-3.5" />}
    </div>
  );
}

function FolderHeader({ path, right }: { path: string[]; right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-border px-4 py-3 text-[13px]">
      <FolderKanban className="size-3.5 shrink-0 text-muted-foreground" />
      {path.map((p, i) => (
        <React.Fragment key={p}>
          {i > 0 && <ChevronRight className="size-3 shrink-0 text-muted-foreground" />}
          <span className={i === path.length - 1 ? "truncate font-semibold text-foreground" : "shrink-0 text-muted-foreground"}>{p}</span>
        </React.Fragment>
      ))}
      <span className="ml-auto">{right}</span>
    </div>
  );
}

/** A slide-style preview: title bar, a heading and a few bars, no real content. */
function SlidePreview({ title, className = "" }: { title: string; className?: string }) {
  return (
    <div className={`aspect-[16/9] rounded-lg border border-border bg-background/80 p-4 ${className}`}>
      <div className="h-1.5 w-10 rounded-full bg-orange-400/70" />
      <div className="mt-3 font-display text-[15px] font-semibold leading-tight text-foreground">{title}</div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["Starter", "Team", "Business"].map((p) => (
          <div key={p} className="rounded-md border border-border px-2 py-1.5">
            <div className="text-[10px] text-muted-foreground">{p}</div>
            <div className="mt-1 h-1.5 w-8 rounded-full bg-muted-foreground/30" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Outcome 1: a predictable place for the brief, research and deck */
function FmKnowWhere() {
  const folders = [
    { name: "Research", count: "8 files" },
    { name: "Brief", count: "3 files" },
    { name: "Decks", count: "5 files" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <FolderHeader path={["Files", "Acme launch"]} />
      <div className="divide-y divide-border">
        {folders.map((f) => (
          <div key={f.name} className="flex items-center gap-3 px-4 py-3">
            <FolderKanban className="size-4 shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{f.name}</span>
            <span className="text-[11.5px] text-muted-foreground">{f.count}</span>
          </div>
        ))}
        <FileRow type="ppt" name="Acme pitch v3.pptx" meta="Latest deck · Shashi" />
      </div>
    </div>
  );
}

/* Outcome 2: Drive files linked next to new work, no second copy */
function FmDriveLinked() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <FolderHeader path={["Files", "Sales"]} right={<DriveMark />} />
      <div className="divide-y divide-border">
        <FileRow type="xls" name="Q2 budget.xlsx" meta="Linked from Google Drive" drive />
        <FileRow type="doc" name="Acme contract.docx" meta="Linked from Google Drive" drive />
        <FileRow type="ppt" name="Acme pitch v3.pptx" meta="Uploaded · 4.2 MB" />
      </div>
      <div className="px-4 py-3 text-[11.5px] text-muted-foreground">Linked files stay in Drive. No extra copy.</div>
    </div>
  );
}

/* Outcome 3: open a preview without downloading */
function FmPreviewInline() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <FileTile type="ppt" className="size-6" />
        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">Acme pitch v3.pptx</span>
        <span className="text-[11px] text-muted-foreground">Slide 4 of 12</span>
      </div>
      <div className="p-4">
        <SlidePreview title="Pricing" />
      </div>
    </div>
  );
}

/* How it works 1: make folders for a project or topic */
function FmOrganize() {
  const rows = [
    { name: "Customer research", open: true },
    { name: "Product docs" },
    { name: "Launch materials" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Files</span>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1 text-[11.5px] font-semibold text-background">
          <Plus className="size-3" strokeWidth={2.6} />
          New folder
        </span>
      </div>
      <div className="space-y-1 p-3">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-3 rounded-lg px-3 py-2.5">
            <FolderKanban className="size-4 shrink-0 text-muted-foreground" />
            <span className="text-[13.5px] font-medium text-foreground">{r.name}</span>
          </div>
        ))}
        <div className="flex items-center gap-3 rounded-lg border border-foreground/30 bg-background/60 px-3 py-2.5">
          <FolderKanban className="size-4 shrink-0 text-muted-foreground" />
          <span className="text-[13.5px] text-foreground">Acme launch</span>
          <span className="h-4 w-0.5 bg-foreground" />
        </div>
      </div>
    </div>
  );
}

/* How it works 2: connect Drive and pick the files to link */
function FmLinkDrive() {
  const picks = [
    { type: "xls" as FileType, name: "Q2 budget.xlsx", on: true },
    { type: "doc" as FileType, name: "Acme contract.docx", on: true },
    { type: "pdf" as FileType, name: "Old proposal.pdf", on: false },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-5 py-3">
        <DriveMark className="size-5" />
        <span className="text-[13.5px] font-semibold text-foreground">Google Drive</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-copper" />
          Connected
        </span>
      </div>
      <div className="divide-y divide-border">
        {picks.map((p) => (
          <div key={p.name} className="flex items-center gap-3 px-5 py-3">
            <span
              className={`grid size-4 shrink-0 place-items-center rounded border ${p.on ? "border-sky-500 bg-sky-500 text-white" : "border-border"}`}
            >
              {p.on && <Check className="size-3" strokeWidth={3} />}
            </span>
            <FileTile type={p.type} />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{p.name}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-border px-5 py-3">
        <span className="text-[11.5px] text-muted-foreground">Originals stay in Drive</span>
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Link 2 files</span>
      </div>
    </div>
  );
}

/* How it works 3: upload the rest */
function FmUpload() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <FolderHeader path={["Files", "Acme launch"]} />
      <div className="m-4 grid place-items-center gap-1.5 rounded-xl border border-dashed border-border py-6 text-center">
        <ArrowUp className="size-5 text-muted-foreground" />
        <span className="text-[13px] font-medium text-foreground">Drop files to upload</span>
        <span className="text-[11.5px] text-muted-foreground">Documents, PDFs, presentations and images</span>
      </div>
      <div className="divide-y divide-border border-t border-border">
        <FileRow type="pdf" name="Brand guidelines.pdf" meta="Uploaded · 2.1 MB" />
        <FileRow type="png" name="Homepage mock.png" meta="Uploaded · 860 KB" />
      </div>
    </div>
  );
}

/* How it works 4: open a file from its folder and preview it */
function FmPreviewStep() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[500px]`}>
      <FolderHeader path={["Files", "Sales", "Acme pitch v3.pptx"]} />
      <div className="flex gap-3 p-4">
        <div className="flex w-16 shrink-0 flex-col gap-2">
          {[3, 4, 5].map((n) => (
            <div key={n} className={`aspect-[16/9] rounded border ${n === 4 ? "border-orange-400/70" : "border-border"} bg-background/80`} />
          ))}
        </div>
        <SlidePreview title="Pricing" className="flex-1" />
      </div>
    </div>
  );
}

/* Showcase 1: uploads and KeilHQ docs together in one folder */
function FmMixedFolder() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <FolderHeader path={["Files", "Acme launch"]} />
      <div className="divide-y divide-border">
        <div className="flex items-center gap-3 px-4 py-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
            <FileText className="size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-foreground">Acme launch ideas</div>
            <div className="text-[11px] text-muted-foreground">KeilHQ doc</div>
          </div>
        </div>
        <FileRow type="pdf" name="Brand guidelines.pdf" meta="Uploaded" />
        <FileRow type="mp4" name="Launch teaser.mp4" meta="Uploaded" />
      </div>
    </div>
  );
}

/* Showcase 2: a Drive link opens the original */
function FmDriveOriginal() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <FolderHeader path={["Files", "Finance"]} />
      <div className="p-4">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-3">
          <FileTile type="xls" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-medium text-foreground">Q2 budget.xlsx</div>
            <div className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <DriveMark className="size-3" />
              Google Drive
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground">
            <Link2 className="size-3" />
            Open original
          </span>
        </div>
      </div>
    </div>
  );
}

/* Showcase 3: preview a PDF in the workspace */
function FmPdfPreview() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <FileTile type="pdf" className="size-6" />
        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">Brand guidelines.pdf</span>
        <span className="text-[11px] text-muted-foreground">Page 2</span>
      </div>
      <div className="p-4">
        <div className="rounded-lg border border-border bg-background/80 p-4">
          <div className="font-display text-[15px] font-semibold text-foreground">Colours</div>
          <div className="mt-3 flex gap-2">
            {["bg-[#2B6F6A]", "bg-[#31425E]", "bg-[#F7F4EE]", "bg-[#171514]"].map((c) => (
              <span key={c} className={`size-9 rounded-md border border-border ${c}`} />
            ))}
          </div>
          <div className="mt-3 space-y-1.5">
            <div className="h-1.5 w-4/5 rounded-full bg-muted-foreground/25" />
            <div className="h-1.5 w-3/5 rounded-full bg-muted-foreground/25" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* What you get 1 (wide panel, no chrome): a folder tree from research to the final deck */
function FmTree() {
  const tree: { name: string; files: { type: FileType; name: string }[] }[] = [
    { name: "Research", files: [{ type: "pdf", name: "Customer interviews.pdf" }] },
    { name: "Design", files: [{ type: "png", name: "Homepage mock.png" }, { type: "pdf", name: "Brand guidelines.pdf" }] },
    { name: "Decks", files: [{ type: "ppt", name: "Acme pitch v3.pptx" }] },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <FolderKanban className="size-4 text-muted-foreground" />
        <span className="font-display text-[15px] font-semibold text-foreground">Acme launch</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">3 folders &middot; 4 files</span>
      </div>
      <div className="rounded-xl border border-border bg-card py-2">
        {tree.map((f) => (
          <div key={f.name}>
            <div className="flex items-center gap-2 px-4 py-2 text-[13px] font-semibold text-foreground">
              <ChevronDown className="size-3.5 text-muted-foreground" />
              <FolderKanban className="size-4 text-muted-foreground" />
              {f.name}
            </div>
            {f.files.map((x) => (
              <div key={x.name} className="ml-10 flex items-center gap-2.5 py-1.5 pr-4">
                <FileTile type={x.type} className="size-6" />
                <span className="truncate text-[13px] text-foreground">{x.name}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* What you get 2: back to the source file in Drive */
function FmDriveSources() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <DriveMark />
        <span className="text-[13.5px] font-semibold text-foreground">From Google Drive</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">3 linked</span>
      </div>
      <div className="divide-y divide-border">
        <FileRow type="xls" name="Q2 budget.xlsx" meta="Finance" drive />
        <FileRow type="doc" name="Acme contract.docx" meta="Sales" drive />
        <FileRow type="ppt" name="Board update.pptx" meta="Decks" drive />
      </div>
    </div>
  );
}

/* What you get 3: uploads sitting beside the team's notes */
function FmBesideDocs() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <FolderHeader path={["Files", "Design"]} />
      <div className="grid grid-cols-2 gap-2.5 p-4">
        {[
          { type: "png" as FileType, name: "Homepage mock.png" },
          { type: "pdf" as FileType, name: "Brand guidelines.pdf" },
        ].map((f) => (
          <div key={f.name} className="rounded-xl border border-border bg-background/60 p-3">
            <FileTile type={f.type} className="size-8" />
            <div className="mt-2.5 truncate text-[12.5px] font-medium text-foreground">{f.name}</div>
          </div>
        ))}
        <div className="col-span-2 flex items-center gap-2.5 rounded-xl border border-border bg-background/60 px-3 py-2.5">
          <FileText className="size-4 shrink-0 text-sky-500" />
          <span className="truncate text-[12.5px] font-medium text-foreground">Design review notes</span>
          <span className="ml-auto text-[11px] text-muted-foreground">KeilHQ doc</span>
        </div>
      </div>
    </div>
  );
}

/* What you get 4 (wide panel, no chrome): a quick look inside a file */
function FmQuickLook() {
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2.5 pb-3">
        <FileTile type="ppt" className="size-6" />
        <span className="min-w-0 flex-1 truncate font-display text-[15px] font-semibold text-foreground">Acme pitch v3.pptx</span>
        <span className="text-[11.5px] text-muted-foreground">Preview &middot; Slide 4 of 12</span>
      </div>
      <SlidePreview title="Pricing for small teams" />
    </div>
  );
}

/* ---------- Email accounts use case. Matches the Mailbox hero. Static, no motion. ---------- */

type MailAcct = "google" | "zoho" | "imap";
const MAIL_ACCT: Record<MailAcct, { label: string; address: string }> = {
  google: { label: "Google", address: "satyajit@gmail.com" },
  zoho: { label: "Zoho", address: "satyajit@keilhq.in" },
  imap: { label: "Other", address: "hello@acme.studio" },
};

function AcctMark({ acct, className = "size-3.5" }: { acct: MailAcct; className?: string }) {
  if (acct === "imap") return <Mail className={`${className} shrink-0 text-muted-foreground`} />;
  const src = acct === "google" ? "/integrations/gmail.png" : "/integrations/zoho-mail.png";
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className={`${className} shrink-0 object-contain`} />;
}

/** The All / Google / Zoho switch from the Mailbox header. */
function AcctSwitch({ active, accts = ["google", "zoho"] }: { active: "all" | MailAcct; accts?: MailAcct[] }) {
  const items: ("all" | MailAcct)[] = ["all", ...accts];
  return (
    <span className="flex items-center gap-0.5 rounded-lg border border-border bg-background/60 p-0.5">
      {items.map((a) => (
        <span
          key={a}
          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] ${a === active ? "border border-border bg-muted font-medium text-foreground" : "border border-transparent text-muted-foreground"}`}
        >
          {a === "all" ? <Mail className="size-3" /> : <AcctMark acct={a} className="size-3" />}
          {a === "all" ? "All" : MAIL_ACCT[a].label}
        </span>
      ))}
    </span>
  );
}

function MailRow({ from, subject, date, acct }: { from: string; subject: string; date: string; acct?: MailAcct }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      {acct && <AcctMark acct={acct} />}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[12.5px] text-muted-foreground">{from}</span>
          <span className="shrink-0 text-[11px] text-muted-foreground">{date}</span>
        </div>
        <div className="truncate text-[13px] text-foreground">{subject}</div>
      </div>
    </div>
  );
}

function InboxHeader({ right }: { right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
      <Mail className="size-3.5 text-rose-500" />
      <span className="text-[13.5px] font-semibold text-foreground">Inbox</span>
      <span className="ml-auto">{right}</span>
    </div>
  );
}

/* Outcome 1: every connected account in one inbox */
function MailCombined() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <InboxHeader right={<AcctSwitch active="all" />} />
      <div className="divide-y divide-border">
        <MailRow acct="zoho" from="john.martin" subject="Saw you on our pricing page" date="Dec 8" />
        <MailRow acct="google" from="satyajit" subject="Fwd: Startups grant programme" date="Dec 5" />
        <MailRow acct="imap" from="maya@acme.studio" subject="Homepage feedback" date="Dec 4" />
      </div>
    </div>
  );
}

/* Outcome 2: one account on its own */
function MailOneAccount() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <InboxHeader right={<AcctSwitch active="zoho" />} />
      <div className="flex items-center gap-2 border-b border-border bg-background/60 px-4 py-2 text-[11.5px] text-muted-foreground">
        <AcctMark acct="zoho" className="size-3" />
        Only {MAIL_ACCT.zoho.address}
      </div>
      <div className="divide-y divide-border">
        <MailRow from="john.martin" subject="Saw you on our pricing page" date="Dec 8" />
        <MailRow from="aman" subject="Next growth milestones" date="Dec 3" />
        <MailRow from="presales" subject="Your trial is ending" date="Nov 25" />
      </div>
    </div>
  );
}

/* Outcome 3: a client email, with the project it belongs to one click away */
function MailBesideWork() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
          <AcctMark acct="imap" className="size-3" />
          maya@acme.studio &middot; Dec 4
        </div>
        <div className="mt-1 text-[13.5px] font-semibold text-foreground">Homepage feedback</div>
        <p className="mt-1.5 text-[12.5px] leading-[1.5] text-muted-foreground">
          The new hero looks great. Can we make the pricing link easier to find?
        </p>
      </div>
      <div className="px-4 py-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Same workspace</div>
        <div className="mt-2.5 space-y-2">
          <div className="flex items-center gap-2.5 text-[13px] text-foreground">
            <FolderKanban className="size-3.5 shrink-0 text-muted-foreground" />
            <span className="truncate">Acme website</span>
            <span className="ml-auto text-[11px] text-muted-foreground">Project</span>
          </div>
          <div className="flex items-center gap-2.5 text-[13px] text-foreground">
            <StatusIcon state="doing" />
            <span className="truncate">Fix the mobile header</span>
            <span className="ml-auto text-[11px] text-muted-foreground">Task</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* How it works 1: connect Gmail, Zoho, or any other email over IMAP */
function MailConnect() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Email accounts</span>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1 text-[11.5px] font-semibold text-background">
          <Plus className="size-3" strokeWidth={2.6} />
          Add account
        </span>
      </div>
      <div className="divide-y divide-border">
        {(["google", "zoho"] as MailAcct[]).map((a) => (
          <div key={a} className="flex items-center gap-3 px-5 py-3">
            <span className="grid size-8 place-items-center rounded-lg border border-border bg-white">
              <AcctMark acct={a} className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-foreground">{a === "google" ? "Gmail" : "Zoho Mail"}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{MAIL_ACCT[a].address}</div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-copper" />
              Connected
            </span>
          </div>
        ))}
        {/* Any other provider */}
        <div className="px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-lg border border-border bg-muted/60">
              <Mail className="size-4 text-muted-foreground" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-foreground">Other email</div>
              <div className="text-[11.5px] text-muted-foreground">Any provider, using IMAP</div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-[1fr_72px] gap-2">
            {[
              ["Email", MAIL_ACCT.imap.address],
              ["Port", "993"],
              ["IMAP server", "imap.acme.studio"],
            ].map(([k, v], i) => (
              <div key={k} className={`rounded-lg border border-border bg-background/60 px-3 py-1.5 ${i === 2 ? "col-span-2" : ""}`}>
                <div className="text-[10px] text-muted-foreground">{k}</div>
                <div className="truncate text-[12.5px] text-foreground">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* How it works 2: the combined inbox across all three */
function MailTogether() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[500px]`}>
      <InboxHeader right={<AcctSwitch active="all" accts={["google", "zoho", "imap"]} />} />
      <div className="px-4 pt-2.5 text-[11px] font-medium text-muted-foreground">Last 7 days</div>
      <div className="divide-y divide-border">
        <MailRow acct="zoho" from="john.martin" subject="Saw you on our pricing page" date="Dec 8" />
        <MailRow acct="google" from="no-reply" subject="Adhyyan shared a document with you" date="Dec 7" />
        <MailRow acct="imap" from="maya@acme.studio" subject="Homepage feedback" date="Dec 4" />
        <MailRow acct="google" from="aman" subject="Fundraising readiness support" date="Dec 3" />
      </div>
    </div>
  );
}

/* How it works 3: pick one account from the sidebar */
function MailSwitch() {
  const accts: MailAcct[] = ["google", "zoho", "imap"];
  return (
    <div className={`${SC_CARD} mx-auto flex max-w-[500px]`}>
      <div className="w-[150px] shrink-0 border-r border-border p-2.5">
        <div className="px-2 pb-1.5 text-[10.5px] font-medium text-muted-foreground">Accounts</div>
        {accts.map((a) => (
          <div
            key={a}
            className={`flex items-center gap-2 rounded-md px-2 py-2 text-[12px] ${a === "imap" ? "bg-muted font-medium text-foreground" : "text-muted-foreground"}`}
          >
            <AcctMark acct={a} className="size-3.5" />
            <span className="truncate">{MAIL_ACCT[a].address}</span>
          </div>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <AcctMark acct="imap" />
          <span className="truncate text-[13px] font-semibold text-foreground">{MAIL_ACCT.imap.address}</span>
        </div>
        <div className="divide-y divide-border">
          <MailRow from="maya" subject="Homepage feedback" date="Dec 4" />
          <MailRow from="ravi" subject="Invoice for November" date="Dec 1" />
          <MailRow from="maya" subject="Kickoff notes" date="Nov 28" />
        </div>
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
  // Engineer and agent tracking: a merged pull request marks its task done.
  "pr-merge-done": PrMergeDone,
  // How it works, step 1: GitHub, KeilHQ and coding agents connected.
  "ea-step-1": ConnectSources,
  "ea-step-2": AgentTerminal,
  "ea-step-3": AgentTimeline,
  "ea-step-4": MergeSummary,
  // "What you get" cards for the engineer and agent tracking page (FeatureBentoGrid).
  "ea-out-1": AgentDescription,
  "ea-out-2": GithubContext,
  "ea-out-3": ShippedList,
  "ea-out-4": AutoStatusList,
  // Roadmap planning page.
  "rm-hl-1": SuggestedOrder,
  "rm-hl-2": TeamLoad,
  "rm-hl-3": AgreedPlan,
  "rm-step-1": RoadmapShare,
  "rm-step-2": RoadmapDraft,
  "rm-step-3": RoadmapReview,
  "rm-sc-1": TaskBreakdown,
  "rm-sc-2": OwnerSuggestions,
  "rm-sc-3": ProposedSlot,
  "rm-out-1": PriorityGroups,
  "rm-out-2": SuggestedOwners,
  "rm-out-3": ProposedDates,
  "rm-out-4": PlanEdits,
  // Daily scheduling page (static).
  "ds-hl-1": DayAgenda,
  "ds-hl-2": DayChanged,
  "ds-hl-3": FitsToday,
  "ds-step-1": DayPlanAsk,
  "ds-step-2": DayUpdateTell,
  "ds-step-3": DayReplanned,
  "ds-out-1": DayTimeline,
  "ds-out-2": FocusBlocks,
  "ds-out-3": BeforeAfterDay,
  "ds-out-4": NextTask,
  // Meetings page (static).
  "mc-hl-1": MeetDecisions,
  "mc-hl-2": MeetFollowUp,
  "mc-hl-3": MeetLanded,
  "mc-step-1": MeetSetup,
  "mc-step-2": MeetRecord,
  "mc-step-3": MeetReview,
  "mc-step-4": MeetApprove,
  "mc-sc-1": MeetBrowserRecorder,
  "mc-sc-2": MeetSummaryTranscript,
  "mc-sc-3": MeetActionKinds,
  "mc-out-1": MeetRecordFilter,
  "mc-out-2": MeetOwners,
  "mc-out-3": MeetPlaces,
  "mc-out-4": MeetAskLater,
  // Brainstorming page (static).
  "bs-hl-1": BsTeamIdeas,
  "bs-hl-2": BsKnownNotes,
  "bs-hl-3": BsAgreed,
  "bs-step-1": BsQuestion,
  "bs-step-2": BsCollect,
  "bs-step-3": BsExplore,
  "bs-step-4": BsDecide,
  "bs-out-1": BsIdeaList,
  "bs-out-2": BsReferences,
  "bs-out-3": BsShortlist,
  "bs-out-4": BsDecisionRecord,
  // File management page (static).
  "fm-hl-1": FmKnowWhere,
  "fm-hl-2": FmDriveLinked,
  "fm-hl-3": FmPreviewInline,
  "fm-step-1": FmOrganize,
  "fm-step-2": FmLinkDrive,
  "fm-step-3": FmUpload,
  "fm-step-4": FmPreviewStep,
  "fm-sc-1": FmMixedFolder,
  "fm-sc-2": FmDriveOriginal,
  "fm-sc-3": FmPdfPreview,
  "fm-out-1": FmTree,
  "fm-out-2": FmDriveSources,
  "fm-out-3": FmBesideDocs,
  "fm-out-4": FmQuickLook,
  // Email accounts page (static).
  "mail-accounts-hl-1": MailCombined,
  "mail-accounts-hl-2": MailOneAccount,
  "mail-accounts-hl-3": MailBesideWork,
  "mail-accounts-step-1": MailConnect,
  "mail-accounts-step-2": MailTogether,
  "mail-accounts-step-3": MailSwitch,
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
