import { ClipboardList, Database, Eye, FileText, Folder, Link2, Search, Users } from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";
import { DWF_WRAP, DWF_WRAP_STEP, DwfHeader, DwfPill, DwfTile } from "./parts";

const FOLDERS: { name: string; owner: Member; count: string }[] = [
  { name: "Specs", owner: "Shashi", count: "14 pages" },
  { name: "Meetings", owner: "Harshit", count: "32 pages" },
  { name: "Wiki", owner: "Saanvi", count: "21 pages" },
  { name: "Files", owner: "Shivang", count: "48 files" },
];

/* ---------- Highlights (problem cards) ---------- */

/* "Where is the spec?" -> one searchable place */
export function DwfHl1() {
  return (
    <div className={DWF_WRAP}>
      <div className="p-4">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5">
          <Search className="size-3.5 text-muted-foreground" strokeWidth={1.8} />
          <span className="text-[13px] text-foreground">onboarding spec</span>
        </div>
        <div className="mt-3 space-y-2">
          {[
            { t: "Onboarding revamp spec", p: "Specs", icon: FileText, tone: "sky" as const },
            { t: "Onboarding kickoff notes", p: "Meetings", icon: FileText, tone: "violet" as const },
            { t: "Onboarding checklist", p: "Wiki", icon: FileText, tone: "emerald" as const },
          ].map((r) => (
            <div key={r.t} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
              <DwfTile tone={r.tone}>
                <r.icon className="size-4" strokeWidth={1.7} />
              </DwfTile>
              <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.t}</span>
              <DwfPill>{r.p}</DwfPill>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* "Feedback in three places" -> one form, one database */
export function DwfHl2() {
  const rows = [
    { who: "Meera K.", src: "newsletter", tone: "sky" as const },
    { who: "Daniel O.", src: "docs page", tone: "violet" as const },
    { who: "Ritu S.", src: "email", tone: "amber" as const },
  ];
  return (
    <div className={DWF_WRAP}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <DwfTile tone="emerald">
          <ClipboardList className="size-4" strokeWidth={1.7} />
        </DwfTile>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-foreground">Product feedback</div>
          <div className="text-[11.5px] text-muted-foreground">One form</div>
        </div>
        <DwfPill tone="emerald">
          <Database className="size-3" strokeWidth={1.8} />
          Feedback
        </DwfPill>
      </div>
      <div className="grid grid-cols-[1fr_auto] px-4 pt-3 text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
        <span>Response</span>
        <span>Source</span>
      </div>
      <div className="space-y-px px-4 pb-3 pt-1">
        {rows.map((r) => (
          <div key={r.who} className="flex items-center justify-between gap-3 border-b border-border py-2.5 last:border-0">
            <span className="truncate text-[13px] font-medium text-foreground">{r.who}</span>
            <DwfPill tone={r.tone}>{r.src}</DwfPill>
          </div>
        ))}
      </div>
    </div>
  );
}

/* "Don't know if anyone read it" -> views and unique visitors */
export function DwfHl3() {
  const bars = [30, 52, 40, 76, 64, 92, 58];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div className={DWF_WRAP}>
      <DwfHeader title="Onboarding revamp spec" meta="Shared link" />
      <div className="grid grid-cols-2 gap-3 p-4">
        <div className="rounded-lg border border-border bg-background/60 px-3.5 py-3">
          <div className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
            <Eye className="size-3.5" strokeWidth={1.8} />
            Views
          </div>
          <div className="mt-1 text-[22px] font-semibold text-foreground">24</div>
        </div>
        <div className="rounded-lg border border-border bg-background/60 px-3.5 py-3">
          <div className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
            <Users className="size-3.5" strokeWidth={1.8} />
            Unique visitors
          </div>
          <div className="mt-1 text-[22px] font-semibold text-foreground">9</div>
        </div>
      </div>
      <div className="flex h-[88px] items-end gap-2 px-4 pb-1">
        {bars.map((h, i) => (
          <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1.5" style={{ height: "100%" }}>
            <div className="w-full rounded-sm bg-sky-400/30" style={{ height: `${h}%` }} />
          </div>
        ))}
      </div>
      <div className="flex gap-2 px-4 pb-4 pt-1.5">
        {days.map((d, i) => (
          <span key={i} className="flex-1 text-center text-[10.5px] text-muted-foreground">{d}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------- How it works ---------- */

/* 1. Folders with one owner each */
export function DwfStep1() {
  return (
    <div className={DWF_WRAP_STEP}>
      <DwfHeader title="Folders" meta="One owner each" />
      <div className="space-y-2 p-4">
        {FOLDERS.map((f, i) => (
          <div key={f.name} className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 ${i === 0 ? "border-border bg-muted" : "border-border bg-background/60"}`}>
            <DwfTile tone={(["sky", "violet", "emerald", "amber"] as const)[i]}>
              <Folder className="size-4" strokeWidth={1.7} />
            </DwfTile>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-medium text-foreground">{f.name}</div>
              <div className="text-[11.5px] text-muted-foreground">{f.count}</div>
            </div>
            <Face name={f.owner} className="size-6" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* 2. Co-edit a page, then send a share link */
export function DwfStep2() {
  return (
    <div className={DWF_WRAP_STEP}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <span className="truncate text-[13.5px] font-semibold text-foreground">Onboarding revamp spec</span>
        <span className="flex shrink-0 -space-x-1.5">
          <Face name="Harshit" className="size-6 ring-2 ring-card" />
          <Face name="Saanvi" className="size-6 ring-2 ring-card" />
        </span>
      </div>
      <div className="space-y-3.5 px-4 py-4 text-[13px] text-foreground">
        <p>Goal: new users reach their first project in five minutes.</p>
        <div className="relative pt-4">
          <span className="absolute left-0 top-0 rounded-sm bg-sky-500 px-1.5 py-px text-[10px] font-medium text-white">Harshit</span>
          <p className="border-l-2 border-sky-500 pl-2">Scope: invite flow, templates and a short checklist.</p>
        </div>
      </div>
      <div className="mx-4 mb-4 flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2.5">
        <Link2 className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={1.8} />
        <span className="min-w-0 flex-1 truncate text-[12.5px] text-muted-foreground">Anyone with the link</span>
        <DwfPill tone="sky">Share</DwfPill>
      </div>
    </div>
  );
}

/* 3. Form linked to a CRM database, with a UTM source on the link */
export function DwfStep3() {
  return (
    <div className={DWF_WRAP_STEP}>
      <DwfHeader title="Product feedback" meta="Form" />
      <div className="space-y-2 px-4 pt-4">
        {[
          { q: "How was setup?", k: "Rating" },
          { q: "What worked well?", k: "Long answer" },
          { q: "Your email", k: "Short answer" },
        ].map((f) => (
          <div key={f.q} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
            <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{f.q}</span>
            <DwfPill>{f.k}</DwfPill>
          </div>
        ))}
      </div>
      <div className="mx-4 mt-3 flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-2.5 text-[12.5px] text-emerald-600 dark:text-emerald-300">
        <Database className="size-3.5 shrink-0" strokeWidth={1.8} />
        <span className="truncate">Responses go to the Feedback database</span>
      </div>
      <div className="mx-4 mb-4 mt-2 truncate rounded-lg border border-border px-3 py-2.5 text-[12px] text-muted-foreground">
        /forms/feedback?utm_source=newsletter
      </div>
    </div>
  );
}

/* 4. Analytics, then triage */
export function DwfStep4() {
  const rows = [
    { who: "Meera K.", text: "Setup took five minutes", tone: "amber" as const, s: "Triage" },
    { who: "Daniel O.", text: "Templates helped a lot", tone: "sky" as const, s: "In progress" },
    { who: "Ritu S.", text: "Wanted a shorter tour", tone: "muted" as const, s: "New" },
  ];
  return (
    <div className={DWF_WRAP_STEP}>
      <div className="grid grid-cols-2 gap-3 border-b border-border p-4">
        <div className="rounded-lg border border-border bg-background/60 px-3.5 py-2.5">
          <div className="text-[11.5px] text-muted-foreground">Views</div>
          <div className="mt-0.5 text-[20px] font-semibold text-foreground">128</div>
        </div>
        <div className="rounded-lg border border-border bg-background/60 px-3.5 py-2.5">
          <div className="text-[11.5px] text-muted-foreground">Completion</div>
          <div className="mt-0.5 text-[20px] font-semibold text-foreground">78%</div>
        </div>
      </div>
      <div className="px-4 pb-3 pt-3 text-[10.5px] font-medium uppercase tracking-[0.08em] text-muted-foreground">Triage list</div>
      <div className="px-4 pb-3">
        {rows.map((r) => (
          <div key={r.who} className="flex items-center gap-3 border-b border-border py-2.5 last:border-0">
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-medium text-foreground">{r.who}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{r.text}</div>
            </div>
            <DwfPill tone={r.tone}>{r.s}</DwfPill>
          </div>
        ))}
      </div>
    </div>
  );
}
