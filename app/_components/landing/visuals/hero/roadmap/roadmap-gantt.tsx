import {
  Check,
  ChevronDown,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { Ring } from "@/_components/landing/visuals/hero/_shared/ring";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { type Person, RM_DAYS, RM_TODAY, RM_PLAN } from "./roadmap.data";
import { Avatar, RmBar } from "./_parts";

/* ---------- Roadmap planning: Gantt view of a suggested plan ---------- */

export function RoadmapGantt() {
  const people: Person[] = ["Shashi", "Satyajit", "Harshit", "Shivang"];
  return (
    <HeroCanvas>
      <HeroRail />
      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
          <span className={`text-muted-foreground ${T[14]}`}>Projects</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[14]}`}>Acme website</span>
          <div className={`ml-6 flex items-center gap-0.5 border border-border bg-card p-0.5 ${R.lg}`}>
            {["Gantt", "List", "Board"].map((v) => (
              <span
                key={v}
                className={`px-3 py-1 ${R.md} ${T[13]} ${v === "Gantt" ? "border border-border bg-muted font-medium text-foreground" : "border border-transparent text-muted-foreground"}`}
              >
                {v}
              </span>
            ))}
          </div>
          <div className="ml-auto flex -space-x-1.5">
            {people.map((p) => (
              <Avatar key={p} who={p} className="size-7 ring-2 ring-background" />
            ))}
          </div>
          <span className={`inline-flex items-center gap-1.5 border border-border px-3 py-1.5 text-muted-foreground ${R.md} ${T[13]}`}>
            <SlidersHorizontal className="size-3.5" strokeWidth={1.8} />
            Filter
          </span>
        </div>

        <div className="flex min-h-0 flex-1">
          {/* Task table */}
          <div className="w-[calc(var(--spacing)*96)] shrink-0 border-r border-border">
            <div className={`flex h-11 items-center border-b border-border px-5 text-muted-foreground ${T[12]}`}>
              <span className="flex-1">Title</span>
              <span className="w-18">Duration</span>
              <span className="w-12 text-right">Owner</span>
            </div>
            {RM_PLAN.map((g) => (
              <div key={g.name}>
                <div className={`flex h-10 items-center gap-2 bg-muted/50 px-5 font-semibold ${T[13]}`}>
                  <ChevronDown className="size-3.5 text-muted-foreground" />
                  <span className="flex-1">{g.name}</span>
                  <span className={`w-18 font-normal text-muted-foreground ${T[12]}`}>{g.days}</span>
                  <span className="w-12" />
                </div>
                {g.tasks.map((t) => (
                  <div key={t.title} className="flex h-11 items-center gap-2.5 pl-10 pr-5">
                    {t.done ? <Check className="size-4 shrink-0 text-copper" strokeWidth={2.4} /> : <Ring state={t.start <= RM_TODAY ? "doing" : "todo"} />}
                    <span className={`min-w-0 flex-1 truncate ${T[13]}`}>{t.title}</span>
                    <span className={`w-18 text-muted-foreground ${T[12]}`}>{t.days}</span>
                    <span className="flex w-12 justify-end">
                      <Avatar who={t.who} className="size-6" />
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="relative min-w-0 flex-1">
            {/* Day columns */}
            <div className="absolute inset-0 grid grid-cols-10">
              {RM_DAYS.map((d, i) => (
                <div key={d} className={`border-r border-border/60 ${i === 4 ? "border-r-border" : ""} ${i === RM_TODAY ? "bg-muted/40" : ""}`} />
              ))}
            </div>
            <div className={`relative grid h-11 grid-cols-10 border-b border-border text-center text-muted-foreground ${T[11]}`}>
              {RM_DAYS.map((d, i) => (
                <span key={d} className="flex items-center justify-center">
                  <span className={i === RM_TODAY ? `bg-foreground px-1.5 py-0.5 font-semibold text-background ${R.md}` : ""}>{d}</span>
                </span>
              ))}
            </div>
            {/* Today line */}
            <div className="absolute bottom-0 top-11 w-px bg-foreground/40" style={{ left: `${((RM_TODAY + 0.5) / 10) * 100}%` }} />

            {RM_PLAN.map((g) => (
              <div key={g.name}>
                <div className="relative h-10">
                  <div
                    className="absolute top-1/2 h-px bg-border"
                    style={{
                      left: `${(Math.min(...g.tasks.map((t) => t.start)) / 10) * 100}%`,
                      right: `${100 - (Math.max(...g.tasks.map((t) => t.start + t.len)) / 10) * 100}%`,
                    }}
                  />
                </div>
                {g.tasks.map((t) => (
                  <div key={t.title} className="relative h-11">
                    <RmBar task={t} phase={g.phase} height="h-8" />
                  </div>
                ))}
              </div>
            ))}

            {/* Keil AI suggestion on the dashed bar */}
            <div
              className={`absolute w-[calc(var(--spacing)*68)] border border-border bg-card p-4 shadow-[0_16px_40px_rgba(0,0,0,0.3)] ${R.lg}`}
              style={{ left: "25%", top: "calc(var(--spacing)*98)" }}
            >
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/keilhq.svg" alt="" className="size-3.5 dark:hidden" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/keilhq-white.svg" alt="" className="hidden size-3.5 dark:block" />
                <span className={`font-semibold ${T[13]}`}>Suggested by Keil AI</span>
              </div>
              <div className={`mt-3 space-y-2 ${T[12]}`}>
                <div className="flex items-center gap-2">
                  <span className="w-12 text-muted-foreground">Owner</span>
                  <Avatar who="Harshit" className="size-5" />
                  <span className="font-medium">Harshit</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-12 text-muted-foreground">Dates</span>
                  <span className="font-medium">Tue 16 to Thu 18</span>
                </div>
              </div>
              <p className={`mt-3 leading-[1.5] text-muted-foreground ${T[12]}`}>
                Satyajit is on the chatbot until Mon 15. Harshit is free after the contact page.
              </p>
              <div className="mt-3.5 flex gap-2">
                <span className={`bg-foreground px-3 py-1.5 font-semibold text-background ${R.md} ${T[12]}`}>Accept</span>
                <span className={`border border-border px-3 py-1.5 text-muted-foreground ${R.md} ${T[12]}`}>Change</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
