import { Check, Folder, ListChecks, ListTodo, Mic, Plus, Sparkles, X } from "lucide-react";
import { C } from "./_palette";
import { Pane, Section, TaskRow, Tag } from "./_parts";

export function Step1() {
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

export function Step2() {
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

export function Step3() {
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

export function Step4() {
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
