import {
  Check,
  Flag,
  ListChecks,
  X,
  Users,
  Calendar,
  Mic,
  Sparkles,
} from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { MC_CSS } from "./meetings.css";
import { MC_TITLE, MC_PEOPLE, MC_WAVE, MC_TRANSCRIPT, MC_ITEMS } from "./meetings.data";

function McRecorder({ size = "lg" }: { size?: "lg" | "sm" }) {
  const lg = size === "lg";
  return (
    <div className={`inline-flex items-center gap-4 rounded-full border border-border bg-card shadow-[0_12px_32px_rgba(0,0,0,0.3)] ${lg ? "px-6 py-4" : "px-5 py-3"}`}>
      <span className={`mc-rec rounded-full bg-red-500 ${lg ? "size-3" : "size-2.5"}`} />
      <span className={`font-semibold tabular-nums ${lg ? T[16] : T[14]}`}>
        24:<span className="mc-time" />
      </span>
      <span className={`flex items-center gap-1 ${lg ? "h-8" : "h-6"}`}>
        {MC_WAVE.map((h, i) => (
          <span
            key={i}
            className="mc-wave w-1.5 rounded-full bg-foreground/85"
            style={{ height: `${h * 100}%`, animationDelay: `${(i % 7) * -0.13}s` }}
          />
        ))}
      </span>
    </div>
  );
}

/* ---------- Meetings: record a meeting, then transcript, summary, action items (animated) ----------
   One 18s loop, all CSS:
   0-7s     top-down meeting room, people take turns speaking, the recorder runs
   6-8s     the meeting stops, "Saving the recording"
   8s       the meeting page fades in
   8-11s    Transcript tab, step "Transcript ready"
   11-13s   Summary tab, step "Summary created"
   13-17s   Action items tab, three suggested tasks, step "3 action items found"
   17-18s   fade back to the room */

