"use client";

import React from "react";
import {
  Activity,
  CalendarDays,
  Check,
  ChevronDown,
  FileText,
  Folder,
  ListChecks,
  ListTodo,
  Lock,
  MessageSquare,
  Mic,
  Pencil,
  Plus,
  Receipt,
  RefreshCw,
  Sparkles,
  Table2,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

/**
 * Faux UI for the Project management use case cards.
 *
 * Built from the real KeilHQ app screens in public/use-cases-mockups: always
 * dark, near-black surfaces with hairline borders, a violet accent for AI,
 * blue half-filled status dots, amber priority labels, green "Done" pills and
 * cyan confirm buttons. The palette is fixed on purpose, so the product looks
 * the same in light and dark site themes.
 */

/* ── Palette ──────────────────────────────────────────────────────────── */

const C = {
  surface: "bg-[#1b1b1d]",
  raised: "bg-[#232326]",
  text: "text-[#ededed]",
  muted: "text-[#8d8d93]",
  dim: "text-[#5c5c63]",
  hair: "border-white/[0.08]",
};

type Tone = "violet" | "green" | "amber" | "blue" | "gray";

const TAG: Record<Tone, string> = {
  violet: "bg-[#8b7cf6]/15 text-[#a99dfa] border-[#8b7cf6]/25",
  green: "bg-[#34d399]/10 text-[#4ade9f] border-[#34d399]/25",
  amber: "bg-[#f5b21b]/10 text-[#f5b21b] border-[#f5b21b]/25",
  blue: "bg-[#3b82f6]/10 text-[#6ea2f8] border-[#3b82f6]/25",
  gray: "bg-white/[0.05] text-[#a0a0a6] border-white/10",
};

/* ── Frame and small parts ────────────────────────────────────────────── */

/** The card shell. The foot fades out so the content reads as a longer page. */
function Frame({ children }: { children: React.ReactNode }) {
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

function Pane({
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

function Tag({ tone = "gray", children }: { tone?: Tone; children: React.ReactNode }) {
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

function Avatar({ initials, size = 5 }: { initials: string; size?: 5 | 6 }) {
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
function StatusDot({ kind }: { kind: Dot }) {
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
function Section({ children }: { children: React.ReactNode }) {
  return (
    <div className={`flex items-center gap-1.5 pb-1 pt-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${C.muted}`}>
      <ChevronDown className="size-2.5" />
      {children}
    </div>
  );
}

function TaskRow({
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

/* ── When many projects run together ──────────────────────────────────── */

/** Date pill with a hairline either side, as in the app's activity feed. */
function DateDivider({ children }: { children: React.ReactNode }) {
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

/** One project space: everything for the project sits inside it, members only. */
function Problem1() {
  const item = (Icon: LucideIcon, name: string, meta: string) => (
    <div className={`flex items-center justify-between gap-3 rounded-sm border ${C.hair} ${C.raised} px-2.5 py-1.5`}>
      <span className="inline-flex min-w-0 items-center gap-2">
        <span className="grid size-5 shrink-0 place-items-center rounded-sm border border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#6ea2f8]">
          <Icon className="size-3" />
        </span>
        <span className="truncate text-[11.5px] font-medium">{name}</span>
      </span>
      <span className={`whitespace-nowrap text-[10px] ${C.muted}`}>{meta}</span>
    </div>
  );
  return (
    <Pane
      icon={Folder}
      title="Website redesign"
      meta={
        <Tag tone="green">
          <Lock className="mr-1 size-2.5" /> Members only
        </Tag>
      }
    >
      <p className={`pb-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${C.muted}`}>Inside this project</p>
      <div className="flex flex-col gap-1.5">
        {item(ListTodo, "Tasks", "24 open")}
        {item(FileText, "Documents", "12 pages")}
        {item(Users, "CRM", "8 contacts")}
        {item(Receipt, "Finance", "5 invoices")}
        {item(MessageSquare, "Chat", "3 channels")}
      </div>
    </Pane>
  );
}

/** Only the AI summary block of the activity feed. */
function Problem2() {
  return (
    <Frame>
      <div className="flex flex-col gap-3 px-3.5 py-3">
        <DateDivider>December 7, 2026</DateDivider>
        <div className={`rounded-md border ${C.hair} ${C.raised} p-3`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="text-[11.5px] font-semibold">Daily Briefing</span>
              <Tag tone="violet">AI Summary</Tag>
              <span className={`inline-flex items-center gap-1 text-[9.5px] ${C.muted}`}>
                <Check className="size-2.5" /> 3
                <Users className="ml-1 size-2.5" /> 2
              </span>
            </div>
            <span className={`grid size-6 shrink-0 place-items-center rounded-sm border ${C.hair} ${C.muted}`}>
              <RefreshCw className="size-3" />
            </span>
          </div>
          <p className={`mt-2 text-[10.5px] leading-[1.55] ${C.muted}`}>
            On December 7, 2026, the team completed 3 tasks in Website redesign. Maya finished the homepage layout and
            Dev added checkout tokens. One task is blocked on sign-off, and no documents were updated.
          </p>
        </div>
      </div>
    </Frame>
  );
}

/** The activity timeline: who did what in the project. Kept to two short entries. */
function Problem3() {
  const entry = (
    initials: string,
    who: string,
    action: string,
    sub: string,
    child: { icon: LucideIcon; text: string },
    tag: React.ReactNode
  ) => (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2.5">
        <Avatar initials={initials} size={6} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-semibold">
            {who} <span className="font-medium text-[#a0a0a6]">{action}</span>
          </p>
          <p className={`truncate text-[9.5px] ${C.muted}`}>{sub}</p>
        </div>
        {tag}
      </div>
      <div className="relative ml-3 flex items-center gap-2 border-l border-white/10 py-0.5 pl-5">
        <span aria-hidden className="absolute left-0 top-1/2 h-px w-3.5 bg-white/10" />
        <span className="grid size-5 shrink-0 place-items-center rounded-sm border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]">
          <child.icon className="size-3" />
        </span>
        <span className="min-w-0 truncate text-[10.5px] font-medium">{child.text}</span>
      </div>
    </div>
  );
  return (
    <Frame>
      <div className="flex flex-col gap-3.5 px-3.5 py-3">
        <DateDivider>December 7, 2026</DateDivider>
        {entry(
          "MR",
          "Maya Rao",
          "completed a task",
          "Website redesign · 9:32 pm",
          { icon: Check, text: "Homepage layout" },
          <Tag tone="green">Done</Tag>
        )}
        {entry(
          "AI",
          "Keil agent",
          "updated a task",
          "Website redesign · 7:54 pm",
          { icon: Pencil, text: "Checkout tokens" },
          <Tag tone="blue">In progress</Tag>
        )}
      </div>
    </Frame>
  );
}

/* ── How it works ─────────────────────────────────────────────────────── */

function Step1() {
  const space = (name: string, meta: string, active?: boolean) => (
    <div
      className={`flex items-center justify-between gap-3 rounded-sm px-2 py-1.5 ${
        active ? "border-l-2 border-[#6366f1] bg-[#1d1d4a]" : ""
      }`}
    >
      <span className="inline-flex min-w-0 items-center gap-2">
        <Folder className={`size-3.5 shrink-0 ${active ? "text-[#a5b4fc]" : C.muted}`} />
        <span className={`truncate text-[11.5px] font-medium ${active ? "text-white" : ""}`}>{name}</span>
      </span>
      <span className={`text-[10px] ${C.muted}`}>{meta}</span>
    </div>
  );
  return (
    <Pane icon={Folder} title="Spaces" meta="Roles set">
      <div className="flex flex-col gap-0.5">
        {space("Website redesign", "3 members", true)}
        {space("Q4 launch", "5 members")}
        {space("Client onboarding", "2 members")}
        <div className={`flex items-center gap-2 px-2 py-1.5 text-[11px] ${C.dim}`}>
          <Plus className="size-3.5" /> New space
        </div>
      </div>
    </Pane>
  );
}

function Step2() {
  return (
    <Pane icon={Sparkles} title="project roadmap" meta="Keil AI">
      <div className="flex flex-col gap-2">
        <div className="self-end rounded-md bg-[#2a2a2d] px-3 py-1.5 text-[10.5px] leading-snug">
          Plan the Acme site: 2 weeks, 5 pages and a chatbot
        </div>
        <p className="text-[10.5px] leading-snug">
          Here&apos;s the <span className="font-semibold">roadmap</span> I&apos;ll set up:
        </p>
        <div className={`overflow-hidden rounded-sm border ${C.hair}`}>
          <div className={`grid grid-cols-[1.5fr_0.8fr_1fr] gap-2 px-2.5 py-1.5 text-[9.5px] font-medium ${C.raised}`}>
            <span>Milestone</span>
            <span>Window</span>
            <span>Owner</span>
          </div>
          <div className={`grid grid-cols-[1.5fr_0.8fr_1fr] gap-2 px-2.5 py-1.5 text-[10px] ${C.muted}`}>
            <span className="truncate">M1: Design and copy</span>
            <span>Days 1-2</span>
            <span>Shashi</span>
          </div>
        </div>
      </div>
    </Pane>
  );
}

function Step3() {
  return (
    <Pane icon={ListTodo} title="Tasks" meta="Website redesign">
      <Section>In progress</Section>
      <TaskRow kind="progress" right="Dec 12">Landing page</TaskRow>
      <TaskRow kind="blocked" right={<Tag tone="amber">Blocked by sign-off</Tag>}>API keys</TaskRow>
      <Section>Upcoming work</Section>
      <TaskRow kind="todo" right="Dec 14">Design review</TaskRow>
    </Pane>
  );
}

function Step4() {
  const item = (title: string, dim?: boolean) => (
    <div className={`flex items-center gap-2 rounded-sm border ${C.hair} ${C.raised} px-2 py-1.5 ${dim ? "opacity-55" : ""}`}>
      <span className={`inline-flex items-center gap-1 rounded bg-white/[0.06] px-1.5 py-1 text-[8.5px] font-semibold uppercase ${C.muted}`}>
        <ListChecks className="size-2.5" /> Task
      </span>
      <span className="min-w-0 flex-1 truncate text-[11px] font-medium">{title}</span>
      <span className={`grid size-5 place-items-center rounded border ${C.hair} ${C.muted}`}>
        <X className="size-3" />
      </span>
      <span className="grid size-5 place-items-center rounded bg-[#38bdf8] text-[#0b1b24]">
        <Check className="size-3" strokeWidth={3} />
      </span>
    </div>
  );
  return (
    <Pane icon={Mic} iconClass="text-[#f43f5e]" title="Weekly review" meta="Recorded">
      <div className="mb-2 flex items-center gap-2 text-[11px] font-medium">
        Identified Action Items <Tag tone="green">3 Items</Tag>
      </div>
      <div className="flex flex-col gap-1.5">
        {item("Send revised quote")}
        {item("Fix checkout bug")}
        {item("Update pricing page", true)}
      </div>
    </Pane>
  );
}

/* ── What you get ─────────────────────────────────────────────────────── */

function Out1() {
  return (
    <Pane icon={Activity} title="Activity" meta="All · Mine">
      <div className={`rounded-sm border ${C.hair} px-2.5 py-2`}>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium">Daily Briefing</span>
          <Tag tone="violet">AI Summary</Tag>
          <span className={`inline-flex items-center gap-1 text-[9.5px] ${C.muted}`}>
            <Check className="size-2.5" /> 3
            <Users className="ml-1 size-2.5" /> 2
          </span>
        </div>
        <p className={`mt-1.5 text-[10px] leading-[1.5] ${C.muted}`}>
          The team finished 3 tasks. One item is blocked on sign-off. No status questions were raised.
        </p>
      </div>
      <div className="mt-2.5 flex items-start gap-2">
        <Avatar initials="MR" size={6} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[11px] font-medium">Maya Rao <span className={C.dim}>•</span> Completed 3 tasks</span>
            <Tag tone="green">Done</Tag>
          </div>
          <span className={`text-[9.5px] ${C.muted}`}>3 completed · Website redesign · 12:45 pm</span>
        </div>
      </div>
    </Pane>
  );
}

function Out2() {
  const row = (title: string, tag: React.ReactNode, who?: string, dim?: boolean) => (
    <div className={`flex items-center justify-between gap-3 py-1.5 ${dim ? "opacity-55" : ""}`}>
      <span className="inline-flex min-w-0 items-center gap-2">
        {who ? <Avatar initials={who} /> : <StatusDot kind="done" />}
        <span className="truncate text-[11.5px] font-medium">{title}</span>
      </span>
      {tag}
    </div>
  );
  return (
    <Pane icon={Mic} iconClass="text-[#f43f5e]" title="Weekly call" meta="Summary">
      {row("Ship the redesign Friday", <Tag tone="violet">Decision</Tag>)}
      {row("Update pricing page", <Tag tone="green">Created</Tag>, "MR")}
      {row("Send the recap", <Tag tone="green">Created</Tag>, "PS")}
      {row("Book design review", <Tag tone="green">Created</Tag>, "DK", true)}
    </Pane>
  );
}

function Out3() {
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const weeks: { d: number; ev?: string; today?: boolean }[][] = [
    [{ d: 6 }, { d: 7 }, { d: 8 }, { d: 9 }, { d: 10, ev: "Review", today: true }, { d: 11, ev: "Kickoff" }, { d: 12 }],
    [{ d: 13 }, { d: 14 }, { d: 15 }, { d: 16 }, { d: 17, ev: "Review" }, { d: 18 }, { d: 19 }],
    [{ d: 20 }, { d: 21 }, { d: 22 }, { d: 23 }, { d: 24 }, { d: 25 }, { d: 26 }],
  ];
  return (
    <Pane icon={CalendarDays} title="December 2026" meta="Month" flush>
      <div className="grid grid-cols-7 border-b border-white/[0.06]">
        {days.map((d) => (
          <span key={d} className={`py-1 text-center text-[8px] font-medium tracking-wider ${C.muted}`}>
            {d}
          </span>
        ))}
      </div>
      {weeks.map((w, i) => (
        <div key={i} className="grid grid-cols-7">
          {w.map((c) => (
            <div key={c.d} className="h-[34px] border-b border-l border-white/[0.06] px-1 pt-1 first:border-l-0">
              {c.today ? (
                <span className="grid size-4 place-items-center rounded-full bg-[#5b5bd6] text-[8.5px] font-semibold text-white">
                  {c.d}
                </span>
              ) : (
                <span className="text-[9.5px] leading-4">{c.d}</span>
              )}
              {c.ev && (
                <span className="mt-0.5 flex items-center gap-0.5 rounded border border-[#8b7cf6]/25 bg-[#8b7cf6]/10 px-1 text-[7.5px] leading-3 text-[#b4bdfc]">
                  <span className="size-1.5 shrink-0 rounded-full border border-[#8b7cf6]" />
                  <span className="truncate">{c.ev}</span>
                </span>
              )}
            </div>
          ))}
        </div>
      ))}
    </Pane>
  );
}

function Out4() {
  const head = (label: string, tint: string, color: string, glyph: string) => (
    <span className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium ${tint}`}>
      <span className={`text-[9px] font-semibold ${color}`}>{glyph}</span>
      {label}
    </span>
  );
  const row = (a: string, b: string, dim?: boolean) => (
    <div className={`grid grid-cols-[1.2fr_1fr_0.9fr] border-t border-white/[0.06] ${dim ? "opacity-55" : ""}`}>
      <span className="bg-[#1b2036] px-2.5 py-1.5 text-[11px] font-medium">{a}</span>
      <span className={`bg-[#172620] px-2.5 py-1.5 text-[11px] ${C.muted}`}>{b}</span>
      <span className="bg-[#201c36] px-2.5 py-1.5">
        <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9.5px]">
          <span className="size-1.5 rounded-full bg-[#34d399]" /> Replaced
        </span>
      </span>
    </div>
  );
  return (
    <Pane icon={Table2} title="Works in place of" meta="3 tools" flush>
      <div className="grid grid-cols-[1.2fr_1fr_0.9fr]">
        {head("Tool", "bg-[#222a4a]", "text-[#6ea2f8]", "T")}
        {head("Now in", "bg-[#1b3a30]", "text-[#4ade9f]", "T")}
        {head("Status", "bg-[#2c2552]", "text-[#a99dfa]", "≡")}
      </div>
      {row("Task tracker", "Board")}
      {row("Wiki for briefs", "Pages")}
      {row("Status sheets", "Weekly summary", true)}
    </Pane>
  );
}

/* ── What is inside every project ─────────────────────────────────────── */

function Know1() {
  return (
    <Pane icon={ListTodo} title="Tasks and documents" meta={<Tag tone="green">Members only</Tag>}>
      <Section>In progress</Section>
      <TaskRow kind="progress" right="Dec 12">Landing page</TaskRow>
      <TaskRow kind="todo" right="Dec 14">Design review</TaskRow>
      <Section>Documents</Section>
      <TaskRow kind="done" dim right="Brief">Project brief</TaskRow>
    </Pane>
  );
}

function Know2() {
  const row = (Icon: LucideIcon, title: string, tag: React.ReactNode) => (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <span className="inline-flex min-w-0 items-center gap-2">
        <span className="grid size-5 shrink-0 place-items-center rounded-sm border border-[#3b82f6]/30 bg-[#3b82f6]/10 text-[#6ea2f8]">
          <Icon className="size-3" />
        </span>
        <span className="truncate text-[11.5px] font-medium">{title}</span>
      </span>
      {tag}
    </div>
  );
  return (
    <Pane icon={Receipt} title="CRM and finance" meta={<Tag tone="green">Members only</Tag>}>
      {row(Users, "Acme Ltd", <Tag tone="violet">Customer</Tag>)}
      {row(Users, "Northwind", <Tag tone="blue">Lead</Tag>)}
      {row(Receipt, "Invoice 104", <Tag tone="green">Paid</Tag>)}
      {row(Receipt, "Invoice 105", <Tag tone="amber">Due soon</Tag>)}
    </Pane>
  );
}

function Know3() {
  return (
    <Pane icon={MessageSquare} title="Chat and meetings" meta={<Tag tone="green">Members only</Tag>}>
      <div className="flex flex-col gap-2.5">
        <div className="flex items-start gap-2">
          <Avatar initials="MR" />
          <div className="min-w-0">
            <span className="text-[10.5px] font-semibold">Maya Rao</span>
            <p className="text-[11px] leading-snug">Homepage layout is ready for review.</p>
          </div>
        </div>
        <div className={`flex items-center justify-between gap-3 rounded-sm border ${C.hair} ${C.raised} px-2.5 py-1.5`}>
          <span className="inline-flex items-center gap-2 text-[11px] font-medium">
            <Mic className="size-3.5 text-[#f43f5e]" /> Weekly review
          </span>
          <Tag tone="green">3 tasks suggested</Tag>
        </div>
      </div>
    </Pane>
  );
}

export const PM_VISUALS: Record<string, () => React.ReactNode> = {
  "pm-problem-1": () => <Problem1 />,
  "pm-problem-2": () => <Problem2 />,
  "pm-problem-3": () => <Problem3 />,
  "pm-step-1": () => <Step1 />,
  "pm-step-2": () => <Step2 />,
  "pm-step-3": () => <Step3 />,
  "pm-step-4": () => <Step4 />,
  "pm-out-1": () => <Out1 />,
  "pm-out-2": () => <Out2 />,
  "pm-out-3": () => <Out3 />,
  "pm-out-4": () => <Out4 />,
  "pm-know-1": () => <Know1 />,
  "pm-know-2": () => <Know2 />,
  "pm-know-3": () => <Know3 />,
};
