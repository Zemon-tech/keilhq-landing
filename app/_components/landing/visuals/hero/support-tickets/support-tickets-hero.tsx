import { ArrowUp, Bug, CircleDot, Mail, Send } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { STK_NEW, STK_REPLY, STK_TASK, STK_TICKETS, STK_TONE, type StkStatus } from "@/_components/landing/visuals/showcase/files-mail-clients/support-tickets/data";
import { STK_CSS } from "./support-tickets.css";

/* ---------- Support tickets: form to ticket, bug task, reply, resolved (animated) ----------
   One 16s loop, all CSS (see support-tickets.css.ts for the timeline). */

const COLS = "grid-cols-[calc(var(--spacing)*14)_minmax(0,1fr)_calc(var(--spacing)*34)_calc(var(--spacing)*10)_calc(var(--spacing)*34)]";

function Pill({ status, className = "" }: { status: StkStatus; className?: string }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 font-medium ${T[11]} ${STK_TONE[status]} ${className}`}>{status}</span>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className={`mb-1 font-medium text-muted-foreground ${T[11]}`}>{label}</div>
      <div className={`border border-border bg-background/60 px-3 py-2 ${R.md} ${T[13]}`}>{children}</div>
    </div>
  );
}

export function SupportTicketsHero() {
  return (
    <HeroCanvas>
      <style>{STK_CSS}</style>
      <HeroRail active={4} />
      <div className="stk-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>CRM</span>
          <span className={`text-muted-foreground ${T[13]}`}>/</span>
          <span className={`font-semibold ${T[13]}`}>Tickets</span>
        </div>

        <div className="flex min-h-0 flex-1 gap-6 overflow-hidden px-8 pt-6">
          {/* Form, then the reply from the record */}
          <div className="grid w-[calc(var(--spacing)*84)] shrink-0 content-start">
            <div className={`stk-form border border-border bg-card px-5 py-4 [grid-area:1/1] ${R.xl}`}>
              <div className={`font-semibold ${T[14]}`}>Contact support</div>
              <div className="mt-3 space-y-2.5">
                <Field label="Name">{STK_NEW.person}</Field>
                <Field label="Email"><span className="block truncate">{STK_NEW.email}</span></Field>
                <Field label="What went wrong?">
                  <span className="relative grid">
                    <span className={`stk-ph text-muted-foreground [grid-area:1/1]`}>Describe the problem&hellip;</span>
                    <span className="stk-type whitespace-nowrap [grid-area:1/1]">{STK_NEW.subject}</span>
                  </span>
                </Field>
              </div>
              <div className={`stk-press mt-3.5 inline-flex items-center gap-2 bg-foreground px-4 py-2 font-medium text-background ${R.md} ${T[12]}`}>
                <ArrowUp className="size-3.5" strokeWidth={2.4} /> Submit
              </div>
            </div>

            <div className={`stk-reply border border-border bg-card opacity-0 [grid-area:1/1] ${R.xl}`}>
              <div className="flex items-center gap-2.5 border-b border-border px-5 py-3">
                <span className={`grid size-7 place-items-center bg-sky-400/15 text-sky-600 dark:text-sky-300 ${R.md}`}>
                  <Mail className="size-3.5" strokeWidth={1.8} />
                </span>
                <span className={`font-semibold ${T[13]}`}>Reply from the record</span>
              </div>
              <div className="space-y-2.5 px-5 py-4">
                <div className={`text-muted-foreground ${T[11]}`}>To <span className="text-foreground">{STK_NEW.person}</span></div>
                <div className={`font-medium ${T[13]}`}>Re: {STK_NEW.subject}</div>
                <p className={`leading-snug ${T[13]}`}>{STK_REPLY}</p>
                <div className={`inline-flex items-center gap-2 bg-foreground px-4 py-2 font-medium text-background ${R.md} ${T[12]}`}>
                  <Send className="size-3.5" strokeWidth={2} /> Sent
                </div>
              </div>
            </div>
          </div>

          {/* Tickets database */}
          <div className="min-w-0 flex-1">
            <div className={`border border-border bg-card ${R.xl}`}>
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <span className={`font-semibold ${T[14]}`}>Tickets</span>
                <span className={`text-muted-foreground ${T[11]}`}>Oldest open first</span>
              </div>
              <div className={`grid ${COLS} gap-3 border-b border-border px-5 py-2 font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>
                <span>ID</span><span>Subject</span><span>Customer</span><span>Owner</span><span>Status</span>
              </div>
              <div className={`stk-row grid ${COLS} items-center gap-3 border-b border-border bg-muted/50 px-5 py-2.5 opacity-0 ${T[12]}`}>
                <span className="text-muted-foreground">{STK_NEW.id}</span>
                <span className="truncate font-medium">{STK_NEW.subject}</span>
                <span className="truncate">{STK_NEW.customer}</span>
                <span className="relative grid size-6 place-items-center">
                  <span className="stk-dash absolute text-muted-foreground opacity-0">&mdash;</span>
                  <Face name={STK_NEW.owner} className="stk-owner size-6 opacity-0" />
                </span>
                <span className="relative h-6">
                  <Pill status="New" className="stk-p-new absolute left-0 top-0 opacity-0" />
                  <Pill status="Triaged" className="stk-p-tri absolute left-0 top-0 opacity-0" />
                  <Pill status="In progress" className="stk-p-prog absolute left-0 top-0 opacity-0" />
                  <Pill status="Resolved" className="stk-p-res absolute left-0 top-0 opacity-0" />
                </span>
              </div>
              {STK_TICKETS.map((t) => (
                <div key={t.id} className={`grid ${COLS} items-center gap-3 border-b border-border px-5 py-2.5 last:border-b-0 ${T[12]}`}>
                  <span className="text-muted-foreground">{t.id}</span>
                  <span className="truncate">{t.subject}</span>
                  <span className="truncate text-muted-foreground">{t.customer}</span>
                  <Face name={t.owner} className="size-6" />
                  <span><Pill status={t.status} /></span>
                </div>
              ))}
            </div>

            <div className={`stk-task mt-4 flex items-center gap-3 border border-border bg-card px-5 py-3.5 opacity-0 ${R.xl}`}>
              <span className={`grid size-9 place-items-center bg-rose-400/15 text-rose-600 dark:text-rose-300 ${R.md}`}>
                <Bug className="size-4.5" strokeWidth={1.7} />
              </span>
              <div className="min-w-0 flex-1">
                <div className={`truncate font-semibold ${T[13]}`}>{STK_TASK.title}</div>
                <div className={`text-muted-foreground ${T[11]}`}>Bug task linked to {STK_NEW.id}</div>
              </div>
              <span className={`inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 text-muted-foreground ${T[11]}`}>
                <CircleDot className="size-3" strokeWidth={1.8} /> {STK_TASK.issue}
              </span>
              <Face name={STK_TASK.owner} className="size-6" />
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}