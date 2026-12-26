import React from "react";
import { ListTodo, MessageSquare, Mic, Receipt, Users, type LucideIcon } from "lucide-react";
import { Pane, Tag, Section, TaskRow, Avatar } from "./_parts";
import { C } from "./_palette";

export function Know1() {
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

export function Know2() {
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

export function Know3() {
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
