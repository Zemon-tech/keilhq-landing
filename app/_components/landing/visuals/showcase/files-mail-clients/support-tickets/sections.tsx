import type { ReactNode } from "react";
import { ArrowDown, Bug, CircleDot, Mail, Send } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { STK_NEW, STK_REPLY, STK_TASK, STK_TICKETS, STK_TONE, type StkStatus } from "./data";

const WRAP = "mx-auto max-w-[420px] min-h-[300px]";
const WRAP_STEP = "mx-auto max-w-[460px] min-h-[300px]";

function Pill({ status }: { status: StkStatus }) {
  return (
    <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${STK_TONE[status]}`}>{status}</span>
  );
}

function Head({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
      <span className="text-[13px] font-semibold text-foreground">{title}</span>
      {right}
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-1 text-[11px] font-medium text-muted-foreground">{label}</div>
      <div className="rounded-md border border-border bg-background/60 px-3 py-2 text-[12.5px] text-foreground">{children}</div>
    </div>
  );
}

function BugTile({ className = "size-9" }: { className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-lg bg-rose-400/15 text-rose-600 dark:text-rose-300 ${className}`}>
      <Bug className="size-4" strokeWidth={1.7} />
    </span>
  );
}

function IssuePill() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-muted px-2 py-0.5 text-[10.5px] text-muted-foreground">
      <CircleDot className="size-3" strokeWidth={1.8} /> {STK_TASK.issue}
    </span>
  );
}

/* Highlight 1: nothing goes unanswered */
export function StkHl1() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head title="Tickets" right={<span className="text-[11px] text-muted-foreground">Every ticket has an owner</span>} />
      <div className="divide-y divide-border">
        {STK_TICKETS.map((t, i) => (
          <div key={t.id} className="flex items-center gap-3 px-4 py-3">
            <Face name={t.owner} className="size-7" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] font-medium text-foreground">{t.subject}</div>
              <div className="text-[11px] text-muted-foreground">First reply {["2 h", "40 min", "1 h", "25 min"][i]}</div>
            </div>
            <Pill status={t.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Highlight 2: support and engineering aligned */
export function StkHl2() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head title={`${STK_NEW.id} ${STK_NEW.subject}`} />
      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <Pill status="In progress" /> {STK_NEW.customer}
        </div>
        <div className="text-[11px] font-medium text-muted-foreground">Linked bug task</div>
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-3">
          <BugTile />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12.5px] font-semibold text-foreground">{STK_TASK.title}</div>
            <div className="mt-1"><IssuePill /></div>
          </div>
          <Face name={STK_TASK.owner} className="size-6" />
        </div>
      </div>
    </div>
  );
}

/* Highlight 3: open tickets in one view */
export function StkHl3() {
  const open = STK_TICKETS.filter((t) => t.status !== "Resolved");
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head title="Open, oldest first" right={<span className="rounded-full border border-border bg-muted px-2 py-0.5 text-[10.5px] text-muted-foreground">Saved view</span>} />
      <div className="divide-y divide-border">
        {open.map((t) => (
          <div key={t.id} className="flex items-center gap-3 px-4 py-3">
            <span className="w-9 shrink-0 text-[11px] text-muted-foreground">{t.id}</span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] font-medium text-foreground">{t.subject}</div>
              <div className="truncate text-[11px] text-muted-foreground">{t.customer}</div>
            </div>
            <span className="w-7 shrink-0 text-right text-[11.5px] font-medium text-foreground">{t.age}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Step 1: a support form writes into Tickets */
export function StkStep1() {
  return (
    <div className={`${SC_CARD} ${WRAP_STEP}`}>
      <Head title="Contact support" right={<span className="text-[11px] text-muted-foreground">Form</span>} />
      <div className="space-y-2.5 p-4">
        <Field label="Name">{STK_NEW.person}</Field>
        <Field label="Email">{STK_NEW.email}</Field>
        <Field label="What went wrong?">{STK_NEW.subject}</Field>
        <div className="flex items-center justify-between pt-1">
          <span className="text-[11.5px] text-muted-foreground">Adds a row to Tickets</span>
          <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-medium text-background">Submit</span>
        </div>
      </div>
    </div>
  );
}

/* Step 2: triage through the statuses */
export function StkStep2() {
  const rows: [StkStatus, string][] = [
    ["New", "Invoice PDF will not download"],
    ["Triaged", "Cannot invite a second admin"],
    ["In progress", "Export misses archived rows"],
    ["Waiting on customer", "Login link expires too fast"],
    ["Resolved", "Wrong currency on quotes"],
  ];
  return (
    <div className={`${SC_CARD} ${WRAP_STEP}`}>
      <Head title="Tickets by status" />
      <div className="divide-y divide-border">
        {rows.map(([status, subject]) => (
          <div key={status} className="flex items-center gap-3 px-4 py-3">
            <div className="w-[132px] shrink-0"><Pill status={status} /></div>
            <span className="min-w-0 flex-1 truncate text-[12.5px] text-foreground">{subject}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Step 3: ticket, bug task, GitHub issue */
export function StkStep3() {
  return (
    <div className={`${SC_CARD} ${WRAP_STEP}`}>
      <Head title="Link a bug task" />
      <div className="flex flex-col items-stretch gap-2 p-4">
        <div className="rounded-lg border border-border bg-background/60 px-3 py-3">
          <div className="text-[11px] text-muted-foreground">{STK_NEW.id} &middot; {STK_NEW.customer}</div>
          <div className="mt-0.5 text-[12.5px] font-medium text-foreground">{STK_NEW.subject}</div>
        </div>
        <ArrowDown className="mx-auto size-4 text-muted-foreground" strokeWidth={1.6} />
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-3">
          <BugTile />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12.5px] font-semibold text-foreground">{STK_TASK.title}</div>
            <div className="text-[11px] text-muted-foreground">Task &middot; Shivang</div>
          </div>
          <Face name={STK_TASK.owner} className="size-6" />
        </div>
        <ArrowDown className="mx-auto size-4 text-muted-foreground" strokeWidth={1.6} />
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
            <CircleDot className="size-4" strokeWidth={1.7} />
          </span>
          <div className="text-[12.5px] font-medium text-foreground">GitHub issue {STK_TASK.issue.replace("GitHub ", "")}</div>
        </div>
      </div>
    </div>
  );
}

/* Step 4: reply from the record, mark Resolved */
export function StkStep4() {
  return (
    <div className={`${SC_CARD} ${WRAP_STEP}`}>
      <Head title="Reply" right={<Pill status="Resolved" />} />
      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <span className="grid size-6 place-items-center rounded-md bg-sky-400/15 text-sky-600 dark:text-sky-300">
            <Mail className="size-3.5" strokeWidth={1.8} />
          </span>
          To <span className="text-foreground">{STK_NEW.person}</span>
        </div>
        <div className="text-[12.5px] font-medium text-foreground">Re: {STK_NEW.subject}</div>
        <p className="rounded-md border border-border bg-background/60 px-3 py-2.5 text-[12.5px] leading-snug text-foreground">{STK_REPLY}</p>
        <div className="flex items-center justify-between">
          <span className="text-[11.5px] text-muted-foreground">Status will be set to Resolved</span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-[12px] font-medium text-background">
            <Send className="size-3.5" strokeWidth={2} /> Send
          </span>
        </div>
      </div>
    </div>
  );
}