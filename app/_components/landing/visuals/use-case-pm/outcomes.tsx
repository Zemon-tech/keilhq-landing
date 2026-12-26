import React from "react";
import { Activity, CalendarDays, Check, Mic, Table2, Users } from "lucide-react";
import { Pane, Tag, Avatar, StatusDot } from "./_parts";
import { C } from "./_palette";

export function Out1() {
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

export function Out2() {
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

export function Out3() {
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

export function Out4() {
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
