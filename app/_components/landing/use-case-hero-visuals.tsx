import React from "react";
import {
  ArrowUp,
  Bell,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flag,
  Video,
  ListChecks,
  X,
  Users,
  Calendar,
  CircleDot,
  FileText,
  FolderKanban,
  GitPullRequest,
  Headphones,
  House,
  Landmark,
  LayoutGrid,
  Mail,
  MessageSquare,
  Mic,
  MoreVertical,
  PanelLeft,
  Plus,
  Search,
  Settings,
  SlidersHorizontal,
  Smile,
  SquarePen,
  Table2,
  Sparkles,
} from "lucide-react";

/**
 * Faux UI heroes for /use-cases/[slug]. A use case opts in with `heroVisual`.
 *
 * Each hero is drawn on a 1280 x 720 canvas (16:9, the same ratio as the PNG
 * mockups). `--spacing` is set from the container width, so every Tailwind
 * spacing and size utility (p-4, w-60, size-8) scales with the frame, like an
 * image would. Text sizes use the T map below for the same reason.
 */

// Text sizes in canvas px, scaled with the frame.
const T = {
  10: "text-[length:calc(var(--spacing)*2.5)]",
  11: "text-[length:calc(var(--spacing)*2.75)]",
  12: "text-[length:calc(var(--spacing)*3)]",
  13: "text-[length:calc(var(--spacing)*3.25)]",
  14: "text-[length:calc(var(--spacing)*3.5)]",
  15: "text-[length:calc(var(--spacing)*3.75)]",
  16: "text-[length:calc(var(--spacing)*4)]",
} as const;

const R = {
  md: "rounded-[calc(var(--spacing)*2)]",
  lg: "rounded-[calc(var(--spacing)*3)]",
  xl: "rounded-[calc(var(--spacing)*4)]",
} as const;

function HeroCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div className="@container w-full aspect-[16/9] overflow-hidden">
      <div
        className="flex h-full w-full bg-background text-foreground select-none"
        style={{ "--spacing": "calc(100cqw / 320)" } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

function GithubLogo({ className = "size-4" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/github.svg" alt="" className={`${className} shrink-0 object-contain dark:invert`} />;
}

/* Task status ring, as in the app's task list */
function Ring({ state }: { state: "doing" | "todo" }) {
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden>
      <circle cx="8" cy="8" r="6.5" fill="none" strokeWidth="1.5" className={state === "doing" ? "stroke-sky-500" : "stroke-muted-foreground/60"} strokeDasharray={state === "todo" ? "2.2 2.2" : undefined} />
      {state === "doing" && <path d="M8 3.5a4.5 4.5 0 0 1 0 9z" className="fill-sky-500" />}
    </svg>
  );
}

function Pill({ label, tone }: { label: string; tone: "open" | "review" | "draft" | "done" }) {
  const tones = {
    open: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
    review: "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400",
    draft: "border-border bg-muted text-muted-foreground",
    done: "border-copper/30 bg-copper/10 text-copper",
  };
  return (
    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 font-medium ${T[11]} ${tones[tone]}`}>
      {label}
    </span>
  );
}

/* ---------- Engineer and AI agent tracking: task Activity tab ---------- */

const EA_TASK = "Fix checkout timeout on slow networks";

const EA_SIDEBAR: { section: string; open: boolean; tasks: { title: string; state: "doing" | "todo"; selected?: boolean }[] }[] = [
  { section: "Needs attention", open: true, tasks: [{ title: "Checkout fails after 30 seconds", state: "todo" }] },
  {
    section: "Unscheduled",
    open: true,
    tasks: [
      { title: "Add OAuth login", state: "doing" },
      { title: EA_TASK, state: "doing", selected: true },
      { title: "Move docs search to the new index", state: "todo" },
    ],
  },
  { section: "Recently completed", open: false, tasks: [] },
];

const EA_SUMMARY =
  "Shashi reported checkout failing after 30 seconds. Harshit\u2019s fix in #128 is in review. Shivang\u2019s agent added a retry and opened #134 with tests for the timeout case.";

type FeedItem = {
  who: string;
  photo: string;
  via: "GitHub" | "agent";
  time: string;
  text: string;
  ref?: { kind: "issue" | "pr"; title: string; meta: string; pill: string; tone: "open" | "review" | "draft" | "done" };
};

const EA_FEED: FeedItem[] = [
  {
    who: "Shashi",
    photo: "/team/shashi.png",
    via: "GitHub",
    time: "2 days ago",
    text: "Opened an issue from the checkout error logs.",
    ref: { kind: "issue", title: "Checkout fails after 30 seconds", meta: "#131 \u00b7 keilhq/web", pill: "Open", tone: "open" },
  },
  {
    who: "Harshit",
    photo: "/team/harshit.jpg",
    via: "GitHub",
    time: "Yesterday",
    text: "Opened a pull request and linked it to this task.",
    ref: { kind: "pr", title: "Retry slow payment calls", meta: "#128 \u00b7 harshit/checkout-retry", pill: "In review", tone: "review" },
  },
  {
    who: "Shivang",
    photo: "/team/shivang.jpg",
    via: "agent",
    time: "2 hours ago",
    text: "Added a retry with backoff to the payment call. Left: tests for the timeout case and a note in the docs.",
  },
  {
    who: "Shivang",
    photo: "/team/shivang.jpg",
    via: "GitHub",
    time: "12 min ago",
    text: "Opened a draft pull request with the timeout tests.",
    ref: { kind: "pr", title: "Add tests for the checkout timeout", meta: "#134 \u00b7 shivang/timeout-tests", pill: "Draft", tone: "draft" },
  },
];

function EaRail({ active = 2 }: { active?: number } = {}) {
  const top = [LayoutGrid, Mail, FolderKanban, FileText, Table2, Landmark, Bell, MessageSquare];
  return (
    <div className="flex w-16 shrink-0 flex-col items-center border-r border-border bg-card py-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/keilhq.svg" alt="" className="size-7 dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/keilhq-white.svg" alt="" className="hidden size-7 dark:block" />
      <div className="mt-6 flex flex-col items-center gap-2">
        {top.map((I, i) => (
          <span
            key={i}
            className={`grid size-10 place-items-center ${R.lg} ${i === active ? "border border-border bg-muted text-foreground" : "text-muted-foreground"}`}
          >
            <I className="size-4.5" strokeWidth={1.6} />
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-col items-center gap-3 text-muted-foreground">
        <Mic className="size-4.5" strokeWidth={1.6} />
        <Headphones className="size-4.5" strokeWidth={1.6} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/team/satyajit.jpg" alt="" className="mt-2 size-9 rounded-full object-cover" />
      </div>
    </div>
  );
}

function EaSidebar() {
  return (
    <div className="flex w-[calc(var(--spacing)*66)] shrink-0 flex-col border-r border-border bg-card">
      <div className="flex items-center gap-2 px-4 pt-4">
        <span className={`inline-flex items-center gap-2 border border-border bg-muted px-3 py-2 font-semibold ${R.lg} ${T[14]}`}>
          <House className="size-4" strokeWidth={1.8} />
          Projects
        </span>
        <span className="ml-auto flex items-center gap-4 text-muted-foreground">
          <Search className="size-4" strokeWidth={1.8} />
          <SquarePen className="size-4" strokeWidth={1.8} />
          <PanelLeft className="size-4" strokeWidth={1.8} />
        </span>
      </div>
      <div className="mt-6 flex flex-col gap-5 px-3">
        {EA_SIDEBAR.map((s) => (
          <div key={s.section}>
            <div className={`flex items-center gap-1.5 px-1 font-semibold uppercase tracking-[0.08em] text-muted-foreground ${T[11]}`}>
              {s.open ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
              {s.section}
            </div>
            <div className="mt-2 flex flex-col gap-0.5">
              {s.tasks.map((t) => (
                <div
                  key={t.title}
                  className={`flex items-center gap-2.5 px-2.5 py-2 ${R.md} ${t.selected ? "border-l-2 border-sky-500 bg-sky-500/10" : "border-l-2 border-transparent"}`}
                >
                  <Ring state={t.state} />
                  <span className={`truncate font-medium ${T[13]} ${t.selected ? "text-sky-700 dark:text-sky-300" : "text-foreground"}`}>
                    {t.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-2.5 border-t border-border px-4 py-3.5 text-muted-foreground">
        <FolderKanban className="size-4" strokeWidth={1.8} />
        <span className={`font-semibold text-foreground ${T[13]}`}>Development</span>
        <span className="ml-auto flex items-center gap-3">
          <SlidersHorizontal className="size-3.5" strokeWidth={1.8} />
          <CalendarClock className="size-3.5" strokeWidth={1.8} />
          <Settings className="size-3.5" strokeWidth={1.8} />
        </span>
      </div>
    </div>
  );
}

function EaFeedItem({ item }: { item: FeedItem }) {
  const RefIcon = item.ref?.kind === "issue" ? CircleDot : GitPullRequest;
  return (
    <div className="flex gap-3.5">
      <div className="relative shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.photo} alt="" className="size-9 rounded-full object-cover" />
        {item.via === "GitHub" && (
          <span className="absolute -bottom-1 -right-1 grid size-4.5 place-items-center rounded-full border border-border bg-background">
            <GithubLogo className="size-2.75" />
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className={`font-semibold ${T[14]}`}>{item.who}</span>
          <span className={`inline-flex items-center gap-1 rounded-md border border-border bg-muted px-1.5 py-0.5 text-muted-foreground ${T[11]}`}>
            {item.via === "GitHub" && <GithubLogo className="size-2.75" />}
            via {item.via}
          </span>
          <span className={`text-muted-foreground ${T[12]}`}>{item.time}</span>
        </div>
        <p className={`mt-1 leading-[1.5] text-foreground/90 ${T[14]}`}>{item.text}</p>
        {item.ref && (
          <div className={`mt-2.5 flex w-[calc(var(--spacing)*150)] items-center gap-3 border border-border bg-card px-3.5 py-2.5 ${R.lg}`}>
            <span className={`grid size-7 shrink-0 place-items-center border border-border bg-muted text-muted-foreground ${R.md}`}>
              <RefIcon className="size-3.5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0 flex-1">
              <div className={`truncate font-medium ${T[13]}`}>{item.ref.title}</div>
              <div className={`truncate font-mono text-muted-foreground ${T[11]}`}>{item.ref.meta}</div>
            </div>
            <Pill label={item.ref.pill} tone={item.ref.tone} />
          </div>
        )}
      </div>
    </div>
  );
}

function EngineerAgentActivity() {
  const tabs = ["Overview", "Activity", "Dependencies", "History"];
  return (
    <HeroCanvas>
      <EaRail />
      <EaSidebar />
      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex h-16 shrink-0 items-center gap-3 px-8">
          <span className={`text-muted-foreground ${T[15]}`}>Tasks</span>
          <ChevronRight className="size-4 text-muted-foreground" />
          <span className={`truncate font-medium ${T[15]}`}>{EA_TASK}</span>
          <div className={`ml-auto flex items-center gap-0.5 border border-border bg-card p-1 ${R.lg}`}>
            {tabs.map((t) => (
              <span
                key={t}
                className={`px-3 py-1.5 ${R.md} ${T[13]} ${t === "Activity" ? "border border-border bg-muted font-medium text-foreground" : "border border-transparent text-muted-foreground"}`}
              >
                {t}
              </span>
            ))}
          </div>
          <span className={`inline-flex items-center gap-2 bg-foreground px-3.5 py-2 font-semibold text-background ${R.md} ${T[13]}`}>
            <Check className="size-3.5" strokeWidth={2.4} />
            Mark Done
          </span>
          <MoreVertical className="size-4 text-muted-foreground" />
        </div>

        {/* Activity */}
        <div className="flex min-h-0 flex-1 flex-col px-10 pt-4">
          <div className={`border border-border bg-card px-5 py-4 ${R.xl}`}>
            <div className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-full bg-violet-500 text-white">
                <Sparkles className="size-4" strokeWidth={2} />
              </span>
              <span className={`font-display font-semibold ${T[15]}`}>AI Summary</span>
              <span className={`ml-auto text-muted-foreground ${T[12]}`}>Updated 12 min ago</span>
            </div>
            <p className={`mt-3 pl-11 leading-[1.55] text-muted-foreground ${T[14]}`}>{EA_SUMMARY}</p>
          </div>

          <div className="mt-7 flex flex-col gap-6">
            {EA_FEED.map((item) => (
              <EaFeedItem key={item.time} item={item} />
            ))}
          </div>
        </div>

        {/* Composer over the end of the feed */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/90 to-transparent" />
        <div className={`absolute inset-x-8 bottom-5 flex items-center gap-4 border border-border bg-card px-5 py-3.5 rounded-full`}>
          <Plus className="size-5 text-muted-foreground" strokeWidth={1.6} />
          <Smile className="size-5 text-muted-foreground" strokeWidth={1.6} />
          <span className={`text-muted-foreground ${T[14]}`}>Type a message</span>
          <Mic className="ml-auto size-5 text-muted-foreground" strokeWidth={1.6} />
        </div>
      </div>
    </HeroCanvas>
  );
}

/* ---------- Small versions for the /use-cases listing cards ----------
   The listing frame is 4:3 with 4.3% padding, so the space inside is about
   100:72. These are drawn on a 640 x 460 canvas and scale with the card. */

function CardCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div className="@container w-full aspect-[640/460] overflow-hidden">
      <div
        className="flex h-full w-full flex-col bg-background text-foreground select-none"
        style={{ "--spacing": "calc(100cqw / 160)" } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

// Text sizes on the 640-wide card canvas.
const C = {
  12: "text-[length:calc(var(--spacing)*3)]",
  14: "text-[length:calc(var(--spacing)*3.5)]",
  16: "text-[length:calc(var(--spacing)*4)]",
  18: "text-[length:calc(var(--spacing)*4.5)]",
} as const;

function EngineerAgentCard() {
  const rows = EA_FEED.slice(0, 3);
  return (
    <CardCanvas>
      {/* Task header */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-6">
        <Ring state="doing" />
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>{EA_TASK}</span>
        <span className={`border border-border bg-muted px-3 py-1 font-medium ${R.md} ${C[14]}`}>Activity</span>
      </div>

      {/* Activity */}
      <div className="flex flex-col gap-6 px-6 pt-6">
        {rows.map((item) => {
          const RefIcon = item.ref?.kind === "issue" ? CircleDot : GitPullRequest;
          return (
            <div key={item.time} className="flex gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.photo} alt="" className="size-10 shrink-0 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`font-semibold ${C[16]}`}>{item.who}</span>
                  <span className={`inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2 py-0.5 text-muted-foreground ${C[12]}`}>
                    {item.via === "GitHub" && <GithubLogo className="size-3" />}
                    via {item.via}
                  </span>
                </div>
                {item.ref ? (
                  <div className={`mt-2 flex items-center gap-3 border border-border bg-card px-3.5 py-2.5 ${R.lg}`}>
                    <RefIcon className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
                    <span className={`min-w-0 flex-1 truncate font-medium ${C[16]}`}>{item.ref.title}</span>
                    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 font-medium ${C[12]} ${item.ref.tone === "review" ? "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400" : "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400"}`}>
                      {item.ref.pill}
                    </span>
                  </div>
                ) : (
                  <p className={`mt-1 truncate text-foreground/90 ${C[16]}`}>Added a retry with backoff to the payment call.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </CardCanvas>
  );
}

