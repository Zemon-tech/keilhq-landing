import { CalendarDays, Check, CheckSquare, FileText, Sparkles } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { ETA_DOC, ETA_EVENT, ETA_MAIL, ETA_PROMPT, ETA_TASK } from "./data";

const WRAP = "mx-auto max-w-[420px] min-h-[300px]";
const WRAP_STEP = "mx-auto max-w-[460px] min-h-[300px]";

const TONE = {
  sky: { mark: "border-sky-400/30 bg-sky-400/15", tile: "bg-sky-400/15 text-sky-600 dark:text-sky-300", pill: "border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300" },
  amber: { mark: "border-amber-400/30 bg-amber-400/15", tile: "bg-amber-400/15 text-amber-600 dark:text-amber-300", pill: "border-amber-400/30 bg-amber-400/15 text-amber-600 dark:text-amber-300" },
  violet: { mark: "border-violet-400/30 bg-violet-400/15", tile: "bg-violet-400/15 text-violet-600 dark:text-violet-300", pill: "border-violet-400/30 bg-violet-400/15 text-violet-600 dark:text-violet-300" },
} as const;
type Tone = keyof typeof TONE;

function Pill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-medium ${TONE[tone].pill}`}>{children}</span>;
}

function Tile({ tone, icon: Icon }: { tone: Tone; icon: typeof FileText }) {
  return (
    <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${TONE[tone].tile}`}>
      <Icon className="size-4.5" strokeWidth={1.7} />
    </span>
  );
}

function Head({ tone, icon, kind, sub }: { tone: Tone; icon: typeof FileText; kind: string; sub: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-3">
      <Tile tone={tone} icon={icon} />
      <div className="min-w-0 flex-1 text-[12px] text-muted-foreground">{sub}</div>
      <Pill tone={tone}>{kind}</Pill>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] font-medium text-muted-foreground">{label}</div>
      <div className="mt-1 text-[12.5px] text-foreground">{children}</div>
    </div>
  );
}

function EmailBody({ marks = true }: { marks?: boolean }) {
  const p = (tone: Tone, text: string) => (
    <p className={`rounded-md border px-3 py-2 text-[12.5px] leading-snug ${marks ? TONE[tone].mark : "border-transparent"}`}>{text}</p>
  );
  return (
    <div className="space-y-1.5 p-3">
      {p("sky", ETA_MAIL.request)}
      {p("amber", ETA_MAIL.meeting)}
      {p("violet", ETA_MAIL.decision)}
    </div>
  );
}

function MailHead() {
  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-muted text-[11px] font-semibold text-muted-foreground">{ETA_MAIL.initials}</span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold text-foreground">
          {ETA_MAIL.from} <span className="font-normal text-muted-foreground">&middot; {ETA_MAIL.org}</span>
        </div>
        <div className="truncate text-[11.5px] text-muted-foreground">{ETA_MAIL.subject}</div>
      </div>
    </div>
  );
}

/* Highlight 1: a request becomes a task */
export function EtaHl1() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head tone="sky" icon={CheckSquare} kind="Task" sub={ETA_TASK.project} />
      <div className="space-y-3.5 p-4">
        <div className="text-[14px] font-semibold text-foreground">{ETA_TASK.title}</div>
        <Field label="Owner">
          <span className="flex items-center gap-2">
            <Face name={ETA_TASK.owner} className="size-5" />
            {ETA_TASK.owner}
          </span>
        </Field>
        <Field label="Due date">{ETA_TASK.due}</Field>
        <Field label="From">
          <span className="text-muted-foreground">Email from {ETA_MAIL.from}</span>
        </Field>
      </div>
    </div>
  );
}

/* Highlight 2: an agreed time becomes an event */
export function EtaHl2() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head tone="amber" icon={CalendarDays} kind="Event" sub="Calendar" />
      <div className="space-y-3.5 p-4">
        <div className="text-[14px] font-semibold text-foreground">{ETA_EVENT.title}</div>
        <Field label="When">
          {ETA_EVENT.day}, {ETA_EVENT.time}
        </Field>
        <Field label="Guests">
          <div className="flex flex-wrap gap-1.5">
            {ETA_EVENT.who.map((w) => (
              <span key={w} className="rounded-full border border-border bg-muted px-2 py-0.5 text-[11.5px] text-foreground">
                {w}
              </span>
            ))}
          </div>
        </Field>
        <Field label="From">
          <span className="text-muted-foreground">Email from {ETA_MAIL.from}</span>
        </Field>
      </div>
    </div>
  );
}

