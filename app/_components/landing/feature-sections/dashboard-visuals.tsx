"use client";

import React from "react";
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderKanban,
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
  Terminal,
  Users,
} from "lucide-react";

import { USE_CASE_VISUALS } from "./use-case-visuals";

function DaySnapshotVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3.5 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-copper" />
          <span className="text-[12px] font-semibold text-foreground tracking-tight">
            Today&apos;s Command Center
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground font-medium">
          3 items need attention
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-sm border border-border/80 bg-card/60 p-3 flex flex-col gap-1">
          <span className="text-[10.5px] font-medium text-muted-foreground">Current Focus</span>
          <span className="text-[12.5px] font-semibold text-foreground leading-snug">
            Finalize Q4 release spec
          </span>
          <span className="text-[10.5px] text-copper font-medium mt-0.5">
            Due 2:00 PM · Deep work
          </span>
        </div>
        <div className="rounded-sm border border-border/80 bg-card/60 p-3 flex flex-col gap-1">
          <span className="text-[10.5px] font-medium text-muted-foreground">Urgent Blockers</span>
          <span className="text-[12.5px] font-semibold text-foreground leading-snug">
            2 tasks waiting on review
          </span>
          <span className="text-[10.5px] text-clay dark:text-sandstone font-medium mt-0.5">
            Auth PR &amp; billing check
          </span>
        </div>
      </div>

      <div className="rounded-sm border border-border/80 bg-card/40 p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <MessageSquare className="size-3.5 text-indigo dark:text-sandstone" />
            2 replies waiting
          </span>
          <span className="text-muted-foreground">Northstar, Acme</span>
        </div>
        <div className="flex items-center justify-between text-[11px] border-t border-border/60 pt-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Calendar className="size-3.5 text-marigold" />
            Up next: Client sync
          </span>
          <span className="text-muted-foreground">3:30 PM</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5 pt-1">
        {[
          { label: "Docs", val: "4 updated" },
          { label: "Meetings", val: "2 notes" },
          { label: "Deals", val: "$42k open" },
          { label: "Finance", val: "1 overdue" },
        ].map((pulse) => (
          <div
            key={pulse.label}
            className="rounded-md bg-muted/70 px-2 py-1.5 flex flex-col"
          >
            <span className="text-[10px] text-muted-foreground">{pulse.label}</span>
            <span className="text-[11px] font-semibold text-foreground truncate">{pulse.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function WorkspaceAiVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="rounded-sm border border-border bg-card/70 px-3.5 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="size-3.5 text-copper shrink-0" />
          <span className="text-[12px] text-foreground font-medium truncate">
            Catch me up on yesterday&apos;s client call and flag blockers
          </span>
        </div>
        <span className="size-5 rounded-md bg-primary text-primary-foreground flex items-center justify-center shrink-0">
          <ArrowRight className="size-3" />
        </span>
      </div>

      <div className="rounded-sm border border-border/80 bg-card/40 p-3.5 flex flex-col gap-2.5">
        <p className="text-[12px] leading-relaxed text-foreground/90">
          From <span className="font-semibold text-foreground">Acme Q4 Sync</span>, Maya approved
          the onboarding timeline. One blocker remains: API key rotation needs sign-off before Friday.
        </p>

        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-copper/10 text-copper text-[10.5px] font-medium">
            <Mic className="size-3" /> Client Call · Yesterday
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted text-foreground/80 text-[10.5px] font-medium">
            <FolderKanban className="size-3" /> Task #142
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted text-foreground/80 text-[10.5px] font-medium">
            <FileText className="size-3" /> Onboarding Spec
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-sm border border-copper/25 bg-copper/[0.06] px-3 py-2 text-[11px]">
        <span className="font-medium text-foreground">Drafted 2 follow-up tasks for Friday</span>
        <span className="px-2.5 py-1 rounded-md bg-primary text-primary-foreground font-medium text-[10.5px]">
          Review &amp; create
        </span>
      </div>
    </div>
  );
}

function AskBusinessVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="rounded-sm border border-border bg-card/70 px-3 py-2 flex items-center gap-2">
        <Sparkles className="size-3.5 text-copper shrink-0" />
        <span className="text-[11.5px] text-foreground font-medium">
          Which retainers have an overdue invoice and a call this week?
        </span>
      </div>

      <div className="flex flex-col divide-y divide-border/70 rounded-sm border border-border/80 bg-card/30 overflow-hidden">
        {[
          {
            client: "Northstar Studio",
            invoice: "$4,800 · 6d overdue",
            call: "Thu 11:00 AM",
            tone: "text-clay dark:text-sandstone",
          },
          {
            client: "Verve Commerce",
            invoice: "$3,200 · 2d overdue",
            call: "Fri 2:30 PM",
            tone: "text-marigold",
          },
        ].map((row) => (
          <div key={row.client} className="px-3.5 py-2.5 flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-[12px] font-semibold text-foreground">{row.client}</span>
              <span className={`text-[10.5px] font-medium ${row.tone}`}>{row.invoice}</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted text-[10.5px] font-medium text-foreground/85">
              <Calendar className="size-3 text-muted-foreground" />
              {row.call}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StayInControlVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-copper">
          <ShieldCheck className="size-3.5" /> Confirmation required
        </span>
        <span className="text-[10.5px] text-muted-foreground">3 proposed changes</span>
      </div>

      <div className="rounded-sm border border-border bg-card/50 p-3 flex flex-col gap-2 text-[11.5px]">
        <div className="flex items-center justify-between">
          <span className="text-foreground font-medium">Move Q4 Spec Review → Thu 10:00 AM</span>
          <span className="text-[10.5px] text-muted-foreground">Calendar</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-foreground font-medium">Create 2 tasks from Acme Call</span>
          <span className="text-[10.5px] text-muted-foreground">Tasks</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        <span className="px-3 py-1.5 rounded-md border border-border text-[11px] font-medium text-muted-foreground">
          Edit
        </span>
        <span className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold inline-flex items-center gap-1">
          <Check className="size-3" /> Approve changes
        </span>
      </div>
    </div>
  );
}

function MorningClarityVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-clay dark:text-sandstone">
          <AlertCircle className="size-3.5" /> Blocked (2)
        </span>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Release sign-off waiting on QA
        </div>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Stripe webhook secret rotation
        </div>
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo dark:text-sandstone">
          <MessageSquare className="size-3.5" /> Waiting reply (2)
        </span>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Maya: &ldquo;Ready for Thursday?&rdquo;
        </div>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Alex: &ldquo;Updated pricing tier&rdquo;
        </div>
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-copper">
          <Clock className="size-3.5" /> Due next (2)
        </span>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Send Q4 onboarding deck · 2 PM
        </div>
        <div className="rounded-md bg-muted/70 p-2 text-[11px] font-medium text-foreground">
          Review retainer invoice · 4 PM
        </div>
      </div>
    </div>
  );
}

function DashboardSavedThreadsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
        <span>Saved AI threads</span>
        <span className="text-copper font-medium">@tagged</span>
      </div>
      {[
        { title: "Q4 Launch Rollout", tag: "@Release-Spec" },
        { title: "Acme Retainer Prep", tag: "@Sales-Agent" },
      ].map((thread) => (
        <div
          key={thread.title}
          className="flex items-center justify-between gap-2 rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <span className="font-medium text-foreground truncate">{thread.title}</span>
          <span className="text-[10px] text-copper font-medium shrink-0">{thread.tag}</span>
        </div>
      ))}
    </div>
  );
}

function WorkspacePulseVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      {[
        { icon: FileText, label: "Docs", meta: "Q4 Spec edited 12m ago", badge: "Doc" },
        { icon: Mic, label: "Meetings", meta: "Client sync summary ready", badge: "AI" },
        { icon: Users, label: "CRM", meta: "Northstar moved to Proposal", badge: "$18k" },
        { icon: Receipt, label: "Finances", meta: "2 invoices cleared today", badge: "Paid" },
      ].map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="flex items-center justify-between gap-2 rounded-md bg-card/60 px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Icon className="size-3.5 text-copper shrink-0" />
              <span className="text-[11px] font-medium text-foreground truncate">{item.meta}</span>
            </div>
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
              {item.badge}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function PromptQuestionsVisual() {
  return (
    <div className="w-full flex flex-col gap-2 text-left">
      {[
        "What's blocking this week's release?",
        "Catch me up on yesterday's client call",
        "Which retainers have an overdue invoice?",
      ].map((q, idx) => (
        <div
          key={q}
          className={`rounded-sm border px-3 py-2 text-[11px] flex items-center justify-between gap-2 ${
            idx === 0
              ? "border-copper/40 bg-background text-foreground font-medium shadow-xs"
              : "border-border/80 bg-background/80 text-muted-foreground"
          }`}
        >
          <span className="truncate">{q}</span>
          <Sparkles className="size-3 text-copper shrink-0" />
        </div>
      ))}
    </div>
  );
}

function ContextPullVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
        <span>Matched workspace sources</span>
        <span className="text-copper font-medium">3 verified</span>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground flex items-center gap-2">
          <FileText className="size-3 text-indigo dark:text-sandstone" />
          Release Checklist v3
        </div>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground flex items-center gap-2">
          <Mic className="size-3 text-copper" />
          Acme Call · 14:20 timestamp
        </div>
      </div>
    </div>
  );
}

function ConversationActionVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left">
      <div className="flex-1 rounded-md border border-border bg-card/70 px-3 py-2.5 flex items-center gap-2">
        <Sparkles className="size-3.5 text-copper shrink-0" />
        <span className="text-[11.5px] font-medium text-foreground">
          &ldquo;Draft a rollout plan, schedule 3 tasks, and update Northstar&apos;s deal.&rdquo;
        </span>
      </div>

      <ArrowRight className="size-4 text-muted-foreground shrink-0 self-center rotate-90 sm:rotate-0" />

      <div className="flex flex-col gap-1.5 shrink-0 min-w-[180px]">
        {[
          "Rollout plan doc created",
          "3 tasks scheduled this week",
          "Deal stage → Active",
        ].map((done) => (
          <div
            key={done}
            className="flex items-center gap-1.5 text-[11px] font-medium text-foreground"
          >
            <CheckCircle2 className="size-3.5 text-copper shrink-0" />
            <span>{done}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrustGroundedVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="text-[11px] font-medium text-foreground bg-card/80 rounded-md px-2.5 py-1.5 border border-border/70">
        Reading live workspace context
      </div>
      <div className="grid grid-cols-2 gap-1.5 text-[10.5px]">
        {[
          { label: "Tasks", icon: FolderKanban },
          { label: "Docs", icon: FileText },
          { label: "CRM", icon: Users },
          { label: "Finances", icon: Receipt },
        ].map((src) => {
          const Icon = src.icon;
          return (
            <div
              key={src.label}
              className="flex items-center gap-1.5 rounded-md bg-muted/70 px-2 py-1.5 font-medium text-foreground"
            >
              <Icon className="size-3 text-copper shrink-0" />
              <span>{src.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TrustPermissionsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="size-3.5 text-copper" /> Role-scoped access
        </span>
        <span className="text-[10px] text-copper">Enforced</span>
      </div>
      <div className="flex flex-col gap-1.5 text-[10.5px]">
        <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5">
          <span className="text-foreground font-medium">Engineering &amp; Docs</span>
          <span className="text-copper font-medium">Allowed</span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5">
          <span className="text-muted-foreground">Private Payroll Ledger</span>
          <span className="text-muted-foreground">Restricted</span>
        </div>
      </div>
    </div>
  );
}

function TrustControlVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-foreground">Proposed update</span>
        <span className="px-1.5 py-0.5 rounded bg-marigold/15 text-marigold text-[10px] font-medium">
          Pending
        </span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-2 text-[11px] text-foreground/90">
        Create 3 tasks &amp; reschedule 2 PM sync
      </div>
      <div className="flex items-center justify-end gap-1.5">
        <span className="px-2 py-1 rounded border border-border text-[10px] text-muted-foreground">
          Cancel
        </span>
        <span className="px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10px] font-semibold">
          Confirm
        </span>
      </div>
    </div>
  );
}

function StageApprovalCard({
  heading,
  meta,
  items,
  actionLabel,
}: {
  heading: string;
  meta: string;
  items: { title: string; detail: string; status: string }[];
  actionLabel: string;
}) {
  return (
    <div className="w-full max-w-[680px] mx-auto rounded-sm border border-border bg-background p-5 sm:p-6 shadow-[0_8px_24px_rgba(23,21,20,0.12)] text-left flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3.5">
        <div>
          <h4 className="font-display text-[15px] sm:text-[16px] font-semibold text-foreground tracking-tight">
            {heading}
          </h4>
          <p className="text-[11.5px] text-muted-foreground mt-0.5">{meta}</p>
        </div>
        <span className="px-3.5 py-1.5 rounded-md bg-primary text-primary-foreground text-[12px] font-medium inline-flex items-center gap-1.5">
          <Check className="size-3.5" /> {actionLabel}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-3 rounded-sm border border-border/80 bg-card/60 px-3.5 py-2.5"
          >
            <div className="flex flex-col min-w-0">
              <span className="text-[12.5px] font-medium text-foreground truncate">
                {item.title}
              </span>
              <span className="text-[11px] text-muted-foreground truncate">{item.detail}</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-copper/12 text-copper text-[10.5px] font-medium shrink-0">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PmViewsSwitcherVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col gap-3 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
        <span className="text-[11.5px] font-semibold text-foreground">Q4 Client Portal Sprint</span>
        <div className="inline-flex items-center gap-1 rounded-md bg-muted/80 p-0.5 text-[10.5px]">
          {["Board", "List", "Calendar", "Timeline"].map((view, idx) => (
            <span
              key={view}
              className={`px-2 py-0.5 rounded font-medium ${
                idx === 0
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {view}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { col: "To Do", task: "Design empty states", tag: "UI" },
          { col: "In Progress", task: "Wire Stripe webhooks", tag: "API" },
          { col: "Done", task: "Approve Q4 spec", tag: "Signed off" },
        ].map((item) => (
          <div
            key={item.col}
            className="rounded-md border border-border/80 bg-card/60 p-2.5 flex flex-col gap-1.5"
          >
            <span className="text-[10px] font-medium text-muted-foreground">{item.col}</span>
            <span className="text-[11px] font-medium text-foreground leading-snug">{item.task}</span>
            <span className="text-[10px] font-medium text-copper">{item.tag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PmAttachedContextVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground pb-1 border-b border-border/60">
        <span>Task #148 · Auth handoff</span>
        <span className="text-[10px] text-copper font-medium">3 linked</span>
      </div>
      {[
        { icon: FileText, label: "Onboarding Spec v3", meta: "Doc" },
        { icon: Mic, label: "Client call decision · 14:10", meta: "Meeting" },
        { icon: GitPullRequest, label: "PR #219 · Session cookie", meta: "Code" },
      ].map((row) => {
        const Icon = row.icon;
        return (
          <div
            key={row.label}
            className="flex items-center justify-between gap-2 rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
          >
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground truncate">
              <Icon className="size-3 text-copper shrink-0" />
              <span className="truncate">{row.label}</span>
            </span>
            <span className="text-[10px] text-muted-foreground shrink-0">{row.meta}</span>
          </div>
        );
      })}
    </div>
  );
}

function PmBlockersApprovalVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left">
      <div className="flex-1 rounded-md border border-clay/30 bg-clay/[0.06] dark:border-sandstone/30 dark:bg-sandstone/[0.08] px-3 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <AlertCircle className="size-3.5 text-clay dark:text-sandstone shrink-0" />
          <span className="text-[11.5px] font-medium text-foreground truncate">
            Waiting on Maya · Design sign-off due Thu 4:00 PM
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-marigold/15 text-marigold text-[10px] font-medium shrink-0">
          Blocked
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="px-3 py-1.5 rounded-md border border-border text-[11px] font-medium text-muted-foreground">
          Remind
        </span>
        <span className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold inline-flex items-center gap-1">
          <Check className="size-3" /> Approve step
        </span>
      </div>
    </div>
  );
}

function PmNoBrokenHandoffsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="rounded-md bg-card/80 border border-border/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground flex items-center gap-1.5">
        <Mic className="size-3 text-copper shrink-0" />
        <span>Discovery Call · Acme</span>
      </div>
      <div className="flex items-center justify-center text-muted-foreground">
        <ArrowRight className="size-3 rotate-90" />
      </div>
      <div className="rounded-md bg-copper/[0.08] border border-copper/25 px-2.5 py-2 text-[11px] font-medium text-foreground flex items-center justify-between">
        <span>3 deliverables + spec linked</span>
        <CheckCircle2 className="size-3.5 text-copper shrink-0" />
      </div>
    </div>
  );
}

function PmFewerMeetingsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Project Pulse</span>
        <span className="text-[10px] text-copper font-medium">78% on track</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
        <div className="h-full w-[78%] rounded-full bg-copper" />
      </div>
      <div className="flex items-center justify-between text-[10.5px] text-muted-foreground pt-0.5">
        <span>14 done · 1 blocked</span>
        <span>Updated 4m ago</span>
      </div>
    </div>
  );
}

function PmClearBoundariesVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <Users className="size-3 text-copper" /> Company Sprint
        </span>
        <span className="text-[10px] text-muted-foreground">Open</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <Lock className="size-3 text-indigo dark:text-sandstone" /> Acme Retainer
        </span>
        <span className="text-[10px] text-copper font-medium">Private · 4</span>
      </div>
    </div>
  );
}

function PmStageCard({
  heading,
  meta,
  badge,
  rows,
}: {
  heading: string;
  meta: string;
  badge: string;
  rows: { left: string; middle: string; right: string }[];
}) {
  return (
    <div className="w-full max-w-[680px] mx-auto rounded-sm border border-border bg-background p-5 sm:p-6 shadow-[0_8px_24px_rgba(23,21,20,0.12)] text-left flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3.5">
        <div>
          <h4 className="font-display text-[15px] sm:text-[16px] font-semibold text-foreground tracking-tight">
            {heading}
          </h4>
          <p className="text-[11.5px] text-muted-foreground mt-0.5">{meta}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-card border border-border text-[11.5px] font-medium text-foreground">
          {badge}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {rows.map((row) => (
          <div
            key={row.left}
            className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto] items-center gap-3 rounded-sm border border-border/80 bg-card/60 px-3.5 py-2.5 text-[12px]"
          >
            <span className="font-medium text-foreground truncate">{row.left}</span>
            <span className="hidden sm:inline text-[11px] text-muted-foreground">{row.middle}</span>
            <span className="px-2 py-0.5 rounded bg-copper/12 text-copper text-[10.5px] font-medium shrink-0">
              {row.right}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MotionPagesFoldersVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-medium text-muted-foreground pb-1 border-b border-border/60">
          Acme Portal · Knowledge Base
        </span>
        {[
          { icon: Folder, label: "Specs & Proposals", meta: "6 pages" },
          { icon: FileText, label: "Q4 Onboarding SOP", meta: "AI edited" },
          { icon: FileText, label: "Client Kickoff Notes", meta: "Shared" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground truncate">
                <Icon className="size-3 text-copper shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="text-[10px] text-muted-foreground shrink-0">{item.meta}</span>
            </div>
          );
        })}
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col justify-between gap-2">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-copper">
            <Sparkles className="size-3" /> AI Writing Help
          </span>
          <p className="text-[11px] leading-relaxed text-foreground/90">
            &ldquo;Turn these bullet points into a client-ready Q4 proposal with milestones.&rdquo;
          </p>
        </div>
        <div className="flex items-center justify-between border-t border-border/60 pt-2 text-[10.5px]">
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <Globe className="size-3" /> Read-only link ready
          </span>
          <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground font-medium">
            Share
          </span>
        </div>
      </div>
    </div>
  );
}

function MotionFilesVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      {[
        { name: "Q4-Architecture.pdf", size: "2.4 MB", tag: "PDF" },
        { name: "Retainer-Model.xlsx", size: "480 KB", tag: "Sheet" },
        { name: "Brand-Assets-v2.png", size: "1.8 MB", tag: "Preview" },
      ].map((file) => (
        <div
          key={file.name}
          className="flex items-center justify-between gap-2 rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <div className="flex items-center gap-2 min-w-0">
            <FileSpreadsheet className="size-3.5 text-copper shrink-0" />
            <span className="font-medium text-foreground truncate">{file.name}</span>
          </div>
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-muted text-muted-foreground shrink-0">
            {file.tag}
          </span>
        </div>
      ))}
    </div>
  );
}

function MotionFormsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between border-b border-border/60 pb-1.5">
        <span className="text-[11px] font-semibold text-foreground">Client Intake Form</span>
        <span className="text-[10px] text-copper font-medium">Live in Motion</span>
      </div>
      <div className="flex flex-col gap-1.5 text-[10.5px]">
        <div className="rounded bg-card/70 px-2.5 py-1.5 text-foreground/85">
          Project scope &amp; target launch date
        </div>
        <div className="rounded bg-card/70 px-2.5 py-1.5 text-foreground/85">
          Upload brand guidelines (PDF)
        </div>
      </div>
      <div className="text-[10px] text-muted-foreground">
        Submissions route straight to project folder →
      </div>
    </div>
  );
}

function MotionMeetingRecorderVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
          <Mic className="size-3.5 text-copper" /> Client Sync · 24m
        </span>
        <span className="px-1.5 py-0.5 rounded bg-copper/12 text-copper text-[10px] font-medium">
          EN + HI
        </span>
      </div>
      <p className="text-[11px] text-muted-foreground leading-snug">
        Summary ready · 3 action items extracted from transcript.
      </p>
      <div className="flex items-center justify-between rounded bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="font-medium text-foreground">Create tasks from call</span>
        <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground font-medium">
          1-click
        </span>
      </div>
    </div>
  );
}

function MotionConnectedToolsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      {[
        { name: "Google Drive", status: "Linked · No copies" },
        { name: "Microsoft 365 / OneDrive", status: "Edit Word & Excel" },
        { name: "Notion", status: "Two-way sync" },
      ].map((tool) => (
        <div
          key={tool.name}
          className="flex items-center justify-between gap-2 rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Link2 className="size-3 text-copper shrink-0" />
            {tool.name}
          </span>
          <span className="text-[10px] text-muted-foreground shrink-0">{tool.status}</span>
        </div>
      ))}
    </div>
  );
}

function MotionTrustFindVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground border-b border-border/60 pb-1.5">
        Tied to Acme Retainer
      </div>
      <div className="flex flex-col gap-1.5 text-[10.5px]">
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 font-medium text-foreground">
          Spec · Notion synced
        </div>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 font-medium text-foreground">
          Deck · Google Drive link
        </div>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 font-medium text-foreground">
          Call · Yesterday&apos;s notes
        </div>
      </div>
    </div>
  );
}

function MotionTrustAccessVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Globe className="size-3.5 text-copper" /> Client Read-Only
        </span>
        <span className="text-[10px] text-copper">Active</span>
      </div>
      <div className="flex flex-col gap-1.5 text-[10.5px]">
        <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5">
          <span className="text-foreground font-medium">Proposal &amp; Call Notes</span>
          <span className="text-copper font-medium">Shared</span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5">
          <span className="text-muted-foreground">Internal Margin Sheet</span>
          <span className="text-muted-foreground">Private</span>
        </div>
      </div>
    </div>
  );
}

function MotionTrustMeetingsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Call → Next Steps</span>
        <span className="text-[10px] text-copper font-medium">Ready in 4s</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-2 text-[11px] text-foreground/90">
        2 decisions summarized · 3 tasks queued
      </div>
      <div className="flex justify-end">
        <span className="px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10px] font-semibold inline-flex items-center gap-1">
          <Check className="size-3" /> Approve steps
        </span>
      </div>
    </div>
  );
}

function ChatChannelsDmsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground"># acme-q4-launch</span>
        <span className="text-[10.5px] text-copper font-medium">Project channel · 5 members</span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="rounded-sm border border-border/80 bg-card/60 p-3 flex flex-col gap-1">
          <div className="flex items-center justify-between text-[10.5px]">
            <span className="font-semibold text-foreground">Maya</span>
            <span className="text-muted-foreground">10:14 AM</span>
          </div>
          <p className="text-[11.5px] text-foreground/90 leading-snug">
            Updated the onboarding spec, ready for engineering sign-off.
          </p>
        </div>

        <div className="rounded-sm border border-border/80 bg-card/40 p-3 flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <FileText className="size-3.5 text-copper" /> Onboarding-Spec-v3.md
          </span>
          <span className="text-[10px] text-muted-foreground">3 replies</span>
        </div>
      </div>
    </div>
  );
}

function ChatSmartAlertsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
          <Bell className="size-3.5 text-copper" /> Inbox Alerts
        </span>
        <span className="text-[10.5px] font-medium text-copper">Mark all read</span>
      </div>

      {[
        { label: "Alex assigned Task #148 to you", tag: "Task", time: "2m" },
        { label: "Maya shared Q4 Proposal with you", tag: "Doc", time: "14m" },
        { label: "Client sync starts in 30 mins", tag: "Due", time: "Now" },
      ].map((alert) => (
        <div
          key={alert.label}
          className="flex items-center justify-between gap-2 rounded-sm border border-border/80 bg-card/60 px-3 py-2 text-[11px]"
        >
          <span className="font-medium text-foreground truncate">{alert.label}</span>
          <span className="px-1.5 py-0.5 rounded bg-muted text-muted-foreground text-[10px] shrink-0">
            {alert.tag} · {alert.time}
          </span>
        </div>
      ))}
    </div>
  );
}

function ChatTalkInContextVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-medium text-muted-foreground">Project Spaces</span>
        {[
          { name: "# sprint-v2-release", unread: "2" },
          { name: "# acme-retainer", unread: "1" },
          { name: "DM · Alex Rivera", unread: "" },
        ].map((ch) => (
          <div
            key={ch.name}
            className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
          >
            <span className="font-medium text-foreground truncate">{ch.name}</span>
            {ch.unread && (
              <span className="px-1.5 py-0.2 rounded-full bg-copper text-white text-[9.5px] font-semibold">
                {ch.unread}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col justify-between gap-2">
        <div className="flex flex-col gap-1">
          <span className="text-[10.5px] font-semibold text-copper">Linked to Deliverable</span>
          <p className="text-[11px] text-foreground/90 leading-snug">
            Decision from thread pinned directly to <span className="font-semibold">Task #142</span>.
          </p>
        </div>
        <span className="text-[10px] text-muted-foreground">Zero lost context</span>
      </div>
    </div>
  );
}

function ChatWaitingRepliesVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
        <span>Waiting on your reply</span>
        <span className="text-copper font-medium">2 direct</span>
      </div>
      {[
        { from: "Maya", msg: "\"Can we ship the billing fix today?\"" },
        { from: "Northstar", msg: "\"Uploaded the updated brand deck\"" },
      ].map((item) => (
        <div key={item.from} className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
          <span className="font-semibold text-foreground">{item.from}: </span>
          <span className="text-muted-foreground">{item.msg}</span>
        </div>
      ))}
    </div>
  );
}

function ChatThreadsFilesVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <MessageSquare className="size-3.5 text-copper" />
        <span>4 threaded replies</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] text-foreground/90">
        @Alex attached <span className="font-medium">Q4-Launch-Checklist.pdf</span>
      </div>
      <span className="text-[10px] text-muted-foreground">Real-time · Scoped to project</span>
    </div>
  );
}

function ChatOneClickReadVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left">
      <div className="flex flex-col gap-1">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-foreground">
          <Bell className="size-3.5 text-copper" /> 3 new updates across your projects
        </span>
        <span className="text-[11px] text-muted-foreground">
          1 assignment · 1 shared doc · 1 mention
        </span>
      </div>
      <span className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 w-fit">
        <Check className="size-3" /> Mark all read
      </span>
    </div>
  );
}

function ChatTrustSignalVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground">Alert preferences</div>
      {[
        { label: "Assigned tasks & mentions", on: true },
        { label: "Urgent blockers", on: true },
        { label: "Every emoji reaction", on: false },
      ].map((pref) => (
        <div
          key={pref.label}
          className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]"
        >
          <span className="text-foreground font-medium">{pref.label}</span>
          <span className={pref.on ? "text-copper font-semibold" : "text-muted-foreground"}>
            {pref.on ? "On" : "Muted"}
          </span>
        </div>
      ))}
    </div>
  );
}

function ChatTrustTiedVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground">Unified delivery</div>
      <div className="rounded-md bg-card/70 px-2.5 py-2 text-[11px] text-foreground/90">
        Chat → Task #148 → Notification
      </div>
      <div className="text-[10.5px] text-copper font-medium">Tied to Acme Portal Sprint</div>
    </div>
  );
}

function ChatTrustPrivateVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="size-3.5 text-copper" /> Private DM &amp; Groups
        </span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        # leadership-ops · 3 members only
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
        Strictly scoped to invited teammates
      </div>
    </div>
  );
}

function IntEverydayToolsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground">Inbound Stack Sync</span>
        <span className="text-[10.5px] text-copper font-medium">6 active sources</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-[11px]">
        {[
          { icon: Mail, label: "Gmail & Zoho Mail" },
          { icon: Calendar, label: "Google Calendar + Meet" },
          { icon: Folder, label: "Drive & OneDrive" },
          { icon: GitPullRequest, label: "GitHub PRs & Issues" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-sm border border-border/80 bg-card/60 px-2.5 py-2 flex items-center gap-2 font-medium text-foreground"
            >
              <Icon className="size-3.5 text-copper shrink-0" />
              <span className="truncate">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function IntMcpTwoWayVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="rounded-sm border border-border/80 bg-card/60 p-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="size-3.5 text-copper shrink-0" />
          <span className="text-[11.5px] font-medium text-foreground truncate">
            Antigravity / Kiro → KeilHQ MCP
          </span>
        </div>
        <span className="text-[10px] text-copper font-medium shrink-0">Status updated</span>
      </div>

      <div className="rounded-sm border border-copper/25 bg-copper/[0.06] p-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="size-3.5 text-copper shrink-0" />
          <span className="text-[11.5px] font-medium text-foreground truncate">
            Dashboard AI → Gamma MCP
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-[10px] font-medium shrink-0">
          Deck ready
        </span>
      </div>
    </div>
  );
}

function IntGoogleMsEmailVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left">
      {[
        { title: "Google Workspace", meta: "Calendar + Meet · Drive in Motion" },
        { title: "Microsoft 365", meta: "Edit Word, Excel & PPT via OneDrive" },
        { title: "Unified Inbox", meta: "Gmail & Zoho Mail in one place" },
      ].map((col) => (
        <div
          key={col.title}
          className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5"
        >
          <span className="text-[11px] font-semibold text-foreground">{col.title}</span>
          <span className="text-[10.5px] text-muted-foreground leading-snug">{col.meta}</span>
        </div>
      ))}
    </div>
  );
}

function IntProductDocsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <GitPullRequest className="size-3.5 text-copper" /> GitHub PR #219
        </span>
        <span className="text-[10px] text-copper font-medium">Linked to Task</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <FileText className="size-3.5 text-indigo dark:text-sandstone" /> Notion Wiki
        </span>
        <span className="text-[10px] text-muted-foreground">Synced</span>
      </div>
    </div>
  );
}

function IntLeadsCallsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      {["Web Forms & Tally", "Meta Lead Ads & WhatsApp", "Meeting Bots"].map((src) => (
        <div
          key={src}
          className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <span className="font-medium text-foreground">{src}</span>
          <span className="text-[10px] text-copper font-medium">→ CRM</span>
        </div>
      ))}
    </div>
  );
}

function IntKeilMcpVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Terminal className="size-3.5 text-copper" /> KeilHQ MCP
        </span>
        <span className="text-[10px] text-copper">Antigravity · Kiro</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Read task → Log progress → Mark Done
      </div>
    </div>
  );
}

function IntAiConnectorsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Plug className="size-3.5 text-copper" /> Gamma Connector
        </span>
        <span className="text-[10px] text-muted-foreground">+ Upcoming MCPs</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Turn workspace notes into a deck or doc
      </div>
    </div>
  );
}

function IntTrustAccountVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <Lock className="size-3.5 text-copper" /> Per-user OAuth
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Connected as maya@acme.co
      </div>
      <div className="text-[10px] text-muted-foreground">Private to your own account</div>
    </div>
  );
}

function IntTrustAdminVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground">Admin Connector Policy</div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-foreground font-medium">Gamma MCP</span>
        <span className="text-copper font-semibold">Enabled</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-muted-foreground">External export action</span>
        <span className="text-muted-foreground">Gated</span>
      </div>
    </div>
  );
}

function IntTrustApprovalVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Gamma wants to create a deck</span>
      </div>
      <div className="text-[10.5px] text-muted-foreground">Uses 10 credits · Exportable link</div>
      <div className="flex justify-end gap-1.5">
        <span className="px-2 py-1 rounded border border-border text-[10px] text-muted-foreground">
          Deny
        </span>
        <span className="px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10px] font-semibold">
          Approve
        </span>
      </div>
    </div>
  );
}

function CrmShapePipelineVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col gap-2.5 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2">
        <span className="text-[11.5px] font-semibold text-foreground">Deals &amp; Onboarding</span>
        <div className="inline-flex items-center gap-1 rounded-md bg-muted/80 p-0.5 text-[10px]">
          {["Table", "Board", "List"].map((v, idx) => (
            <span
              key={v}
              className={`px-2 py-0.5 rounded font-medium ${
                idx === 1 ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {v}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[10.5px]">
        {[
          { stage: "Discovery", deal: "Northstar · $18k" },
          { stage: "Proposal", deal: "Verve Co · $24k" },
          { stage: "Won", deal: "Acme · $32k" },
        ].map((col) => (
          <div
            key={col.stage}
            className="rounded-md border border-border/80 bg-card/60 p-2 flex flex-col gap-1"
          >
            <span className="text-muted-foreground font-medium">{col.stage}</span>
            <span className="font-semibold text-foreground truncate">{col.deal}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CrmCaptureLeadsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      {[
        { src: "Tally & Web Forms", tag: "Auto" },
        { src: "Meta Lead Ads & WhatsApp", tag: "Live" },
        { src: "CSV / Excel Import", tag: "Instant" },
      ].map((row) => (
        <div
          key={row.src}
          className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <span className="font-medium text-foreground truncate">{row.src}</span>
          <span className="text-[10px] text-copper font-medium shrink-0">{row.tag}</span>
        </div>
      ))}
    </div>
  );
}

function CrmAgentEnrichMiniVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Acme Corp</span>
        <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-[10px]">
          1-click Research
        </span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Founders, 45 employees, Series A · Public email verified
      </div>
    </div>
  );
}

function CrmSalesToDeliveryVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left">
      <div className="rounded-md border border-copper/30 bg-copper/[0.06] px-3 py-2 flex flex-col gap-0.5">
        <span className="text-[10px] font-semibold text-copper">Deal Won · $32,000</span>
        <span className="text-[11.5px] font-semibold text-foreground">Acme Q4 Retainer</span>
      </div>

      <ArrowRight className="size-4 text-muted-foreground shrink-0 self-center rotate-90 sm:rotate-0" />

      <div className="flex flex-wrap gap-1.5 text-[10.5px]">
        {["Project Space", "Kickoff Brief", "Invoice #1042"].map((target) => (
          <span
            key={target}
            className="inline-flex items-center gap-1 rounded-md bg-card border border-border px-2.5 py-1.5 font-medium text-foreground"
          >
            <CheckCircle2 className="size-3 text-copper" /> {target}
          </span>
        ))}
      </div>
    </div>
  );
}

function CrmTrustHandoffsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground">Connected Workspace</div>
      {["Deal record & promises", "Discovery call notes", "Delivery project"].map((item) => (
        <div
          key={item}
          className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] font-medium text-foreground flex items-center gap-1.5"
        >
          <CheckCircle2 className="size-3 text-copper shrink-0" />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function CrmTrustApprovalVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="text-[11px] font-semibold text-foreground">Confirm record deletion</div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
        Remove 2 duplicate archived contacts?
      </div>
      <div className="flex justify-end gap-1.5">
        <span className="px-2 py-1 rounded border border-border text-[10px] text-muted-foreground">
          Cancel
        </span>
        <span className="px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10px] font-semibold">
          Approve
        </span>
      </div>
    </div>
  );
}

function CrmTrustPermissionsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <Lock className="size-3.5 text-copper" /> Deal Database Access
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-foreground font-medium">Sales &amp; Leads</span>
        <span className="text-copper font-semibold">Read / Edit</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-muted-foreground">Contractors</span>
        <span className="text-muted-foreground">Restricted</span>
      </div>
    </div>
  );
}

function FinInvoicesRetainersVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-2.5 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground">Invoice #1042 · Acme Corp</span>
        <span className="px-2 py-0.5 rounded bg-copper/12 text-copper text-[10.5px] font-medium">
          Branded PDF
        </span>
      </div>
      {[
        { label: "Northstar · Monthly Retainer", amt: "$4,800", status: "Overdue 6d", tone: "text-clay dark:text-sandstone" },
        { label: "Acme Corp · Q4 Milestone 2", amt: "$12,000", status: "Paid", tone: "text-copper" },
        { label: "Verve Co · Partial Deposit", amt: "$3,200", status: "Partial", tone: "text-marigold" },
      ].map((inv) => (
        <div
          key={inv.label}
          className="flex items-center justify-between gap-2 rounded-sm border border-border/80 bg-card/60 px-3 py-2 text-[11px]"
        >
          <span className="font-medium text-foreground truncate">{inv.label}</span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-semibold text-foreground">{inv.amt}</span>
            <span className={`text-[10px] font-medium ${inv.tone}`}>{inv.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function FinBankImportVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground">Statement_Nov.pdf</span>
        <span className="text-[10.5px] text-copper font-medium">PDF · Image · CSV · Excel</span>
      </div>
      <div className="flex flex-col gap-1.5 text-[11px]">
        {[
          { tx: "AWS Cloud Services", cat: "Infrastructure", amt: "-$640" },
          { tx: "Stripe Payout · Acme", cat: "Client Revenue", amt: "+$12,000" },
          { tx: "Figma Organization", cat: "Software", amt: "-$180" },
        ].map((row) => (
          <div
            key={row.tx}
            className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5"
          >
            <span className="font-medium text-foreground truncate">{row.tx}</span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[10px] text-muted-foreground">{row.cat}</span>
              <span className="font-semibold text-foreground">{row.amt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FinCashFlowVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="text-[12px] font-semibold text-foreground">Operating Book · Cash Flow</span>
        <span className="text-[10.5px] text-copper font-medium">Live on Dashboard</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Inflow", val: "$48,400", tone: "text-copper" },
          { label: "Outflow", val: "$19,200", tone: "text-foreground" },
          { label: "Net Pulse", val: "+$29,200", tone: "text-copper" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-sm border border-border/80 bg-card/60 p-2.5 flex flex-col gap-0.5"
          >
            <span className="text-[10px] text-muted-foreground">{kpi.label}</span>
            <span className={`text-[12.5px] font-semibold ${kpi.tone}`}>{kpi.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FinBentoInvoicesVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-semibold text-copper">Pulled from CRM</span>
        <span className="text-[11.5px] font-semibold text-foreground">Acme Corp · Billing</span>
        <span className="text-[10.5px] text-muted-foreground">
          GST/Tax ID, address &amp; retainer terms pre-filled
        </span>
      </div>
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col justify-between gap-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-foreground">Invoice #1042</span>
          <span className="text-copper font-medium">Sent by email</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="px-2 py-0.5 rounded bg-copper/12 text-copper font-medium">Paid</span>
          <span className="px-2 py-0.5 rounded bg-marigold/15 text-marigold font-medium">Partial</span>
          <span className="px-2 py-0.5 rounded bg-clay/12 text-clay dark:text-sandstone font-medium">
            Overdue
          </span>
        </div>
      </div>
    </div>
  );
}

function FinBentoStatementsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Bank Statement Import</span>
        <span className="text-[10px] text-copper">Auto-categorized</span>
      </div>
      <div className="flex flex-wrap gap-1.5 text-[10px] font-medium text-muted-foreground">
        {["PDF", "Scanned Image", "CSV", "Excel"].map((fmt) => (
          <span key={fmt} className="px-2 py-0.5 rounded bg-card border border-border/80">
            {fmt}
          </span>
        ))}
      </div>
    </div>
  );
}

function FinBentoPulseVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-foreground">Monthly Cash Flow</span>
        <span className="text-copper font-semibold">+$29.2k</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
        Income, expenses &amp; recurring costs in one ledger
      </div>
    </div>
  );
}

function FinBentoConnectWorkVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-left">
      <div className="rounded-md border border-border bg-card/70 px-3 py-2 flex flex-col gap-0.5">
        <span className="text-[10px] font-medium text-muted-foreground">Client Book</span>
        <span className="text-[11.5px] font-semibold text-foreground">Acme Portal Ledger</span>
      </div>

      <ArrowRight className="size-4 text-muted-foreground shrink-0 self-center rotate-90 sm:rotate-0" />

      <div className="flex flex-wrap gap-1.5 text-[10.5px]">
        {["Project Budget", "Retainer Milestones", "Billing Status"].map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md bg-copper/[0.08] border border-copper/25 px-2.5 py-1.5 font-medium text-foreground"
          >
            <CheckCircle2 className="size-3 text-copper" /> {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function FinTrustPrivacyVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <Lock className="size-3.5 text-copper" /> Book Permissions
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-foreground font-medium">Founders &amp; Finance</span>
        <span className="text-copper font-semibold">Manage</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-muted-foreground">General Project Members</span>
        <span className="text-muted-foreground">Hidden</span>
      </div>
    </div>
  );
}

function FinTrustCollectionsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Northstar Studio</span>
        <span className="text-clay dark:text-sandstone text-[10px]">Invoice Overdue</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Visible on Project Space &amp; CRM Deal
      </div>
    </div>
  );
}

function FinTrustOpsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <Receipt className="size-3.5 text-copper" /> Built for Daily Ops
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
        Rupee &amp; Dollar Books · Zero heavy accounting jargon
      </div>
    </div>
  );
}

function OrgBentoRbacVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-semibold text-copper">Isolated Workspaces</span>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground">
          Personal Workspace · Private
        </div>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground">
          Acme Corp Organisation · 14 seats
        </div>
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-medium text-muted-foreground">Team Roles (RBAC)</span>
        <div className="flex flex-wrap gap-1 text-[10px] font-medium">
          {["Owner", "Admin", "Manager", "Member", "Guest"].map((role, idx) => (
            <span
              key={role}
              className={`px-2 py-0.5 rounded ${
                idx < 2
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground"
              }`}
            >
              {role}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function OrgBentoSessionsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>MacBook Pro · Chrome</span>
        <span className="text-[10px] text-copper">Current</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-muted-foreground truncate">iPhone 15 · Safari</span>
        <span className="text-clay dark:text-sandstone font-medium shrink-0">Sign out</span>
      </div>
    </div>
  );
}

function OrgBentoTokensVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Agent API Tokens</span>
        <span className="text-[10px] text-copper">Active</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        keil_mcp_••••8f2a · Revoke anytime
      </div>
    </div>
  );
}

function OrgBentoPersonalizeVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Theme &amp; Dashboard</span>
        <span className="text-[10px] text-muted-foreground">Light / Dark</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-muted-foreground">
        Custom background · Cards · Shortcuts
      </div>
    </div>
  );
}

function OrgBentoBillingVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
        <span>Plan &amp; Data Export</span>
        <span className="text-[10px] text-copper">14 / 20 seats</span>
      </div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Export workspace JSON / CSV anytime
      </div>
    </div>
  );
}

function OrgTrustBoundariesVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
        <Lock className="size-3.5 text-copper" /> Guest Scope
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-foreground font-medium">Shared Client Project</span>
        <span className="text-copper font-semibold">Visible</span>
      </div>
      <div className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]">
        <span className="text-muted-foreground">Company Finances &amp; Chats</span>
        <span className="text-muted-foreground">Blocked</span>
      </div>
    </div>
  );
}

function OrgTrustLoginsVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground">Individual Accounts</div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-foreground/90">
        Own login · Own OAuth · Instant revoke
      </div>
    </div>
  );
}

function OrgTrustExportVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground">Full Data Ownership</div>
      <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px] text-copper font-medium">
        Transparent billing · 1-click export
      </div>
    </div>
  );
}

const VISUAL_MAP: Record<string, () => React.ReactNode> = {
  "day-snapshot": () => <DaySnapshotVisual />,
  "workspace-ai": () => <WorkspaceAiVisual />,
  "ask-business": () => <AskBusinessVisual />,
  "stay-in-control": () => <StayInControlVisual />,
  "morning-clarity": () => <MorningClarityVisual />,
  "workspace-pulse": () => <WorkspacePulseVisual />,
  "prompt-questions": () => <PromptQuestionsVisual />,
  "dashboard-saved-threads": () => <DashboardSavedThreadsVisual />,
  "context-pull": () => <ContextPullVisual />,
  "conversation-action": () => <ConversationActionVisual />,
  "trust-grounded": () => <TrustGroundedVisual />,
  "trust-permissions": () => <TrustPermissionsVisual />,
  "trust-control": () => <TrustControlVisual />,
  "stage-schedule": () => (
    <StageApprovalCard
      heading="Proposed schedule adjustment for Thursday"
      meta="KeilHQ AI checked calendar conflicts for 3 team members"
      actionLabel="Approve schedule"
      items={[
        {
          title: "Move Q4 Release Review",
          detail: "2:00 PM → 3:30 PM (clears 90m deep-work block)",
          status: "No conflicts",
        },
        {
          title: "Lock Design Sync with Maya",
          detail: "11:00 AM – 11:30 AM · Google Meet link attached",
          status: "Ready",
        },
      ]}
    />
  ),
  "stage-meeting-tasks": () => (
    <StageApprovalCard
      heading="Create 3 tasks from Yesterday's Client Call"
      meta="Extracted from meeting transcript · Linked to Acme Retainer"
      actionLabel="Create 3 tasks"
      items={[
        {
          title: "Rotate staging API keys before Friday",
          detail: "Assigned to Alex · Priority: Urgent · Due Fri",
          status: "New task",
        },
        {
          title: "Send updated onboarding timeline to Maya",
          detail: "Assigned to You · Linked to Onboarding Spec",
          status: "New task",
        },
      ]}
    />
  ),
  "stage-deal-update": () => (
    <StageApprovalCard
      heading="Update CRM deal & flag overdue retainer"
      meta="Synced across Relational CRM and Finance ledger"
      actionLabel="Confirm update"
      items={[
        {
          title: "Northstar Studio · Stage → Renewal Review",
          detail: "Call scheduled Thu 11:00 AM · Invoice #1042 overdue 6d",
          status: "CRM + Finance",
        },
        {
          title: "Attach call brief to deal timeline",
          detail: "Includes last 2 meeting summaries & open deliverables",
          status: "Ready",
        },
      ]}
    />
  ),
  "stage-external-reply": () => (
    <StageApprovalCard
      heading="Review draft reply before sending"
      meta="External messages always wait for your explicit sign-off"
      actionLabel="Approve & send"
      items={[
        {
          title: "Reply to Maya (Acme Corp)",
          detail: "\"Confirmed for Thursday at 11 AM, updated spec attached.\"",
          status: "Awaiting approval",
        },
        {
          title: "Attach Q4 Onboarding Spec v3",
          detail: "Permissions verified: shared externally with Acme Corp",
          status: "Verified",
        },
      ]}
    />
  ),
  "pm-views-switcher": () => <PmViewsSwitcherVisual />,
  "pm-attached-context": () => <PmAttachedContextVisual />,
  "pm-blockers-approval": () => <PmBlockersApprovalVisual />,
  "pm-no-broken-handoffs": () => <PmNoBrokenHandoffsVisual />,
  "pm-fewer-meetings": () => <PmFewerMeetingsVisual />,
  "pm-clear-boundaries": () => <PmClearBoundariesVisual />,
  "pm-view-calendar": () => (
    <PmStageCard
      heading="Acme Portal Launch · Calendar View"
      meta="Same project tasks laid out by due date and deep-work capacity"
      badge="Calendar"
      rows={[
        { left: "Tue · Finalize onboarding copy", middle: "Linked: Copy Spec", right: "On track" },
        { left: "Thu · QA & client walkthrough", middle: "Needs Maya sign-off", right: "Approval" },
        { left: "Fri · Production cutover", middle: "2 blockers cleared", right: "Scheduled" },
      ]}
    />
  ),
  "pm-view-board": () => (
    <PmStageCard
      heading="Acme Portal Launch · Board View"
      meta="Track progress across To Do, In Progress, Waiting Approval, and Done"
      badge="Board"
      rows={[
        { left: "In Progress · Wire billing webhooks", middle: "Owner: Alex", right: "PR #219" },
        { left: "Waiting · Mobile nav polish", middle: "Blocked by design", right: "Waiting" },
        { left: "Done · Kickoff notes & milestones", middle: "Synced from call", right: "Completed" },
      ]}
    />
  ),
  "pm-view-list": () => (
    <PmStageCard
      heading="Acme Portal Launch · List View"
      meta="Filterable deliverables with owners, blockers, and attached context"
      badge="List"
      rows={[
        { left: "Auth token migration", middle: "Spec + 2 comments", right: "Urgent" },
        { left: "Client kickoff recap", middle: "Meeting recording", right: "Linked" },
        { left: "Invoice milestone #2", middle: "Finance synced", right: "Due Fri" },
      ]}
    />
  ),
  "pm-view-timeline": () => (
    <PmStageCard
      heading="Acme Portal Launch · Project Timeline"
      meta="See sprint dependencies and milestones without status meetings"
      badge="Timeline"
      rows={[
        { left: "Week 1 · Discovery & architecture", middle: "Oct 7 – Oct 11", right: "100%" },
        { left: "Week 2 · Core build & integrations", middle: "Oct 14 – Oct 18", right: "78%" },
        { left: "Week 3 · Client review & handoff", middle: "Oct 21 – Oct 25", right: "Upcoming" },
      ]}
    />
  ),
  "motion-pages-folders": () => <MotionPagesFoldersVisual />,
  "motion-files": () => <MotionFilesVisual />,
  "motion-forms": () => <MotionFormsVisual />,
  "motion-meeting-recorder": () => <MotionMeetingRecorderVisual />,
  "motion-connected-tools": () => <MotionConnectedToolsVisual />,
  "motion-trust-find": () => <MotionTrustFindVisual />,
  "motion-trust-access": () => <MotionTrustAccessVisual />,
  "motion-trust-meetings": () => <MotionTrustMeetingsVisual />,
  "motion-connect-gdrive": () => (
    <PmStageCard
      heading="Google Drive · Linked inside Motion Folders"
      meta="Link specific Drive files or connect your full Drive without making duplicate copies"
      badge="Google Drive"
      rows={[
        { left: "Q4-Board-Deck.gslides", middle: "Live Drive link", right: "Synced" },
        { left: "Client-Asset-Library/", middle: "Folder connected", right: "Zero copies" },
        { left: "Contract-Redlines.gdoc", middle: "Tied to Acme Project", right: "In place" },
      ]}
    />
  ),
  "motion-connect-m365": () => (
    <PmStageCard
      heading="Microsoft 365 & OneDrive · Seamless Editing"
      meta="Open and edit Word, Excel, and PowerPoint files in desktop apps or online via OneDrive"
      badge="Microsoft 365"
      rows={[
        { left: "Annual-Audit-Model.xlsx", middle: "Open in Excel / Online", right: "Live edit" },
        { left: "Enterprise-Proposal.docx", middle: "Word + OneDrive", right: "Synced" },
        { left: "Quarterly-Review.pptx", middle: "PowerPoint deck", right: "Attached" },
      ]}
    />
  ),
  "motion-connect-notion": () => (
    <PmStageCard
      heading="Notion · Import, Export & Two-Way Sync"
      meta="Bring existing Notion pages into Motion or sync Motion docs back without losing formatting"
      badge="Notion"
      rows={[
        { left: "Engineering Handbook Wiki", middle: "Imported with hierarchy", right: "Formatted" },
        { left: "Product Roadmap Spec", middle: "Two-way Notion sync", right: "In sync" },
        { left: "Onboarding Playbook", middle: "Exportable anytime", right: "Ready" },
      ]}
    />
  ),
  "chat-channels-dms": () => <ChatChannelsDmsVisual />,
  "chat-smart-alerts": () => <ChatSmartAlertsVisual />,
  "chat-talk-in-context": () => <ChatTalkInContextVisual />,
  "chat-waiting-replies": () => <ChatWaitingRepliesVisual />,
  "chat-threads-files": () => <ChatThreadsFilesVisual />,
  "chat-one-click-read": () => <ChatOneClickReadVisual />,
  "chat-trust-signal": () => <ChatTrustSignalVisual />,
  "chat-trust-tied": () => <ChatTrustTiedVisual />,
  "chat-trust-private": () => <ChatTrustPrivateVisual />,
  "int-everyday-tools": () => <IntEverydayToolsVisual />,
  "int-mcp-two-way": () => <IntMcpTwoWayVisual />,
  "int-google-ms-email": () => <IntGoogleMsEmailVisual />,
  "int-product-docs": () => <IntProductDocsVisual />,
  "int-leads-calls": () => <IntLeadsCallsVisual />,
  "int-keil-mcp": () => <IntKeilMcpVisual />,
  "int-ai-connectors": () => <IntAiConnectorsVisual />,
  "int-trust-account": () => <IntTrustAccountVisual />,
  "int-trust-admin": () => <IntTrustAdminVisual />,
  "int-trust-approval": () => <IntTrustApprovalVisual />,
  "crm-shape-pipeline": () => <CrmShapePipelineVisual />,
  "crm-capture-leads": () => <CrmCaptureLeadsVisual />,
  "crm-agent-enrich-mini": () => <CrmAgentEnrichMiniVisual />,
  "crm-sales-to-delivery": () => <CrmSalesToDeliveryVisual />,
  "crm-trust-handoffs": () => <CrmTrustHandoffsVisual />,
  "crm-trust-approval": () => <CrmTrustApprovalVisual />,
  "crm-trust-permissions": () => <CrmTrustPermissionsVisual />,
  "crm-agent-enrich": () => (
    <PmStageCard
      heading="CRM AI Agent · 1-Click Research & Lead Enrichment"
      meta="Search the web for ideal prospects or enrich company records automatically"
      badge="Research"
      rows={[
        { left: "Northstar Studio", middle: "42 employees · Design & SaaS", right: "Enriched" },
        { left: "Founders & Decision Makers", middle: "2 verified public contacts", right: "Added" },
        { left: "Recent product launch", middle: "Pulled from public changelog", right: "Attached" },
      ]}
    />
  ),
  "crm-agent-pipeline": () => (
    <PmStageCard
      heading="CRM AI Agent · Ask About Your Pipeline"
      meta="Instant answers from live deals, stages, and last-touch timestamps"
      badge="Pipeline Q&A"
      rows={[
        { left: "\"Which deals are stuck this month?\"", middle: "3 deals > 14 days in Proposal", right: "$64k" },
        { left: "\"Enterprise leads from last week\"", middle: "5 inbound · 2 qualified", right: "Filtered" },
        { left: "Next suggested action", middle: "Follow up with Verve Co today", right: "Ready" },
      ]}
    />
  ),
  "crm-agent-outreach": () => (
    <PmStageCard
      heading="CRM AI Agent · Tailored Outreach & Call Scripts"
      meta="Draft cold emails, call scripts, or discovery agendas from the prospect's record"
      badge="Outreach"
      rows={[
        { left: "Cold email draft · Northstar Studio", middle: "References Q4 expansion", right: "Drafted" },
        { left: "Discovery call agenda", middle: "5 tailored qualification questions", right: "Ready" },
        { left: "Send or edit", middle: "Waits for your review", right: "Approval" },
      ]}
    />
  ),
  "fin-invoices-retainers": () => <FinInvoicesRetainersVisual />,
  "fin-bank-import": () => <FinBankImportVisual />,
  "fin-cash-flow": () => <FinCashFlowVisual />,
  "fin-bento-invoices": () => <FinBentoInvoicesVisual />,
  "fin-bento-statements": () => <FinBentoStatementsVisual />,
  "fin-bento-pulse": () => <FinBentoPulseVisual />,
  "fin-bento-connect-work": () => <FinBentoConnectWorkVisual />,
  "fin-trust-privacy": () => <FinTrustPrivacyVisual />,
  "fin-trust-collections": () => <FinTrustCollectionsVisual />,
  "fin-trust-ops": () => <FinTrustOpsVisual />,
  "org-bento-rbac": () => <OrgBentoRbacVisual />,
  "org-bento-sessions": () => <OrgBentoSessionsVisual />,
  "org-bento-tokens": () => <OrgBentoTokensVisual />,
  "org-bento-personalize": () => <OrgBentoPersonalizeVisual />,
  "org-bento-billing": () => <OrgBentoBillingVisual />,
  "org-trust-boundaries": () => <OrgTrustBoundariesVisual />,
  "org-trust-logins": () => <OrgTrustLoginsVisual />,
  "org-trust-export": () => <OrgTrustExportVisual />,
  "org-roles-rbac": () => (
    <PmStageCard
      heading="Organisations & Team Roles (RBAC)"
      meta="Separate Personal and Company Organisations with clear role-based boundaries"
      badge="RBAC"
      rows={[
        { left: "Owner & Admin", middle: "Full workspace, billing & connector policy", right: "Full" },
        { left: "Manager & Member", middle: "Projects, docs, CRM & assigned spaces", right: "Scoped" },
        { left: "Guest Collaborator", middle: "Only explicitly shared project spaces", right: "Restricted" },
      ]}
    />
  ),
  "org-sessions-security": () => (
    <PmStageCard
      heading="Active Sessions & Remote Sign-Out"
      meta="See every signed-in device and browser, and end any session with one click"
      badge="Security"
      rows={[
        { left: "MacBook Pro · Chrome (Mumbai)", middle: "Active now", right: "Current" },
        { left: "Office iMac · Safari", middle: "Signed in 2 days ago", right: "Sign out" },
        { left: "iPhone 15 · KeilHQ Web", middle: "Signed in 5 days ago", right: "Sign out" },
      ]}
    />
  ),
  "org-connectors-tokens": () => (
    <PmStageCard
      heading="Connectors, Custom AI & Agent API Tokens"
      meta="Control connected apps, Gamma MCP, custom AI agents, and personal coding tokens"
      badge="API & MCP"
      rows={[
        { left: "Google, Microsoft, Notion & GitHub", middle: "Per-user connected accounts", right: "Active" },
        { left: "AI Connectors (Gamma & upcoming)", middle: "Admin policy + user approval", right: "Enabled" },
        { left: "Personal Agent API Token", middle: "For Antigravity & Kiro coding tools", right: "Revocable" },
      ]}
    />
  ),
  "org-personalize-billing": () => (
    <PmStageCard
      heading="Personalization, Billing & Data Export"
      meta="Tailor your workspace look, notifications, plan seats, and export your data anytime"
      badge="Settings"
      rows={[
        { left: "Theme, Dashboard Cards & Shortcuts", middle: "Light/Dark + custom layout", right: "Saved" },
        { left: "Plan, Seats & AI Usage", middle: "14 active seats · Transparent metering", right: "Active" },
        { left: "Full Workspace Data Export", middle: "Download tasks, docs, CRM & books", right: "Export" },
      ]}
    />
  ),
};

export function FeatureVisual({ visualKey }: { visualKey: string }) {
  const render = VISUAL_MAP[visualKey] ?? USE_CASE_VISUALS[visualKey];
  if (!render) return null;
  return <>{render()}</>;
}