/* ---------- Roadmap planning: Gantt view of a suggested plan ---------- */

const PHOTO = {
  Shashi: "/team/shashi.png",
  Satyajit: "/team/satyajit.jpg",
  Harshit: "/team/harshit.jpg",
  Shivang: "/team/shivang.jpg",
} as const;
type Person = keyof typeof PHOTO;

function Avatar({ who, className = "size-6" }: { who: Person; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={PHOTO[who]} alt="" className={`${className} shrink-0 rounded-full object-cover`} />;
}

// Ten working days, Mon 8 to Fri 19 June. Bars use day indexes 0 to 9.
const RM_DAYS = ["M 8", "T 9", "W 10", "T 11", "F 12", "M 15", "T 16", "W 17", "T 18", "F 19"];
const RM_TODAY = 2;

type Phase = "design" | "build" | "launch";
const PHASE_BAR: Record<Phase, string> = {
  design: "border-violet-500/35 bg-violet-500/15 text-violet-700 dark:text-violet-300",
  build: "border-sky-500/35 bg-sky-500/15 text-sky-700 dark:text-sky-300",
  launch: "border-copper/40 bg-copper/15 text-copper",
};

type RmTask = { title: string; days: string; who: Person; start: number; len: number; done?: boolean; suggested?: boolean };
const RM_PLAN: { phase: Phase; name: string; days: string; tasks: RmTask[] }[] = [
  {
    phase: "design",
    name: "Design",
    days: "4 days",
    tasks: [
      { title: "Wireframes for 5 pages", days: "2 days", who: "Shashi", start: 0, len: 2, done: true },
      { title: "Page copy", days: "2 days", who: "Shivang", start: 1, len: 2 },
      { title: "Visual design", days: "2 days", who: "Shashi", start: 2, len: 2 },
    ],
  },
  {
    phase: "build",
    name: "Development",
    days: "6 days",
    tasks: [
      { title: "Home and about pages", days: "3 days", who: "Satyajit", start: 3, len: 3 },
      { title: "Products and case studies", days: "3 days", who: "Harshit", start: 4, len: 3 },
      { title: "AI support chatbot", days: "5 days", who: "Satyajit", start: 2, len: 5 },
      { title: "Contact page", days: "1 day", who: "Harshit", start: 7, len: 1 },
    ],
  },
  {
    phase: "launch",
    name: "Launch",
    days: "3 days",
    tasks: [
      { title: "Testing and client revisions", days: "3 days", who: "Harshit", start: 6, len: 3, suggested: true },
      { title: "Hosting and go-live", days: "1 day", who: "Satyajit", start: 9, len: 1 },
    ],
  },
];

function RmBar({ task, phase, height }: { task: RmTask; phase: Phase; height: string }) {
  return (
    <div
      className={`absolute top-1/2 flex -translate-y-1/2 items-center gap-1.5 overflow-hidden border px-1.5 ${height} ${R.md} ${PHASE_BAR[phase]} ${task.suggested ? "border-dashed" : ""}`}
      style={{ left: `calc(${(task.start / 10) * 100}% + 4px)`, width: `calc(${(task.len / 10) * 100}% - 8px)` }}
    >
      <Avatar who={task.who} className="size-5" />
      <span className={`truncate font-medium ${T[12]}`}>{task.title}</span>
    </div>
  );
}

function RoadmapGantt() {
  const people: Person[] = ["Shashi", "Satyajit", "Harshit", "Shivang"];
  return (
    <HeroCanvas>
      <EaRail />
      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
          <span className={`text-muted-foreground ${T[14]}`}>Projects</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[14]}`}>Acme website</span>
          <div className={`ml-6 flex items-center gap-0.5 border border-border bg-card p-0.5 ${R.lg}`}>
            {["Gantt", "List", "Board"].map((v) => (
              <span
                key={v}
                className={`px-3 py-1 ${R.md} ${T[13]} ${v === "Gantt" ? "border border-border bg-muted font-medium text-foreground" : "border border-transparent text-muted-foreground"}`}
              >
                {v}
              </span>
            ))}
          </div>
          <div className="ml-auto flex -space-x-1.5">
            {people.map((p) => (
              <Avatar key={p} who={p} className="size-7 ring-2 ring-background" />
            ))}
          </div>
          <span className={`inline-flex items-center gap-1.5 border border-border px-3 py-1.5 text-muted-foreground ${R.md} ${T[13]}`}>
            <SlidersHorizontal className="size-3.5" strokeWidth={1.8} />
            Filter
          </span>
        </div>

        <div className="flex min-h-0 flex-1">
          {/* Task table */}
          <div className="w-[calc(var(--spacing)*96)] shrink-0 border-r border-border">
            <div className={`flex h-11 items-center border-b border-border px-5 text-muted-foreground ${T[12]}`}>
              <span className="flex-1">Title</span>
              <span className="w-18">Duration</span>
              <span className="w-12 text-right">Owner</span>
            </div>
            {RM_PLAN.map((g) => (
              <div key={g.name}>
                <div className={`flex h-10 items-center gap-2 bg-muted/50 px-5 font-semibold ${T[13]}`}>
                  <ChevronDown className="size-3.5 text-muted-foreground" />
                  <span className="flex-1">{g.name}</span>
                  <span className={`w-18 font-normal text-muted-foreground ${T[12]}`}>{g.days}</span>
                  <span className="w-12" />
                </div>
                {g.tasks.map((t) => (
                  <div key={t.title} className="flex h-11 items-center gap-2.5 pl-10 pr-5">
                    {t.done ? <Check className="size-4 shrink-0 text-copper" strokeWidth={2.4} /> : <Ring state={t.start <= RM_TODAY ? "doing" : "todo"} />}
                    <span className={`min-w-0 flex-1 truncate ${T[13]}`}>{t.title}</span>
                    <span className={`w-18 text-muted-foreground ${T[12]}`}>{t.days}</span>
                    <span className="flex w-12 justify-end">
                      <Avatar who={t.who} className="size-6" />
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="relative min-w-0 flex-1">
            {/* Day columns */}
            <div className="absolute inset-0 grid grid-cols-10">
              {RM_DAYS.map((d, i) => (
                <div key={d} className={`border-r border-border/60 ${i === 4 ? "border-r-border" : ""} ${i === RM_TODAY ? "bg-muted/40" : ""}`} />
              ))}
            </div>
            <div className={`relative grid h-11 grid-cols-10 border-b border-border text-center text-muted-foreground ${T[11]}`}>
              {RM_DAYS.map((d, i) => (
                <span key={d} className="flex items-center justify-center">
                  <span className={i === RM_TODAY ? `bg-foreground px-1.5 py-0.5 font-semibold text-background ${R.md}` : ""}>{d}</span>
                </span>
              ))}
            </div>
            {/* Today line */}
            <div className="absolute bottom-0 top-11 w-px bg-foreground/40" style={{ left: `${((RM_TODAY + 0.5) / 10) * 100}%` }} />

            {RM_PLAN.map((g) => (
              <div key={g.name}>
                <div className="relative h-10">
                  <div
                    className="absolute top-1/2 h-px bg-border"
                    style={{
                      left: `${(Math.min(...g.tasks.map((t) => t.start)) / 10) * 100}%`,
                      right: `${100 - (Math.max(...g.tasks.map((t) => t.start + t.len)) / 10) * 100}%`,
                    }}
                  />
                </div>
                {g.tasks.map((t) => (
                  <div key={t.title} className="relative h-11">
                    <RmBar task={t} phase={g.phase} height="h-8" />
                  </div>
                ))}
              </div>
            ))}

            {/* Keil AI suggestion on the dashed bar */}
            <div
              className={`absolute w-[calc(var(--spacing)*68)] border border-border bg-card p-4 shadow-[0_16px_40px_rgba(0,0,0,0.3)] ${R.lg}`}
              style={{ left: "25%", top: "calc(var(--spacing)*98)" }}
            >
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/keilhq.svg" alt="" className="size-3.5 dark:hidden" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/keilhq-white.svg" alt="" className="hidden size-3.5 dark:block" />
                <span className={`font-semibold ${T[13]}`}>Suggested by Keil AI</span>
              </div>
              <div className={`mt-3 space-y-2 ${T[12]}`}>
                <div className="flex items-center gap-2">
                  <span className="w-12 text-muted-foreground">Owner</span>
                  <Avatar who="Harshit" className="size-5" />
                  <span className="font-medium">Harshit</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-12 text-muted-foreground">Dates</span>
                  <span className="font-medium">Tue 16 to Thu 18</span>
                </div>
              </div>
              <p className={`mt-3 leading-[1.5] text-muted-foreground ${T[12]}`}>
                Satyajit is on the chatbot until Mon 15. Harshit is free after the contact page.
              </p>
              <div className="mt-3.5 flex gap-2">
                <span className={`bg-foreground px-3 py-1.5 font-semibold text-background ${R.md} ${T[12]}`}>Accept</span>
                <span className={`border border-border px-3 py-1.5 text-muted-foreground ${R.md} ${T[12]}`}>Change</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}

/* Listing card version: the timeline only, fewer rows, bigger type */
function RoadmapGanttCard() {
  const rows = RM_PLAN.flatMap((g) => g.tasks.map((t) => ({ t, phase: g.phase }))).filter((r) =>
    ["Wireframes for 5 pages", "Visual design", "AI support chatbot", "Products and case studies", "Testing and client revisions", "Hosting and go-live"].includes(r.t.title)
  );
  return (
    <CardCanvas>
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-6">
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>Acme website</span>
        <span className={`border border-border bg-muted px-3 py-1 font-medium ${R.md} ${C[14]}`}>Gantt</span>
      </div>
      <div className="relative flex-1">
        <div className="absolute inset-0 grid grid-cols-10">
          {RM_DAYS.map((d, i) => (
            <div key={d} className={`border-r border-border/60 ${i === RM_TODAY ? "bg-muted/40" : ""}`} />
          ))}
        </div>
        <div className="relative flex flex-col gap-2 pt-5">
          {rows.map(({ t, phase }) => (
            <div key={t.title} className="relative h-12">
              <div
                className={`absolute top-1/2 flex h-10 -translate-y-1/2 items-center gap-2 overflow-hidden border px-2 ${R.md} ${PHASE_BAR[phase]} ${t.suggested ? "border-dashed" : ""}`}
                style={{ left: `calc(${(t.start / 10) * 100}% + 4px)`, width: `calc(${(Math.max(t.len, 3) / 10) * 100}% - 8px)`, ...(t.start + Math.max(t.len, 3) > 10 ? { left: "auto", right: "4px" } : {}) }}
              >
                <Avatar who={t.who} className="size-6" />
                <span className={`truncate font-medium ${C[14]}`}>{t.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CardCanvas>
  );
}

/* ---------- Daily scheduling: a day that replans itself (animated) ----------
   One 14s loop, all CSS:
   0-2s    the planned day
   2-4s    you tell Keil AI the client call ran over and a proposal is due by 3
   4-6.5s  Keil AI replans
   6.5-9s  the call grows, the blog draft moves to 4 pm, the roadmap moves to
           tomorrow, the proposal review drops into the free slot
   9-13s   the new plan holds
   13-14s  fade out and back to the start
   Runs for everyone, including reduced motion (by request). Hour height comes from --h so the
   hero and the listing card share the same keyframes. */

const DS_CSS = `
.ds-cycle{animation:ds-cycle 14s infinite}
.ds-user{animation:ds-user 14s infinite}
.ds-think{animation:ds-think 14s infinite}
.ds-answer{animation:ds-answer 14s infinite}
.ds-call{animation:ds-call 14s infinite}

.ds-blog{animation:ds-blog 14s infinite}

.ds-roadmap{animation:ds-roadmap 14s infinite}
.ds-proposal{animation:ds-proposal 14s infinite}
.ds-tomorrow{animation:ds-tomorrow 14s infinite}
.ds-old-call{animation:ds-old-call 14s infinite}
.ds-new-call{animation:ds-new-call 14s infinite}
.ds-old-blog{animation:ds-old-blog 14s infinite}
.ds-new-blog{animation:ds-new-blog 14s infinite}
.ds-dot{animation:ds-dot 1.2s infinite}
.ds-dot:nth-child(2){animation-delay:.2s}.ds-dot:nth-child(3){animation-delay:.4s}
@keyframes ds-cycle{0%,92%{opacity:1}95%,96%{opacity:0}100%{opacity:1}}
@keyframes ds-user{0%,14%{opacity:0;transform:translateY(8px)}18%,94%{opacity:1;transform:none}96%,100%{opacity:0}}
@keyframes ds-think{0%,26%{opacity:0}29%,43%{opacity:1}46%,100%{opacity:0}}
@keyframes ds-answer{0%,46%{opacity:0;transform:translateY(6px)}50%,94%{opacity:1;transform:none}96%,100%{opacity:0}}
@keyframes ds-call{0%,47%{height:calc(var(--h)*1.5 - 4px)}53%,95%{height:calc(var(--h)*2 - 4px)}96%,100%{height:calc(var(--h)*1.5 - 4px)}}

@keyframes ds-blog{0%,49%{transform:none}57%,95%{transform:translateY(calc(var(--h)*4))}96%,100%{transform:none}}

@keyframes ds-roadmap{0%,48%{opacity:1;transform:none}55%,95%{opacity:0;transform:translateX(24px)}96%,100%{opacity:1;transform:none}}
@keyframes ds-proposal{0%,54%{opacity:0;transform:scale(.97)}60%,95%{opacity:1;transform:none}96%,100%{opacity:0}}
@keyframes ds-tomorrow{0%,55%{opacity:0;transform:translateY(6px)}60%,95%{opacity:1;transform:none}96%,100%{opacity:0}}
@keyframes ds-old-call{0%,50%{opacity:1}51%,95%{opacity:0}96%,100%{opacity:1}}
@keyframes ds-new-call{0%,50%{opacity:0}51%,95%{opacity:1}96%,100%{opacity:0}}
@keyframes ds-old-blog{0%,53%{opacity:1}54%,95%{opacity:0}96%,100%{opacity:1}}
@keyframes ds-new-blog{0%,53%{opacity:0}54%,95%{opacity:1}96%,100%{opacity:0}}
@keyframes ds-dot{0%,100%{opacity:.25}50%{opacity:1}}

`;

const DS_DAY_START = 9; // 9 am
const DS_HOURS = [9, 10, 11, 12, 1, 2, 3, 4];

type DsBlock = {
  title: string;
  time: string;
  top: number; // hours from 9 am
  len: number; // hours
  kind: "meeting" | "task" | "urgent";
  anim?: string;
  /** Time after the replan, for blocks whose time changes. */
  change?: { key: string; to: string };
};

const DS_BLOCKS: DsBlock[] = [
  { title: "Team standup", time: "9:00 to 9:30", top: 0, len: 0.5, kind: "meeting" },
  { title: "Fix the mobile header", time: "9:30 to 10:30", top: 0.5, len: 1, kind: "task" },
  { title: "Client call with Acme", time: "10:30 to 12:00", top: 1.5, len: 1.5, kind: "meeting", anim: "ds-call", change: { key: "call", to: "10:30 to 12:30" } },
  { title: "Write the blog draft", time: "12:00 to 1:00", top: 3, len: 1, kind: "task", anim: "ds-blog", change: { key: "blog", to: "4:00 to 5:00" } },
  { title: "Update the roadmap", time: "2:00 to 3:00", top: 5, len: 1, kind: "task", anim: "ds-roadmap" },
  { title: "Review the Acme proposal", time: "1:00 to 2:30", top: 4, len: 1.5, kind: "urgent", anim: "ds-proposal" },
  { title: "Design review", time: "3:00 to 3:30", top: 6, len: 0.5, kind: "meeting" },
];

// Soft pastel fills at low opacity, so blocks sit quietly on the page.
const DS_TONE = {
  meeting: "border-sky-300/20 bg-sky-300/[0.06]",
  task: "border-violet-300/20 bg-violet-300/[0.06]",
  urgent: "border-amber-300/35 bg-amber-300/[0.09]",
};
const DS_BAR = { meeting: "bg-sky-300/70", task: "bg-violet-300/70", urgent: "bg-amber-300/80" };

/** The day column. `hour` is the hour height in --spacing units. */
function DsDay({ hour, text, sub }: { hour: number; text: string; sub: string }) {
  return (
    <div className="relative flex-1" style={{ "--h": `calc(var(--spacing)*${hour})` } as React.CSSProperties}>
      {/* Hour lines */}
      {DS_HOURS.map((h, i) => (
        <div key={h} className="absolute inset-x-0 flex" style={{ top: `calc(var(--h)*${i})` }}>
          <span className={`w-16 shrink-0 -translate-y-1/2 pr-3 text-right text-muted-foreground ${sub}`}>
            {h}
            {i < 3 ? " am" : " pm"}
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>
      ))}
      {/* Blocks */}
      <div className="absolute inset-y-0 left-16 right-4">
        {DS_BLOCKS.map((b) => (
          <div
            key={b.title}
            className={`absolute inset-x-1.5 flex gap-2.5 overflow-hidden border px-2.5 py-1.5 ${R.md} ${DS_TONE[b.kind]} ${b.anim ?? ""}`}
            style={{ top: `calc(var(--h)*${b.top} + 2px)`, height: `calc(var(--h)*${b.len} - 4px)` }}
          >
            <span className={`w-1 shrink-0 rounded-full ${DS_BAR[b.kind]}`} />
            <div className={`flex min-w-0 flex-1 ${b.len <= 0.5 ? "items-center gap-2" : "flex-col"}`}>
              <span className={`flex min-w-0 items-center gap-1.5 font-semibold ${text}`}>
                {b.kind === "meeting" && <Video className="size-3.5 shrink-0 text-sky-500/80 dark:text-sky-300/80" strokeWidth={1.8} />}
                {b.kind === "urgent" && <Flag className="size-3.5 shrink-0 text-amber-500/90 dark:text-amber-300/90" strokeWidth={2} />}
                <span className="truncate">{b.title}</span>
              </span>
              {b.change ? (
                <span className={`grid text-muted-foreground ${sub}`}>
                  <span className={`ds-old-${b.change.key} [grid-area:1/1]`}>{b.time}</span>
                  <span className={`ds-new-${b.change.key} [grid-area:1/1]`}>{b.change.to}</span>
                </span>
              ) : (
                <span className={`text-muted-foreground ${sub}`}>{b.time}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DailyReplan() {
  const answer = [
    "Client call now ends at 12:30",
    "Proposal review from 1:00 to 2:30",
    "Blog draft moved to 4:00",
    "Roadmap update moved to tomorrow",
  ];
  return (
    <HeroCanvas>
      <style>{DS_CSS}</style>
      <EaRail />
      <div className="ds-motion ds-cycle flex min-w-0 flex-1">
        {/* Calendar */}
        <div className="flex min-w-0 flex-1 flex-col border-r border-border">
          <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
            <span className={`text-muted-foreground ${T[14]}`}>Tasks</span>
            <ChevronRight className="size-3.5 text-muted-foreground" />
            <span className={`font-semibold ${T[14]}`}>Calendar</span>
            <div className={`ml-6 flex items-center gap-0.5 border border-border bg-card p-0.5 ${R.lg}`}>
              {["Day", "Week", "Month"].map((v) => (
                <span
                  key={v}
                  className={`px-3 py-1 ${R.md} ${T[13]} ${v === "Day" ? "border border-border bg-muted font-medium text-foreground" : "border border-transparent text-muted-foreground"}`}
                >
                  {v}
                </span>
              ))}
            </div>
            <span className="ml-auto flex items-center gap-2 text-muted-foreground">
              <ChevronLeft className="size-4" />
              <span className={`font-medium text-foreground ${T[14]}`}>Tue 9 June</span>
              <ChevronRight className="size-4" />
            </span>
          </div>
          <div className={`flex h-12 shrink-0 items-center gap-4 px-6 text-muted-foreground ${T[12]}`}>
            <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-sky-300/70" />Meeting</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-violet-300/70" />Task</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-amber-300/80" />Urgent</span>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col pt-3">
            <div className="flex h-[calc(var(--spacing)*132)]">
              <DsDay hour={16.5} text={T[13]} sub={T[12]} />
            </div>
            {/* Tomorrow strip */}
            <div className={`mt-auto flex h-14 shrink-0 items-center gap-3 border-t border-border px-6 ${T[12]}`}>
              <span className="w-12 text-muted-foreground">Wed 10</span>
              <span className={`ds-tomorrow inline-flex items-center gap-2 border border-violet-300/20 bg-violet-300/[0.06] px-2.5 py-1 font-medium ${R.md} ${T[12]}`}>
                <span className="size-1.5 rounded-full bg-violet-300/70" />
                Update the roadmap
              </span>
            </div>
          </div>
        </div>

        {/* Keil AI panel */}
        <div className="flex w-[calc(var(--spacing)*108)] shrink-0 flex-col bg-card">
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-border px-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq.svg" alt="" className="size-4 dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq-white.svg" alt="" className="hidden size-4 dark:block" />
            <span className={`font-semibold ${T[14]}`}>Keil AI</span>
            <span className={`ml-auto text-muted-foreground ${T[12]}`}>Today</span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-4 px-5 pt-5">
            <p className={`leading-[1.55] text-muted-foreground ${T[13]}`}>
              Here&rsquo;s your plan for today. 3 tasks fit around 3 meetings.
            </p>
            <div className={`ds-user ml-auto max-w-[88%] bg-muted px-4 py-3 leading-[1.5] ${R.xl} ${T[13]}`}>
              My client call ran 30 minutes over, and I need to review the Acme proposal before 3.
            </div>
            <div className="relative">
              <div className={`ds-think absolute inset-x-0 top-0 flex items-center gap-2 text-muted-foreground ${T[13]}`}>
                <span className="flex gap-1">
                  <span className="ds-dot size-1.5 rounded-full bg-foreground" />
                  <span className="ds-dot size-1.5 rounded-full bg-foreground" />
                  <span className="ds-dot size-1.5 rounded-full bg-foreground" />
                </span>
                Replanning the rest of your day
              </div>
              <div className={`ds-answer border border-border bg-background/60 p-4 ${R.lg}`}>
                <div className={`font-semibold ${T[13]}`}>Your day is updated</div>
                <ul className={`mt-2.5 space-y-2 ${T[13]}`}>
                  {answer.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-muted-foreground">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-copper" strokeWidth={2.4} />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className={`m-5 flex items-center gap-3 border border-border bg-background px-4 py-3 ${R.xl}`}>
            <span className={`flex-1 text-muted-foreground ${T[13]}`}>Ask anything&hellip;</span>
            <span className="grid size-7 place-items-center rounded-full bg-foreground text-background">
              <ArrowUp className="size-3.5" strokeWidth={2.4} />
            </span>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}

/* Listing card version: static and sparse. The replanned afternoon in three blocks. */
function DailyReplanCard() {
  const rows: { time: string; title: string; kind: DsBlock["kind"]; note?: string }[] = [
    { time: "10:30", title: "Client call with Acme", kind: "meeting" },
    { time: "1:00", title: "Review the Acme proposal", kind: "urgent", note: "New" },
    { time: "4:00", title: "Write the blog draft", kind: "task", note: "Moved" },
  ];
  return (
    <CardCanvas>
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-7">
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>Tue 9 June</span>
        <span className={`border border-border bg-muted px-3 py-1 font-medium ${R.md} ${C[14]}`}>Day</span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-5 px-7">
        {rows.map((r) => (
          <div key={r.time} className="flex items-center gap-5">
            <span className={`w-14 shrink-0 text-muted-foreground ${C[14]}`}>{r.time}</span>
            <div className={`flex h-20 min-w-0 flex-1 items-center gap-3.5 border px-4 ${R.lg} ${DS_TONE[r.kind]}`}>
              <span className={`h-10 w-1 shrink-0 rounded-full ${DS_BAR[r.kind]}`} />
              {r.kind === "meeting" && <Video className="size-5 shrink-0 text-sky-500/80 dark:text-sky-300/80" strokeWidth={1.8} />}
              {r.kind === "urgent" && <Flag className="size-5 shrink-0 text-amber-500/90 dark:text-amber-300/90" strokeWidth={2} />}
              <span className={`min-w-0 flex-1 truncate font-semibold ${C[16]}`}>{r.title}</span>
              {r.note && <span className={`shrink-0 text-muted-foreground ${C[14]}`}>{r.note}</span>}
            </div>
          </div>
        ))}
      </div>
    </CardCanvas>
  );
}

/* ---------- Meetings: record a meeting, then transcript, summary, action items (animated) ----------
   One 18s loop, all CSS:
   0-7s     top-down meeting room, people take turns speaking, the recorder runs
   6-8s     the meeting stops, "Saving the recording"
   8s       the meeting page fades in
   8-11s    Transcript tab, step "Transcript ready"
   11-13s   Summary tab, step "Summary created"
   13-17s   Action items tab, three suggested tasks, step "3 action items found"
   17-18s   fade back to the room */

const MC_CSS = `
@property --mc-s{syntax:'<integer>';initial-value:12;inherits:false}
.mc-a{animation:mc-a 18s infinite}
.mc-b{animation:mc-b 18s infinite}
.mc-stop{animation:mc-stop 18s infinite}
.mc-rec{animation:mc-rec 1.2s infinite}
.mc-wave{animation:mc-wave .9s ease-in-out infinite alternate;transform-origin:center}
.mc-speak{animation:mc-speak 6s infinite;opacity:0}
.mc-time::after{animation:mc-time 18s linear infinite;counter-reset:mcs var(--mc-s);content:counter(mcs,decimal-leading-zero)}
.mc-tab{animation:mc-tab 18s infinite}
.mc-p1{animation:mc-p1 18s infinite}
.mc-p2{animation:mc-p2 18s infinite}
.mc-p3{animation:mc-p3 18s infinite}
.mc-t1{animation:mc-t1 18s infinite}
.mc-t2{animation:mc-t2 18s infinite}
.mc-t3{animation:mc-t3 18s infinite}
.mc-s1{animation:mc-s1 18s infinite}
.mc-s2{animation:mc-s2 18s infinite}
.mc-s3{animation:mc-s3 18s infinite}
.mc-s4{animation:mc-s4 18s infinite}
.mc-i1{animation:mc-i1 18s infinite}
.mc-i2{animation:mc-i2 18s infinite}
.mc-i3{animation:mc-i3 18s infinite}
@keyframes mc-a{0%,40%{opacity:1}44%,96%{opacity:0}100%{opacity:1}}
@keyframes mc-b{0%,42%{opacity:0}46%,95%{opacity:1}99%,100%{opacity:0}}
@keyframes mc-stop{0%,32%{opacity:0;transform:translate(-50%,8px)}35%,42%{opacity:1;transform:translate(-50%,0)}45%,100%{opacity:0}}
@keyframes mc-rec{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes mc-wave{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
@keyframes mc-speak{0%,3%{opacity:0}8%,27%{opacity:1}32%,100%{opacity:0}}
@keyframes mc-time{0%{--mc-s:12}38%,100%{--mc-s:19}}
@keyframes mc-tab{0%,60%{transform:translateX(0)}63%,72%{transform:translateX(100%)}75%,100%{transform:translateX(200%)}}
@keyframes mc-t1{0%,60%{color:var(--foreground)}63%,100%{color:var(--muted-foreground)}}
@keyframes mc-t2{0%,60%{color:var(--muted-foreground)}63%,72%{color:var(--foreground)}75%,100%{color:var(--muted-foreground)}}
@keyframes mc-t3{0%,72%{color:var(--muted-foreground)}75%,100%{color:var(--foreground)}}
@keyframes mc-p1{0%,60%{opacity:1}62%,100%{opacity:0}}
@keyframes mc-p2{0%,61%{opacity:0;transform:translateY(6px)}64%,72%{opacity:1;transform:none}74%,100%{opacity:0}}
@keyframes mc-p3{0%,73%{opacity:0}76%,100%{opacity:1}}
@keyframes mc-s1{0%,46%{opacity:.25}49%,100%{opacity:1}}
@keyframes mc-s2{0%,49%{opacity:.25}52%,100%{opacity:1}}
@keyframes mc-s3{0%,61%{opacity:.25}64%,100%{opacity:1}}
@keyframes mc-s4{0%,74%{opacity:.25}77%,100%{opacity:1}}
@keyframes mc-i1{0%,76%{opacity:0;transform:translateY(8px)}79%,100%{opacity:1;transform:none}}
@keyframes mc-i2{0%,78%{opacity:0;transform:translateY(8px)}81%,100%{opacity:1;transform:none}}
@keyframes mc-i3{0%,80%{opacity:0;transform:translateY(8px)}83%,100%{opacity:1;transform:none}}
`;

const MC_TITLE = "Acme website kickoff";

const MC_PEOPLE: { name: string; photo: string; x: number; y: number; speak?: number }[] = [
  // x, y: offset from the table centre in --spacing units (4 canvas px)
  { name: "Shashi", photo: "/team/shashi.png", x: -50, y: -48, speak: 0 },
  { name: "Harshit", photo: "/team/harshit.jpg", x: 0, y: -48, speak: 2 },
  { name: "Saanvi", photo: "/team/saanvi.png", x: 50, y: -48 },
  { name: "Shivansh", photo: "/team/shivansh.png", x: -50, y: 48, speak: 4 },
  { name: "Satyajit", photo: "/team/satyajit.jpg", x: 0, y: 48 },
  { name: "Shivang", photo: "/team/shivang.jpg", x: 50, y: 48 },
];

// Waveform bar heights (0 to 1) and their phase, so the bars do not move together.
const MC_WAVE = [0.5, 0.8, 0.6, 1, 0.7, 0.9, 0.55, 0.85, 1, 0.65, 0.75, 0.95, 0.6, 0.8, 0.5, 0.9, 0.7, 1, 0.6, 0.85];

const MC_TRANSCRIPT = [
  { t: "00:02", who: "Shashi", photo: "/team/shashi.png", text: "Let\u2019s lock the scope for the Acme site today." },
  { t: "03:40", who: "Harshit", photo: "/team/harshit.jpg", text: "I can take testing and fix the bugs from QA." },
  { t: "08:15", who: "Shivansh", photo: "/team/shivansh.png", text: "I\u2019ll do the motion work for the hero section." },
  { t: "12:30", who: "Satyajit", photo: "/team/satyajit.jpg", text: "Let\u2019s ship the first draft by Friday." },
];

const MC_ITEMS = [
  { title: "Test the site and fix the bugs", who: "Harshit", photo: "/team/harshit.jpg", date: "Thu 11 June", quote: "I can take testing and fix the bugs" },
  { title: "Build the hero motion", who: "Shivansh", photo: "/team/shivansh.png", date: "Thu 11 June", quote: "I\u2019ll do the motion work for the hero" },
  { title: "Ship the first draft", who: "Satyajit", photo: "/team/satyajit.jpg", date: "Fri 12 June", quote: "Let\u2019s ship the first draft by Friday" },
];

function McRecorder({ size = "lg" }: { size?: "lg" | "sm" }) {
  const lg = size === "lg";
  return (
    <div className={`inline-flex items-center gap-4 rounded-full border border-border bg-card shadow-[0_12px_32px_rgba(0,0,0,0.3)] ${lg ? "px-6 py-4" : "px-5 py-3"}`}>
      <span className={`mc-rec rounded-full bg-red-500 ${lg ? "size-3" : "size-2.5"}`} />
      <span className={`font-semibold tabular-nums ${lg ? T[16] : T[14]}`}>
        24:<span className="mc-time" />
      </span>
      <span className={`flex items-center gap-1 ${lg ? "h-8" : "h-6"}`}>
        {MC_WAVE.map((h, i) => (
          <span
            key={i}
            className="mc-wave w-1.5 rounded-full bg-foreground/85"
            style={{ height: `${h * 100}%`, animationDelay: `${(i % 7) * -0.13}s` }}
          />
        ))}
      </span>
    </div>
  );
}

function MeetingsHero() {
  const tabs = [
    { label: "Transcript", Icon: Mic },
    { label: "Summary", Icon: Sparkles },
    { label: "Action items", Icon: ListChecks },
  ];
  const steps = [
    { cls: "mc-s1", title: "Recording saved", sub: "24 min" },
    { cls: "mc-s2", title: "Transcript ready", sub: "6 speakers" },
    { cls: "mc-s3", title: "Summary created", sub: "3 key points" },
    { cls: "mc-s4", title: "3 action items found", sub: "Waiting for your review" },
  ];
  return (
    <HeroCanvas>
      <style>{MC_CSS}</style>
      <EaRail />
      <div className="relative min-w-0 flex-1">
        {/* Scene A: the meeting room */}
        <div className="mc-a absolute inset-0 flex flex-col">
          <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
            <span className={`font-semibold ${T[14]}`}>{MC_TITLE}</span>
            <span className={`inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 font-medium text-red-500 ${T[12]}`}>
              <span className="mc-rec size-1.5 rounded-full bg-red-500" />
              Recording
            </span>
            <span className={`ml-auto inline-flex items-center gap-1.5 text-muted-foreground ${T[13]}`}>
              <Users className="size-4" strokeWidth={1.8} />6 people
            </span>
          </div>
          <div className="relative flex-1">
            {/* Table */}
            <div className="absolute left-1/2 top-1/2 h-[calc(var(--spacing)*56)] w-[calc(var(--spacing)*150)] -translate-x-1/2 -translate-y-1/2 rounded-[calc(var(--spacing)*28)] border border-border bg-card/60" />
            {/* People */}
            {MC_PEOPLE.map((p) => (
              <div
                key={p.name}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
                style={{ left: `calc(50% + var(--spacing)*${p.x})`, top: `calc(50% + var(--spacing)*${p.y})` }}
              >
                <div className="relative">
                  {p.speak !== undefined && (
                    <span
                      className="mc-speak absolute -inset-1.5 rounded-full border-2 border-sky-300/80 shadow-[0_0_0_calc(var(--spacing)*1.5)_rgba(125,211,252,0.15)]"
                      style={{ animationDelay: `${p.speak}s` }}
                    />
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photo} alt="" className="size-16 rounded-full object-cover" />
                </div>
                <span className={`font-medium text-muted-foreground ${T[13]}`}>{p.name}</span>
              </div>
            ))}
            {/* Recorder in the middle of the table */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <McRecorder />
            </div>
            {/* Meeting ended */}
            <div className={`mc-stop absolute bottom-8 left-1/2 inline-flex items-center gap-2.5 border border-border bg-card px-4 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.3)] ${R.lg} ${T[13]}`}>
              <span className="size-2.5 rounded-sm bg-foreground" />
              <span className="font-medium">Meeting ended</span>
              <span className="text-muted-foreground">&middot; Saving the recording</span>
            </div>
          </div>
        </div>

        {/* Scene B: the meeting page */}
        <div className="mc-b absolute inset-0 flex opacity-0">
          {/* What happened after the meeting */}
          <div className="w-[calc(var(--spacing)*72)] shrink-0 border-r border-border bg-card px-6 pt-8">
            <div className={`font-semibold uppercase tracking-[0.08em] text-muted-foreground ${T[11]}`}>After the meeting</div>
            <ol className="mt-6">
              {steps.map((s, i) => (
                <li key={s.title} className={`${s.cls} relative flex gap-3.5 ${i < steps.length - 1 ? "pb-7" : ""}`}>
                  {i < steps.length - 1 && <span className="absolute left-[calc(var(--spacing)*3)] top-7 bottom-0 w-px bg-border" />}
                  <span className="relative grid size-6 shrink-0 place-items-center rounded-full border border-copper/40 bg-copper/15 text-copper">
                    <Check className="size-3.5" strokeWidth={2.6} />
                  </span>
                  <div>
                    <div className={`font-medium ${T[14]}`}>{s.title}</div>
                    <div className={`mt-0.5 text-muted-foreground ${T[12]}`}>{s.sub}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* The page, with tabs */}
          <div className="min-w-0 flex-1 px-12 pt-10">
            <h2 className={`font-display font-bold tracking-[-0.02em] text-[length:calc(var(--spacing)*8)]`}>{MC_TITLE}</h2>
            <div className={`mt-2 text-muted-foreground ${T[13]}`}>Tue 9 June &middot; 24 min &middot; Recorded</div>

            <div className="mt-6 flex items-center gap-4 border-y border-border py-3">
              <span className={`inline-flex items-center gap-2 text-muted-foreground ${T[13]}`}>
                <Users className="size-4" strokeWidth={1.8} />
                Participants
              </span>
              <span className="flex -space-x-1.5">
                {MC_PEOPLE.map((p) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={p.name} src={p.photo} alt="" className="size-7 rounded-full object-cover ring-2 ring-background" />
                ))}
              </span>
              <div className={`relative ml-auto flex border border-border bg-card p-1 ${R.lg}`}>
                <span className={`mc-tab absolute inset-y-1 left-1 w-[calc(var(--spacing)*34)] border border-border bg-muted ${R.md}`} />
                {tabs.map((t, i) => (
                  <span
                    key={t.label}
                    className={`mc-t${i + 1} relative inline-flex w-[calc(var(--spacing)*34)] items-center justify-center gap-2 py-1.5 font-medium ${T[13]}`}
                  >
                    <t.Icon className="size-3.5" strokeWidth={1.8} />
                    {t.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mt-6">
              {/* Transcript */}
              <div className="mc-p1 absolute inset-x-0 top-0 space-y-4">
                {MC_TRANSCRIPT.map((l) => (
                  <div key={l.t} className="flex gap-3.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.photo} alt="" className="size-8 shrink-0 rounded-full object-cover" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${T[13]}`}>{l.who}</span>
                        <span className={`font-mono text-muted-foreground ${T[11]}`}>{l.t}</span>
                      </div>
                      <p className={`mt-0.5 text-foreground/90 ${T[14]}`}>{l.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="mc-p2 absolute inset-x-0 top-0 opacity-0">
                <div className={`font-semibold ${T[16]}`}>Meeting summary</div>
                <p className={`mt-2 leading-[1.6] text-muted-foreground ${T[14]}`}>
                  The team agreed the scope for the Acme site. Harshit takes testing and bug fixes, Shivansh builds the hero motion, and the first draft ships on Friday.
                </p>
                <div className={`mt-5 font-semibold ${T[16]}`}>Key points</div>
                <ul className={`mt-2 space-y-1.5 text-muted-foreground ${T[14]}`}>
                  <li>&bull; Scope is locked for the five pages.</li>
                  <li>&bull; Testing and motion run in parallel.</li>
                  <li>&bull; First draft is due on Fri 12 June.</li>
                </ul>
              </div>

              {/* Action items */}
              <div className="mc-p3 absolute inset-x-0 top-0 opacity-0">
                <div className="flex items-center gap-2">
                  <span className={`font-semibold ${T[14]}`}>Identified action items</span>
                  <span className={`rounded-full border border-copper/30 bg-copper/10 px-2 py-0.5 font-medium text-copper ${T[11]}`}>3 items</span>
                </div>
                <div className="mt-4 space-y-3">
                  {MC_ITEMS.map((it, i) => (
                    <div key={it.title} className={`mc-i${i + 1} border border-border bg-card px-4 py-3 ${R.lg}`}>
                      <div className="flex items-center gap-3">
                        <span className={`inline-flex items-center gap-1.5 border border-border px-2 py-0.5 font-semibold text-muted-foreground ${R.md} ${T[11]}`}>
                          <ListChecks className="size-3.5" strokeWidth={1.8} />
                          TASK
                        </span>
                        <span className={`min-w-0 flex-1 truncate font-semibold ${T[14]}`}>{it.title}</span>
                        <span className={`grid size-7 place-items-center border border-border text-muted-foreground ${R.md}`}>
                          <X className="size-3.5" />
                        </span>
                        <span className={`grid size-7 place-items-center bg-sky-500 text-white ${R.md}`}>
                          <Check className="size-3.5" strokeWidth={2.6} />
                        </span>
                      </div>
                      <div className={`mt-2.5 flex items-center gap-4 text-muted-foreground ${T[12]}`}>
                        <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                          <Flag className="size-3.5" strokeWidth={1.8} />
                          Medium
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="size-3.5" strokeWidth={1.8} />
                          {it.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={it.photo} alt="" className="size-4 rounded-full object-cover" />
                          {it.who}
                        </span>
                        <span className="truncate italic">&ldquo;{it.quote}&rdquo;</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}

/* Listing card version: static and sparse. The meeting's suggested tasks. */
function MeetingsCard() {
  return (
    <CardCanvas>
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-7">
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>{MC_TITLE}</span>
        <span className={`inline-flex items-center gap-2 border border-border bg-muted px-3 py-1 font-medium ${R.md} ${C[14]}`}>
          <ListChecks className="size-4" strokeWidth={1.8} />
          Action items
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-5 px-7">
        {MC_ITEMS.map((it) => (
          <div key={it.title} className={`flex h-20 items-center gap-4 border border-border bg-card px-5 ${R.lg}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.photo} alt="" className="size-10 shrink-0 rounded-full object-cover" />
            <span className={`min-w-0 flex-1 truncate font-semibold ${C[16]}`}>{it.title}</span>
            <span className={`grid size-9 shrink-0 place-items-center bg-sky-500 text-white ${R.md}`}>
              <Check className="size-4" strokeWidth={2.6} />
            </span>
          </div>
        ))}
      </div>
    </CardCanvas>
  );
}

/* ---------- Brainstorming: a shared doc edited by people and Keil AI (animated) ----------
   One 16s loop, all CSS:
   1.5-5s   Harshit types a new idea; his cursor rides the end of the text
   3-6s     Shashi's cursor comes in and selects "a free month"
   6-8s     Satyajit asks Keil AI for one more idea (panel on the right)
   8-9.5s   Keil AI thinks, then answers
   9.5-11s  the AI suggestion opens in the doc, outlined
   11-13s   Satyajit's cursor clicks Accept; the outline settles
   13-15.5s hold, then fade back */

const TB_CSS = `
.tb-cycle{animation:tb-cycle 16s infinite}
.tb-type{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:bottom;animation:tb-type 16s infinite}
.tb-caret{animation:tb-caret 16s infinite}
.tb-shashi{animation:tb-shashi 16s infinite}
.tb-sel{animation:tb-sel 16s infinite}
.tb-ask{animation:tb-ask 16s infinite}
.tb-think{animation:tb-think 16s infinite}
.tb-reply{animation:tb-reply 16s infinite}
.tb-open{display:grid;animation:tb-open 16s infinite}
.tb-ring{animation:tb-ring 16s infinite}
.tb-actions{animation:tb-actions 16s infinite}
.tb-accepted{animation:tb-accepted 16s infinite}
.tb-you{animation:tb-you 16s infinite}
.tb-press{animation:tb-press 16s infinite}
.tb-dot{animation:tb-dot 1.2s infinite}
.tb-dot:nth-child(2){animation-delay:.2s}.tb-dot:nth-child(3){animation-delay:.4s}
@keyframes tb-cycle{0%,95%{opacity:1}97.5%,98.5%{opacity:0}100%{opacity:1}}
@keyframes tb-type{0%,9%{max-width:0}31%,100%{max-width:calc(var(--spacing)*90)}}
@keyframes tb-caret{0%,5%{opacity:0}7%,95%{opacity:1}97%,100%{opacity:0}}
@keyframes tb-shashi{0%,18%{opacity:0;transform:translate(calc(var(--spacing)*40),calc(var(--spacing)*24))}22%{opacity:1}30%,95%{opacity:1;transform:none}97%,100%{opacity:0}}
@keyframes tb-sel{0%,31%{background:transparent}36%,95%{background:rgb(251 191 36 / .22)}97%,100%{background:transparent}}
@keyframes tb-ask{0%,37%{opacity:0;transform:translateY(8px)}41%,95%{opacity:1;transform:none}97%,100%{opacity:0}}
@keyframes tb-think{0%,44%{opacity:0}47%,54%{opacity:1}57%,100%{opacity:0}}
@keyframes tb-reply{0%,56%{opacity:0;transform:translateY(6px)}60%,95%{opacity:1;transform:none}97%,100%{opacity:0}}
@keyframes tb-open{0%,59%{grid-template-rows:0fr;opacity:0}66%,95%{grid-template-rows:1fr;opacity:1}97%,100%{grid-template-rows:0fr;opacity:0}}
@keyframes tb-ring{0%,77%{border-color:rgb(251 146 60 / .7);box-shadow:0 0 0 4px rgb(251 146 60 / .15)}81%,100%{border-color:transparent;box-shadow:none}}
@keyframes tb-actions{0%,78%{opacity:1}80%,100%{opacity:0}}
@keyframes tb-accepted{0%,79%{opacity:0}82%,95%{opacity:1}97%,100%{opacity:0}}
@keyframes tb-you{0%,66%{opacity:0;transform:translate(calc(var(--spacing)*-50),calc(var(--spacing)*30))}69%{opacity:1}75%,86%{opacity:1;transform:none}90%,100%{opacity:0;transform:none}}
@keyframes tb-press{0%,75%{transform:none}76.5%{transform:scale(.92)}78%,100%{transform:none}}
@keyframes tb-dot{0%,100%{opacity:.25}50%{opacity:1}}
`;

const TB_PEOPLE = {
  Satyajit: { photo: "/team/satyajit.jpg", color: "#38BDF8" },
  Harshit: { photo: "/team/harshit.jpg", color: "#A78BFA" },
  Shashi: { photo: "/team/shashi.png", color: "#FBBF24" },
} as const;
type TbPerson = keyof typeof TB_PEOPLE;

/** A collaborator's name flag with their avatar, in their colour. */
function TbFlag({ who, className = "" }: { who: TbPerson; className?: string }) {
  const p = TB_PEOPLE[who];
  return (
    <span
      className={`inline-flex w-max max-w-none shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full py-0.5 pl-0.5 pr-2.5 leading-normal font-semibold text-[#0D0E10] shadow-[0_6px_16px_rgba(0,0,0,0.25)] ${T[12]} ${className}`}
      style={{ background: p.color }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.photo} alt="" className="size-5 rounded-full object-cover" />
      {who}
    </span>
  );
}

/** A pointer cursor with the person's flag under it. */
function TbPointer({ who }: { who: TbPerson }) {
  return (
    <span className="pointer-events-none flex flex-col items-start">
      <svg viewBox="0 0 16 16" className="size-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" aria-hidden>
        <path d="M2 1.5 14 7.2 8.6 8.6 6.4 14z" fill={TB_PEOPLE[who].color} stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <TbFlag who={who} className="-mt-0.5 ml-3" />
    </span>
  );
}

function TbBullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-foreground/70" />
      <span className="min-w-0">{children}</span>
    </li>
  );
}

function BrainstormDoc() {
  return (
    <HeroCanvas>
      <style>{TB_CSS}</style>
      <EaRail active={3} />
      <div className="tb-cycle relative flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
          <PanelLeft className="size-4 text-muted-foreground" strokeWidth={1.8} />
          <FileText className="ml-2 size-4 text-sky-500" strokeWidth={1.8} />
          <span className={`font-semibold ${T[14]}`}>Acme launch ideas</span>
          <span className={`ml-auto text-muted-foreground ${T[12]}`}>Edited just now</span>
          <span className="flex -space-x-1.5">
            {(Object.keys(TB_PEOPLE) as TbPerson[]).map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p} src={TB_PEOPLE[p].photo} alt="" className="size-7 rounded-full object-cover ring-2" style={{ "--tw-ring-color": TB_PEOPLE[p].color } as React.CSSProperties} />
            ))}
          </span>
          <span className={`border border-border px-3 py-1.5 font-medium ${R.md} ${T[13]}`}>Share</span>
          <MoreVertical className="size-4 text-muted-foreground" />
        </div>

        <div className="relative flex min-h-0 flex-1">
          {/* The document */}
          <div className={`w-[calc(var(--spacing)*168)] shrink-0 pl-24 pt-10 leading-[1.6] ${T[15]}`}>
            <h1 className="font-display font-bold tracking-[-0.02em] text-[length:calc(var(--spacing)*9)] leading-[1.15]">Acme launch ideas</h1>
            <h2 className={`mt-7 font-semibold ${T[16]}`}>Goal</h2>
            <p className="mt-1.5 text-foreground/90">Get the first 100 sign-ups in launch week.</p>
            <h2 className={`mt-6 font-semibold ${T[16]}`}>Ideas</h2>
            <ul className="mt-2 space-y-2 text-foreground/90">
              {/* Shashi selects the end of the longest line, so her flag sits in clear space to the right */}
              <TbBullet>
                Post a launch thread on LinkedIn and in{" "}
                <span className="relative">
                  <span className={`tb-sel ${R.md}`}>two founder groups</span>
                  <span className="tb-shashi absolute left-full top-[60%] z-10 ml-1">
                    <TbPointer who="Shashi" />
                  </span>
                </span>
                .
              </TbBullet>
              <TbBullet>Offer early users a free month on the yearly plan.</TbBullet>
              <TbBullet>
                {/* Harshit typing */}
                <span className="tb-type">Run a live demo on launch day</span>
                {/* Flag beside the caret, on its own line, so it never covers the line above */}
                <span className="tb-caret relative inline-block h-[1.2em] w-0.5 translate-y-[0.2em] align-baseline" style={{ background: TB_PEOPLE.Harshit.color }}>
                  <TbFlag who="Harshit" className="absolute left-full top-1/2 ml-2 -translate-y-1/2" />
                </span>
              </TbBullet>
            </ul>

            {/* Keil AI suggestion, opening in place */}
            <div className="tb-open mt-2">
              <div className="min-h-0 overflow-hidden">
                <div className={`tb-ring relative flex gap-3 border-2 px-3 py-2.5 ${R.lg}`}>
                  <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-foreground/70" />
                  <div className="min-w-0 flex-1">
                    <span className="text-foreground/90">Add a referral link so each sign-up can invite a teammate.</span>
                    <div className={`mt-1.5 flex items-center gap-2 text-muted-foreground ${T[12]}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/keilhq.svg" alt="" className="size-3 dark:hidden" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/keilhq-white.svg" alt="" className="hidden size-3 dark:block" />
                      <span>Suggested by Keil AI, from last quarter&rsquo;s launch notes</span>
                      <span className="relative ml-auto inline-flex items-center">
                        <span className="tb-actions flex gap-1.5">
                          <span className={`border border-border px-2.5 py-0.5 ${R.md}`}>Dismiss</span>
                          <span className={`tb-press relative bg-foreground px-2.5 py-0.5 font-semibold text-background ${R.md}`}>
                            Accept
                            <span className="tb-you absolute left-1/2 top-1/2 z-10">
                              <TbPointer who="Satyajit" />
                            </span>
                          </span>
                        </span>
                        <span className="tb-accepted absolute right-0 inline-flex items-center gap-1 whitespace-nowrap font-medium text-copper">
                          <Check className="size-3.5" strokeWidth={2.6} />
                          Accepted
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h2 className={`mt-6 font-semibold ${T[16]}`}>Next steps</h2>
            <p className="mt-1.5 text-muted-foreground">Pick two ideas on Friday and assign owners.</p>
          </div>

          {/* Keil AI chat, beside the doc */}
          <div className="relative flex-1 pr-8 pt-10">
            <div className={`ml-auto w-[calc(var(--spacing)*92)] border border-border bg-card p-5 shadow-[0_16px_40px_rgba(0,0,0,0.3)] ${R.xl}`}>
              <div className="tb-ask flex gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={TB_PEOPLE.Satyajit.photo} alt="" className="size-9 shrink-0 rounded-full object-cover" />
                <div>
                  <div className={`font-semibold ${T[14]}`}>Satyajit</div>
                  <p className={`mt-0.5 leading-[1.5] text-foreground/90 ${T[14]}`}>
                    Suggest one more idea to get sign-ups. Use our past launch notes.
                  </p>
                </div>
              </div>
              <div className="relative mt-5 min-h-[calc(var(--spacing)*24)]">
                <div className={`tb-think absolute inset-x-0 top-0 flex items-center gap-2 text-muted-foreground ${T[13]}`}>
                  <span className="flex gap-1">
                    <span className="tb-dot size-1.5 rounded-full bg-foreground" />
                    <span className="tb-dot size-1.5 rounded-full bg-foreground" />
                    <span className="tb-dot size-1.5 rounded-full bg-foreground" />
                  </span>
                  Reading 3 launch docs
                </div>
                <div className="tb-reply flex gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/keilhq-white.svg" alt="" className="size-4 dark:hidden" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/keilhq.svg" alt="" className="hidden size-4 dark:block" />
                  </span>
                  <div>
                    <div className={`font-semibold ${T[14]}`}>Keil AI</div>
                    <p className={`mt-0.5 leading-[1.5] text-foreground/90 ${T[14]}`}>
                      Your last launch notes say referrals worked well. I added a referral idea under Ideas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}

/* Listing card version: static and sparse. Three ideas, one from Keil AI, one cursor. */
function BrainstormCard() {
  return (
    <CardCanvas>
      <div className="flex flex-1 flex-col px-9 pt-9">
        <div className="font-display font-bold tracking-[-0.02em] text-[length:calc(var(--spacing)*7.5)]">Acme launch ideas</div>
        <ul className={`mt-6 space-y-4 text-foreground/90 ${C[16]}`}>
          <TbBullet>Post a launch thread on LinkedIn</TbBullet>
          <TbBullet>
            Run a live demo on launch day
            <span className="relative ml-0.5 inline-block h-[1.2em] w-0.5 translate-y-[0.2em]" style={{ background: TB_PEOPLE.Harshit.color }}>
              <TbFlag who="Harshit" className="absolute left-full top-1/2 ml-2 -translate-y-1/2" />
            </span>
          </TbBullet>
        </ul>
        <div className={`mt-5 border-2 border-orange-400/60 px-4 py-3 ${R.lg} ${C[16]}`}>
          <div className="text-foreground/90">Add a referral link for each sign-up</div>
          <div className={`mt-1 text-muted-foreground ${C[12]}`}>Suggested by Keil AI</div>
        </div>
      </div>
    </CardCanvas>
  );
}

/* ---------- Files: drop files into a funnel, Keil AI files and indexes them (animated) ----------
   One 16s loop, all CSS:
   0.5-6s   six files fly from the drop area into the funnel, one by one
   ~2-7s    each lands in its folder on the right with an "Indexed" tick
   7.5s     "6 files indexed"
   8.5-10.5 a question is typed into Ask Keil AI
   10.5-12  Keil AI finds the file; its row lights up
   15-16    fade back to the start
   Units below are canvas --spacing units (4px on the 1280-wide canvas). */

type FmType = "ppt" | "mp4" | "pdf" | "xls" | "png" | "doc";
const FM_TYPE: Record<FmType, { label: string; tone: string }> = {
  ppt: { label: "PPT", tone: "bg-orange-300/15 text-orange-600 dark:text-orange-300" },
  mp4: { label: "MP4", tone: "bg-rose-300/15 text-rose-600 dark:text-rose-300" },
  pdf: { label: "PDF", tone: "bg-red-300/15 text-red-600 dark:text-red-300" },
  xls: { label: "XLS", tone: "bg-emerald-300/15 text-emerald-600 dark:text-emerald-300" },
  png: { label: "PNG", tone: "bg-sky-300/15 text-sky-600 dark:text-sky-300" },
  doc: { label: "DOC", tone: "bg-blue-300/15 text-blue-600 dark:text-blue-300" },
};

const FM_FILES: { name: string; type: FmType; folder: string; x: number; y: number }[] = [
  { name: "Acme pitch v3.pptx", type: "ppt", folder: "Sales", x: 8, y: 20 },
  { name: "Launch teaser.mp4", type: "mp4", folder: "Marketing", x: 38, y: 40 },
  { name: "Brand guidelines.pdf", type: "pdf", folder: "Design", x: 6, y: 62 },
  { name: "Q2 budget.xlsx", type: "xls", folder: "Finance", x: 40, y: 86 },
  { name: "Homepage mock.png", type: "png", folder: "Design", x: 8, y: 110 },
  { name: "Acme call notes.docx", type: "doc", folder: "Sales", x: 36, y: 132 },
];
const FM_FOLDERS = ["Sales", "Design", "Marketing", "Finance"];
const FM_MOUTH = { x: 96, y: 77 }; // where files enter the funnel
const FM_T0 = 0.5; // first file leaves at 0.5s
const FM_GAP = 0.9; // seconds between files
const FM_FLIGHT = 1.1;

const pc = (s: number) => `${((s / 16) * 100).toFixed(2)}%`;

const FM_CSS = (() => {
  let css = `
.fm-cycle{animation:fm-cycle 16s infinite}
@keyframes fm-cycle{0%,94%{opacity:1}96.5%,98%{opacity:0}100%{opacity:1}}
.fm-busy{animation:fm-busy 16s infinite}.fm-done{animation:fm-done 16s infinite}
@keyframes fm-busy{0%,46%{opacity:1}48%,100%{opacity:0}}
@keyframes fm-done{0%,46%{opacity:0}48%,95%{opacity:1}97%,100%{opacity:0}}
.fm-type{display:inline-block;overflow:hidden;white-space:nowrap;vertical-align:bottom;animation:fm-type 16s infinite}
@keyframes fm-type{0%,${pc(8.5)}{max-width:0}${pc(10.4)},${pc(15.2)}{max-width:calc(var(--spacing)*80)}${pc(15.6)},100%{max-width:0}}
.fm-ph{animation:fm-ph 16s infinite}
@keyframes fm-ph{0%,${pc(8.4)}{opacity:1}${pc(8.5)},${pc(15.5)}{opacity:0}${pc(15.6)},100%{opacity:1}}
.fm-think{animation:fm-think 16s infinite}
@keyframes fm-think{0%,${pc(10.5)}{opacity:0}${pc(10.7)},${pc(11.6)}{opacity:1}${pc(11.8)},100%{opacity:0}}
.fm-answer{animation:fm-answer 16s infinite}
@keyframes fm-answer{0%,${pc(11.7)}{opacity:0;transform:translateY(6px)}${pc(12.1)},${pc(15.2)}{opacity:1;transform:none}${pc(15.5)},100%{opacity:0}}
.fm-hit{animation:fm-hit 16s infinite}
@keyframes fm-hit{0%,${pc(11.9)}{background:transparent;box-shadow:none}${pc(12.3)},${pc(15.2)}{background:rgb(251 146 60 / .1);box-shadow:inset 0 0 0 1.5px rgb(251 146 60 / .6)}${pc(15.5)},100%{background:transparent;box-shadow:none}}
.fm-pulse{animation:fm-pulse 1.4s ease-in-out infinite}
@keyframes fm-pulse{0%,100%{opacity:.35}50%{opacity:1}}
`;
  FM_FILES.forEach((f, i) => {
    const t = FM_T0 + i * FM_GAP;
    const dx = FM_MOUTH.x - f.x;
    const dy = FM_MOUTH.y - f.y;
    css += `.fm-f${i}{animation:fm-f${i} 16s infinite}
@keyframes fm-f${i}{0%,${pc(t)}{opacity:1;transform:none}${pc(t + FM_FLIGHT * 0.8)}{opacity:1;transform:translate(calc(var(--spacing)*${dx}),calc(var(--spacing)*${dy})) scale(.7)}${pc(t + FM_FLIGHT)},${pc(15.3)}{opacity:0;transform:translate(calc(var(--spacing)*${dx + 6}),calc(var(--spacing)*${dy})) scale(.4)}${pc(15.4)}{opacity:0;transform:none}100%{opacity:1;transform:none}}
.fm-r${i}{animation:fm-r${i} 16s infinite}
@keyframes fm-r${i}{0%,${pc(t + FM_FLIGHT + 0.4)}{opacity:0;transform:translateX(-10px)}${pc(t + FM_FLIGHT + 0.8)},${pc(15.3)}{opacity:1;transform:none}${pc(15.5)},100%{opacity:0}}
`;
  });
  return css;
})();

function FmTile({ type, className = "size-8" }: { type: FmType; className?: string }) {
  const t = FM_TYPE[type];
  return (
    <span className={`grid shrink-0 place-items-center font-bold tracking-[0.02em] ${R.md} ${T[10]} ${t.tone} ${className}`}>{t.label}</span>
  );
}

function FilesFunnel() {
  return (
    <HeroCanvas>
      <style>{FM_CSS}</style>
      <EaRail active={3} />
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

/* Listing card version: static and sparse. Three files, the funnel, one folder. */
function FilesFunnelCard() {
  const files: FmType[] = ["ppt", "mp4", "pdf"];
  return (
    <CardCanvas>
      <div className="relative flex flex-1 items-center gap-6 px-9">
        <div className="flex flex-col gap-4">
          {files.map((t) => (
            <FmTile key={t} type={t} className="size-14" />
          ))}
        </div>
        <div className="relative h-[calc(var(--spacing)*70)] flex-1">
          <svg viewBox="0 0 80 106" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
            <path d="M0 0 L52 40 L80 44 L80 62 L52 66 L0 106 Z" className="fill-card stroke-border" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="absolute left-[38%] top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-foreground">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq-white.svg" alt="" className="size-7 dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq.svg" alt="" className="hidden size-7 dark:block" />
          </span>
        </div>
        <div className={`flex w-[calc(var(--spacing)*44)] flex-col gap-2 border border-border bg-card p-5 ${R.xl}`}>
          <FolderKanban className="size-7 text-muted-foreground" strokeWidth={1.6} />
          <span className={`mt-1 font-semibold ${C[18]}`}>Sales</span>
          <span className={`inline-flex items-center gap-1.5 text-copper ${C[14]}`}>
            <Check className="size-4" strokeWidth={2.6} />3 indexed
          </span>
        </div>
      </div>
    </CardCanvas>
  );
}

const HERO_VISUALS: Record<string, React.ComponentType> = {
  "fm-hero": FilesFunnel,
  "ea-hero": EngineerAgentActivity,
  "rm-hero": RoadmapGantt,
  "ds-hero": DailyReplan,
  "mc-hero": MeetingsHero,
  "tb-hero": BrainstormDoc,
};

const HERO_CARD_VISUALS: Record<string, React.ComponentType> = {
  "ea-hero": EngineerAgentCard,
  "rm-hero": RoadmapGanttCard,
  "ds-hero": DailyReplanCard,
  "mc-hero": MeetingsCard,
  "tb-hero": BrainstormCard,
  "fm-hero": FilesFunnelCard,
};

/** Small listing-card version of a hero; falls back to the full hero. */
export function UseCaseHeroCardVisual({ visualKey }: { visualKey: string }) {
  const Visual = HERO_CARD_VISUALS[visualKey] ?? HERO_VISUALS[visualKey];
  return Visual ? <Visual /> : null;
}

export function hasHeroVisual(key?: string): key is string {
  return !!key && key in HERO_VISUALS;
}

export function UseCaseHeroVisual({ visualKey }: { visualKey: string }) {
  const Visual = HERO_VISUALS[visualKey];
  return Visual ? <Visual /> : null;
}
