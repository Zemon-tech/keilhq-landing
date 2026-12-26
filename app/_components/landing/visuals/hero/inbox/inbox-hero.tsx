import {
  ArrowUp,
  Bell,
  Flag,
  Inbox,
  Newspaper,
  Flame,
  Star,
  Send,
  FileText,
  Mail,
  MessageSquare,
  Plus,
  Search,
  SquarePen,
  Sparkles,
} from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { IB_CSS } from "./inbox.css";
import { IB_ROWS } from "./inbox.data";
import { IbNav } from "./_parts";

/* ---------- Inbox catch-up: mail sorts itself into views, Keil AI flags what needs a reply (animated) ----------
   One 16s loop, all CSS:
   0-3s      a busy Inbox, 43 unread
   3-6s      rules move newsletters and notifications into their own views;
             client mail stays, with the Important star; view counts appear
   6-6.4s    the list becomes the Important view
   7-8s      you ask Keil AI "What did I miss this week?"
   9-10s     Keil AI reads, then answers
   11-12s    the two messages that may need a reply get the amber flag
   15-16s    fade back to the start */

export function InboxHero() {
  const views = [
    { Icon: Inbox, label: "Inbox", tone: "text-rose-500", active: "ib-nav1" },
    { Icon: Sparkles, label: "Important", tone: "text-amber-400", active: "ib-nav2", count: 3 },
    { Icon: Newspaper, label: "Newsletters", tone: "text-violet-400", count: 12 },
    { Icon: MessageSquare, label: "Conversations", tone: "text-sky-400" },
    { Icon: Bell, label: "Notifications", tone: "text-indigo-400", count: 6 },
    { Icon: Flame, label: "Cold Outreach", tone: "text-orange-400" },
  ];
  const mail = [
    { Icon: Mail, label: "All Mail" },
    { Icon: Star, label: "Starred" },
    { Icon: Send, label: "Sent" },
    { Icon: FileText, label: "Drafts" },
  ];
  return (
    <HeroCanvas>
      <style>{IB_CSS}</style>
      <HeroRail active={1} />
      <div className="ib-cycle flex min-w-0 flex-1">
        {/* Mailbox sidebar */}
        <div className="flex w-[calc(var(--spacing)*58)] shrink-0 flex-col border-r border-border bg-card">
          <div className="flex items-center gap-2 px-4 pt-4">
            <span className={`inline-flex items-center gap-2 border border-border bg-muted px-3 py-2 font-semibold ${R.lg} ${T[14]}`}>
              <Inbox className="size-4" strokeWidth={1.8} />
              Inbox
            </span>
            <span className="ml-auto flex items-center gap-3 text-muted-foreground">
              <Search className="size-4" strokeWidth={1.8} />
              <SquarePen className="size-4" strokeWidth={1.8} />
            </span>
          </div>
          <div className={`mt-5 flex items-center px-6 text-muted-foreground ${T[13]}`}>
            Views
            <Plus className="ml-auto size-3.5" />
          </div>
          <div className="mt-2 px-3">
            {views.map((v) => (
              <IbNav key={v.label} {...v} />
            ))}
          </div>
          <div className={`mt-5 px-6 text-muted-foreground ${T[13]}`}>Mail</div>
          <div className="mt-2 px-3">
            {mail.map((m) => (
              <div key={m.label} className={`flex items-center gap-3 px-3 py-2 text-muted-foreground ${T[14]}`}>
                <m.Icon className="size-4" strokeWidth={1.8} />
                {m.label}
              </div>
            ))}
          </div>
        </div>

        {/* Message list */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
            <span className="relative grid">
              <span className={`ib-h1 inline-flex items-center gap-2 font-semibold [grid-area:1/1] ${T[14]}`}>
                <Inbox className="size-4 text-rose-500" strokeWidth={1.8} />
                Inbox
              </span>
              <span className={`ib-h2 inline-flex items-center gap-2 font-semibold opacity-0 [grid-area:1/1] ${T[14]}`}>
                <Sparkles className="size-4 text-amber-400" strokeWidth={1.8} />
                Important
              </span>
            </span>
            <span className={`relative ml-2 grid text-muted-foreground ${T[12]}`}>
              <span className="ib-h1 [grid-area:1/1]">43 unread</span>
              <span className="ib-h2 opacity-0 [grid-area:1/1]">3 unread</span>
            </span>
            <span className={`ml-auto flex items-center gap-0.5 border border-border bg-background/60 p-0.5 ${R.lg}`}>
              {["All", "Google", "Zoho"].map((a) => (
                <span
                  key={a}
                  className={`px-2.5 py-1 ${R.md} ${T[12]} ${a === "All" ? "border border-border bg-muted font-medium" : "border border-transparent text-muted-foreground"}`}
                >
                  {a}
                </span>
              ))}
            </span>
          </div>
          <div className={`px-6 pb-2 pt-3 font-medium text-muted-foreground ${T[12]}`}>Last 7 days</div>
          <div className="min-h-0 flex-1 overflow-hidden">
            {IB_ROWS.map((r) => {
              const dim = r.kind === "client" && !r.flag;
              const row = (
                <div className={`${r.flag ? "ib-hit" : ""} ${dim ? "ib-dim" : ""} flex h-14 items-center gap-3 border-t border-border px-6`}>
                  <span className="grid w-4 shrink-0 place-items-center">
                    {r.kind === "client" && <Sparkles className="ib-star size-3.5 text-amber-400 opacity-0" strokeWidth={2} />}
                  </span>
                  <span className={`w-[calc(var(--spacing)*30)] shrink-0 truncate font-medium ${T[13]}`}>{r.from}</span>
                  <span className={`min-w-0 flex-1 truncate text-muted-foreground ${T[13]}`}>{r.subject}</span>
                  <span className="relative w-[calc(var(--spacing)*30)] shrink-0">
                    {r.flag && (
                      <span className={`ib-flag inline-flex items-center gap-1.5 whitespace-nowrap border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-medium text-amber-600 opacity-0 dark:text-amber-300 ${R.md} ${T[11]}`}>
                        <Flag className="size-3" strokeWidth={2} />
                        May need a reply
                      </span>
                    )}
                  </span>
                  <span className={`w-10 shrink-0 text-right text-muted-foreground ${T[12]}`}>{r.date}</span>
                </div>
              );
              return r.out === undefined ? (
                <div key={r.subject}>{row}</div>
              ) : (
                <div key={r.subject} className={`ib-o${r.out} grid`}>
                  <div className="min-h-0 overflow-hidden">{row}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Keil AI */}
        <div className="flex w-[calc(var(--spacing)*84)] shrink-0 flex-col border-l border-border bg-card">
          <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-border px-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq.svg" alt="" className="size-4 dark:hidden" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/keilhq-white.svg" alt="" className="hidden size-4 dark:block" />
            <span className={`font-semibold ${T[14]}`}>Keil AI</span>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col gap-4 px-5 pt-5">
            <p className={`ib-hint leading-[1.55] text-muted-foreground ${T[13]}`}>Catch up on what came in while you were away.</p>
            <div className={`ib-ask ml-auto max-w-[88%] bg-muted px-4 py-3 leading-[1.5] opacity-0 ${R.xl} ${T[13]}`}>What did I miss this week?</div>
            <div className="relative">
              <div className={`ib-think absolute inset-x-0 top-0 flex items-center gap-2 text-muted-foreground opacity-0 ${T[13]}`}>
                <span className="flex gap-1">
                  <span className="ib-dot size-1.5 rounded-full bg-foreground" />
                  <span className="ib-dot size-1.5 rounded-full bg-foreground" />
                  <span className="ib-dot size-1.5 rounded-full bg-foreground" />
                </span>
                Reading 21 new emails
              </div>
              <div className={`ib-answer border border-border bg-background/60 p-4 opacity-0 ${R.lg}`}>
                <div className={`font-semibold ${T[13]}`}>3 client emails. 2 may need a reply.</div>
                <ul className={`mt-3 space-y-2.5 ${T[12]}`}>
                  {[
                    { t: "Maya wants the pricing link easier to find", flag: true },
                    { t: "Ravi asks about the November invoice", flag: true },
                    { t: "Dana shared kickoff notes", flag: false },
                  ].map((b) => (
                    <li key={b.t} className="flex items-start gap-2.5 text-muted-foreground">
                      <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${b.flag ? "bg-amber-400" : "bg-muted-foreground/40"}`} />
                      {b.t}
                    </li>
                  ))}
                </ul>
                <div className={`mt-3 text-muted-foreground ${T[11]}`}>12 newsletters and 6 notifications are in their own views.</div>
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