/* Highlight 3: a decision becomes a document */
export function EtaHl3() {
  return (
    <div className={`${SC_CARD} ${WRAP}`}>
      <Head tone="violet" icon={FileText} kind="Document" sub="Motion" />
      <div className="p-4">
        <div className="text-[15px] font-semibold text-foreground">{ETA_DOC.title}</div>
        <ul className="mt-3 space-y-2.5">
          {ETA_DOC.lines.map((l) => (
            <li key={l} className="flex gap-2.5 text-[12.5px] text-foreground">
              <span className="mt-[7px] size-1 shrink-0 rounded-full bg-muted-foreground" />
              {l}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Step 1: open the email */
export function EtaStep1() {
  return (
    <div className={`${SC_CARD} ${WRAP_STEP}`}>
      <MailHead />
      <EmailBody />
      <div className="flex gap-1.5 px-4 pb-4">
        <Pill tone="sky">Request</Pill>
        <Pill tone="amber">Meeting time</Pill>
        <Pill tone="violet">Decision</Pill>
      </div>
    </div>
  );
}

/* Step 2: ask AI */
export function EtaStep2() {
  return (
    <div className={`${SC_CARD} ${WRAP_STEP}`}>
      <MailHead />
      <div className="px-4 pt-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-background px-3.5 py-3">
          <Sparkles className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
          <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{ETA_PROMPT}</span>
        </div>
      </div>
      <div className="space-y-2 p-4">
        <div className="text-[11px] font-medium text-muted-foreground">KeilHQ AI can create</div>
        {([["sky", CheckSquare, "A project task"], ["amber", CalendarDays, "A calendar event"], ["violet", FileText, "A Motion document"]] as const).map(([tone, icon, label]) => (
          <div key={label} className="flex items-center gap-3 rounded-lg border border-border px-3 py-2">
            <Tile tone={tone} icon={icon} />
            <span className="text-[12.5px] text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Step 3: review the details, fill in what is missing */
export function EtaStep3() {
  return (
    <div className={`${SC_CARD} ${WRAP_STEP}`}>
      <Head tone="sky" icon={CheckSquare} kind="Task draft" sub="Check before you confirm" />
      <div className="space-y-3 p-4">
        <div className="text-[13.5px] font-semibold text-foreground">{ETA_TASK.title}</div>
        <Field label="Due date">{ETA_TASK.due}</Field>
        <Field label="Owner">
          <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-amber-400/60 bg-amber-400/10 px-2.5 py-1 text-amber-600 dark:text-amber-300">Choose an owner</span>
        </Field>
        <div className="border-t border-border pt-3">
          <Field label="Event time zone">
            <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-amber-400/60 bg-amber-400/10 px-2.5 py-1 text-amber-600 dark:text-amber-300">Confirm IST</span>
          </Field>
        </div>
      </div>
    </div>
  );
}

/* Step 4: confirm and find the result where it belongs */
export function EtaStep4() {
  const rows = [
    { tone: "sky", icon: CheckSquare, title: ETA_TASK.title, sub: `In ${ETA_TASK.project}` },
    { tone: "amber", icon: CalendarDays, title: ETA_EVENT.title, sub: `On the calendar, ${ETA_EVENT.day}` },
    { tone: "violet", icon: FileText, title: ETA_DOC.title, sub: "Saved in Motion" },
  ] as const;
  return (
    <div className={`${SC_CARD} ${WRAP_STEP}`}>
      <div className="border-b border-border px-4 py-3 text-[12px] font-medium text-muted-foreground">Confirmed</div>
      <div className="space-y-2.5 p-4">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5">
            <Tile tone={r.tone} icon={r.icon} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-semibold text-foreground">{r.title}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{r.sub}</div>
            </div>
            <Check className="size-4 shrink-0 text-emerald-500" strokeWidth={2.6} />
          </div>
        ))}
      </div>
    </div>
  );
}