export function MeetingsHero() {
  const tabs = [
    { label: "Transcript", Icon: Mic },
    { label: "Summary", Icon: Sparkles },
    { label: "Action items", Icon: ListChecks },
  ];
  const steps = [
    { cls: "mc-s1", title: "Recording saved", sub: "24 min" },
    { cls: "mc-s2", title: "Transcript ready", sub: "6 speakers" },
    { cls: "mc-s3", title: "Summary created", sub: "3 key points" },
    { cls: "mc-s4", title: "3 action items found", sub: "Waiting for your review" },
  ];
  return (
    <HeroCanvas>
      <style>{MC_CSS}</style>
      <HeroRail />
      <div className="relative min-w-0 flex-1">
        {/* Scene A: the meeting room */}
        <div className="mc-a absolute inset-0 flex flex-col">
          <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
            <span className={`font-semibold ${T[14]}`}>{MC_TITLE}</span>
            <span className={`inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 font-medium text-red-500 ${T[12]}`}>
              <span className="mc-rec size-1.5 rounded-full bg-red-500" />
              Recording
            </span>
            <span className={`ml-auto inline-flex items-center gap-1.5 text-muted-foreground ${T[13]}`}>
              <Users className="size-4" strokeWidth={1.8} />6 people
            </span>
          </div>
          <div className="relative flex-1">
            {/* Table */}
            <div className="absolute left-1/2 top-1/2 h-[calc(var(--spacing)*56)] w-[calc(var(--spacing)*150)] -translate-x-1/2 -translate-y-1/2 rounded-[calc(var(--spacing)*28)] border border-border bg-card/60" />
            {/* People */}
            {MC_PEOPLE.map((p) => (
              <div
                key={p.name}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
                style={{ left: `calc(50% + var(--spacing)*${p.x})`, top: `calc(50% + var(--spacing)*${p.y})` }}
              >
                <div className="relative">
                  {p.speak !== undefined && (
                    <span
                      className="mc-speak absolute -inset-1.5 rounded-full border-2 border-sky-300/80 shadow-[0_0_0_calc(var(--spacing)*1.5)_rgba(125,211,252,0.15)]"
                      style={{ animationDelay: `${p.speak}s` }}
                    />
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photo} alt="" className="size-16 rounded-full object-cover" />
                </div>
                <span className={`font-medium text-muted-foreground ${T[13]}`}>{p.name}</span>
              </div>
            ))}
            {/* Recorder in the middle of the table */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <McRecorder />
            </div>
            {/* Meeting ended */}
            <div className={`mc-stop absolute bottom-8 left-1/2 inline-flex items-center gap-2.5 border border-border bg-card px-4 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.3)] ${R.lg} ${T[13]}`}>
              <span className="size-2.5 rounded-sm bg-foreground" />
              <span className="font-medium">Meeting ended</span>
              <span className="text-muted-foreground">&middot; Saving the recording</span>
            </div>
          </div>
        </div>

        {/* Scene B: the meeting page */}
        <div className="mc-b absolute inset-0 flex opacity-0">
          {/* What happened after the meeting */}
          <div className="w-[calc(var(--spacing)*72)] shrink-0 border-r border-border bg-card px-6 pt-8">
            <div className={`font-semibold uppercase tracking-[0.08em] text-muted-foreground ${T[11]}`}>After the meeting</div>
            <ol className="mt-6">
              {steps.map((s, i) => (
                <li key={s.title} className={`${s.cls} relative flex gap-3.5 ${i < steps.length - 1 ? "pb-7" : ""}`}>
                  {i < steps.length - 1 && <span className="absolute left-[calc(var(--spacing)*3)] top-7 bottom-0 w-px bg-border" />}
                  <span className="relative grid size-6 shrink-0 place-items-center rounded-full border border-copper/40 bg-copper/15 text-copper">
                    <Check className="size-3.5" strokeWidth={2.6} />
                  </span>
                  <div>
                    <div className={`font-medium ${T[14]}`}>{s.title}</div>
                    <div className={`mt-0.5 text-muted-foreground ${T[12]}`}>{s.sub}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* The page, with tabs */}
          <div className="min-w-0 flex-1 px-12 pt-10">
            <h2 className={`font-display font-bold tracking-[-0.02em] text-[length:calc(var(--spacing)*8)]`}>{MC_TITLE}</h2>
            <div className={`mt-2 text-muted-foreground ${T[13]}`}>Tue 9 June &middot; 24 min &middot; Recorded</div>

            <div className="mt-6 flex items-center gap-4 border-y border-border py-3">
              <span className={`inline-flex items-center gap-2 text-muted-foreground ${T[13]}`}>
                <Users className="size-4" strokeWidth={1.8} />
                Participants
              </span>
              <span className="flex -space-x-1.5">
                {MC_PEOPLE.map((p) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={p.name} src={p.photo} alt="" className="size-7 rounded-full object-cover ring-2 ring-background" />
                ))}
              </span>
              <div className={`relative ml-auto flex border border-border bg-card p-1 ${R.lg}`}>
                <span className={`mc-tab absolute inset-y-1 left-1 w-[calc(var(--spacing)*34)] border border-border bg-muted ${R.md}`} />
                {tabs.map((t, i) => (
                  <span
                    key={t.label}
                    className={`mc-t${i + 1} relative inline-flex w-[calc(var(--spacing)*34)] items-center justify-center gap-2 py-1.5 font-medium ${T[13]}`}
                  >
                    <t.Icon className="size-3.5" strokeWidth={1.8} />
                    {t.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mt-6">
              {/* Transcript */}
              <div className="mc-p1 absolute inset-x-0 top-0 space-y-4">
                {MC_TRANSCRIPT.map((l) => (
                  <div key={l.t} className="flex gap-3.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.photo} alt="" className="size-8 shrink-0 rounded-full object-cover" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${T[13]}`}>{l.who}</span>
                        <span className={`font-mono text-muted-foreground ${T[11]}`}>{l.t}</span>
                      </div>
                      <p className={`mt-0.5 text-foreground/90 ${T[14]}`}>{l.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="mc-p2 absolute inset-x-0 top-0 opacity-0">
                <div className={`font-semibold ${T[16]}`}>Meeting summary</div>
                <p className={`mt-2 leading-[1.6] text-muted-foreground ${T[14]}`}>
                  The team agreed the scope for the Acme site. Harshit takes testing and bug fixes, Shivansh builds the hero motion, and the first draft ships on Friday.
                </p>
                <div className={`mt-5 font-semibold ${T[16]}`}>Key points</div>
                <ul className={`mt-2 space-y-1.5 text-muted-foreground ${T[14]}`}>
                  <li>&bull; Scope is locked for the five pages.</li>
                  <li>&bull; Testing and motion run in parallel.</li>
                  <li>&bull; First draft is due on Fri 12 June.</li>
                </ul>
              </div>

              {/* Action items */}
              <div className="mc-p3 absolute inset-x-0 top-0 opacity-0">
                <div className="flex items-center gap-2">
                  <span className={`font-semibold ${T[14]}`}>Identified action items</span>
                  <span className={`rounded-full border border-copper/30 bg-copper/10 px-2 py-0.5 font-medium text-copper ${T[11]}`}>3 items</span>
                </div>
                <div className="mt-4 space-y-3">
                  {MC_ITEMS.map((it, i) => (
                    <div key={it.title} className={`mc-i${i + 1} border border-border bg-card px-4 py-3 ${R.lg}`}>
                      <div className="flex items-center gap-3">
                        <span className={`inline-flex items-center gap-1.5 border border-border px-2 py-0.5 font-semibold text-muted-foreground ${R.md} ${T[11]}`}>
                          <ListChecks className="size-3.5" strokeWidth={1.8} />
                          TASK
                        </span>
                        <span className={`min-w-0 flex-1 truncate font-semibold ${T[14]}`}>{it.title}</span>
                        <span className={`grid size-7 place-items-center border border-border text-muted-foreground ${R.md}`}>
                          <X className="size-3.5" />
                        </span>
                        <span className={`grid size-7 place-items-center bg-sky-500 text-white ${R.md}`}>
                          <Check className="size-3.5" strokeWidth={2.6} />
                        </span>
                      </div>
                      <div className={`mt-2.5 flex items-center gap-4 text-muted-foreground ${T[12]}`}>
                        <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                          <Flag className="size-3.5" strokeWidth={1.8} />
                          Medium
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="size-3.5" strokeWidth={1.8} />
                          {it.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={it.photo} alt="" className="size-4 rounded-full object-cover" />
                          {it.who}
                        </span>
                        <span className="truncate italic">&ldquo;{it.quote}&rdquo;</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
