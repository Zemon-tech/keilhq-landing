import React from "react";
import {
  Check,
  FileText,
  Folder,
  ListTodo,
  Lock,
  MessageSquare,
  Pencil,
  Receipt,
  RefreshCw,
  Users,
  type LucideIcon,
} from "lucide-react";
import { C } from "./_palette";
import { Pane, Tag, Frame, DateDivider, Avatar } from "./_parts";

/** One project space: everything for the project sits inside it, members only. */
export function Problem1() {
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
export function Problem2() {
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
export function Problem3() {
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
