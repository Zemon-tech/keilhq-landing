import { ChevronRight, ClipboardList, Eye, FileText, Folder, Link2, Users } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { DWF_CSS } from "./docs-forms.css";

/* ---------- Docs, wiki and forms: write it, share it, hear back (animated) ----------
   One 16s loop, all CSS (see docs-forms.css.ts for the timeline): two people write a
   spec together, the share link shows views and visitors, then a feedback form fills a
   CRM database and the new responses are moved to Triage. */

const FOLDERS = [
  { name: "Specs", owner: "Shashi" as const, open: true },
  { name: "Meetings", owner: "Harshit" as const, open: false },
  { name: "Wiki", owner: "Saanvi" as const, open: false },
  { name: "Files", owner: "Shivang" as const, open: false },
];

const RESPONSES = [
  { who: "Meera K.", rating: "5 / 5", text: "Setup took five minutes" },
  { who: "Daniel O.", rating: "4 / 5", text: "Templates helped a lot" },
  { who: "Ritu S.", rating: "3 / 5", text: "Wanted a shorter tour" },
];

function Stat({ icon: Icon, label, value }: { icon: typeof Eye; label: string; value: string }) {
  return (
    <div className={`flex-1 border border-border bg-background/60 px-3.5 py-2.5 ${R.lg}`}>
      <div className={`flex items-center gap-1.5 text-muted-foreground ${T[11]}`}>
        <Icon className="size-3.5" strokeWidth={1.8} />
        {label}
      </div>
      <div className={`dwf-views mt-1 font-semibold opacity-0 ${T[16]}`}>{value}</div>
    </div>
  );
}

export function DocsFormsHero() {
  return (
    <HeroCanvas>
      <style>{DWF_CSS}</style>
      <HeroRail active={3} />
      <div className="dwf-cycle flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Docs</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`text-muted-foreground ${T[13]}`}>Specs</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Onboarding revamp spec</span>
        </div>

        <div className="flex min-h-0 flex-1 gap-6 overflow-hidden px-8 pt-6">
          {/* Folders */}
          <div className="w-[calc(var(--spacing)*44)] shrink-0">
            <div className={`mb-3 font-medium uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>Folders</div>
            <div className="space-y-1.5">
              {FOLDERS.map((f) => (
                <div
                  key={f.name}
                  className={`flex items-center gap-2.5 px-3 py-2.5 ${R.md} ${f.open ? "border border-border bg-muted" : ""}`}
                >
                  <Folder className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.7} />
                  <span className={`flex-1 truncate font-medium ${T[13]}`}>{f.name}</span>
                  <Face name={f.owner} className="size-5" />
                </div>
              ))}
            </div>
          </div>

          {/* The page, co-edited */}
          <div className={`min-w-0 flex-1 self-start border border-border bg-card px-8 py-6 ${R.xl}`}>
            <div className="flex items-center gap-2">
              <FileText className="size-4 text-muted-foreground" strokeWidth={1.7} />
              <span className={`text-muted-foreground ${T[11]}`}>Edited just now</span>
              <span className="ml-auto flex -space-x-1.5">
                <Face name="Harshit" className="size-6 ring-2 ring-card" />
                <Face name="Saanvi" className="size-6 ring-2 ring-card" />
              </span>
            </div>
            <div className={`mt-3 font-semibold tracking-tight text-[length:calc(var(--spacing)*5.5)]`}>Onboarding revamp spec</div>

            <div className="mt-5 space-y-4">
              <p className={`whitespace-nowrap ${T[14]}`}>Goal: new users reach their first project in five minutes.</p>

              <div className="relative">
                <p className={`dwf-l2 whitespace-nowrap ${T[14]}`}>Scope: invite flow, project templates and a short checklist.</p>
                <span className={`dwf-c2 absolute -top-[calc(var(--spacing)*5)] left-0 rounded-sm bg-sky-500 px-1.5 py-px font-medium text-white opacity-0 ${T[10]}`}>Harshit</span>
              </div>

              <div className="relative">
                <p className={`dwf-l3 whitespace-nowrap ${T[14]}`}>Open question: do we keep the welcome tour for returning users?</p>
                <span className={`dwf-c3 absolute -top-[calc(var(--spacing)*5)] left-0 rounded-sm bg-violet-500 px-1.5 py-px font-medium text-white opacity-0 ${T[10]}`}>Saanvi</span>
              </div>
            </div>
          </div>

          {/* Share, form and responses */}
          <div className="flex w-[calc(var(--spacing)*96)] shrink-0 flex-col gap-3">
            <div className={`dwf-share border border-border bg-card px-4 py-3.5 opacity-0 ${R.xl}`}>
              <div className="flex items-center gap-2">
                <Link2 className="size-4 text-muted-foreground" strokeWidth={1.8} />
                <span className={`flex-1 font-semibold ${T[13]}`}>Share link</span>
                <span className={`rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-medium text-sky-600 dark:text-sky-300 ${T[10]}`}>Anyone with the link</span>
              </div>
              <div className="mt-3 flex gap-3">
                <Stat icon={Eye} label="Views" value="24" />
                <Stat icon={Users} label="Unique visitors" value="9" />
              </div>
            </div>

            <div className={`dwf-form border border-border bg-card px-4 py-3.5 opacity-0 ${R.xl}`}>
              <div className="flex items-center gap-2">
                <ClipboardList className="size-4 text-muted-foreground" strokeWidth={1.8} />
                <span className={`flex-1 font-semibold ${T[13]}`}>Product feedback</span>
                <span className={`rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-medium text-emerald-600 dark:text-emerald-300 ${T[10]}`}>Linked to Feedback</span>
              </div>
              <div className={`mt-2.5 truncate text-muted-foreground ${T[11]}`}>?utm_source=newsletter</div>
            </div>

            <div className={`min-h-0 flex-1 overflow-hidden border border-border bg-card ${R.xl}`}>
              <div className="flex items-center border-b border-border px-4 py-2.5">
                <span className={`flex-1 font-semibold ${T[12]}`}>Feedback database</span>
                <span className={`dwf-count text-muted-foreground opacity-0 ${T[11]}`}>3 responses</span>
              </div>
              <div className="space-y-px">
                {RESPONSES.map((r, i) => (
                  <div key={r.who} className={`dwf-r${i + 1} flex items-center gap-2.5 border-b border-border px-4 py-2.5 opacity-0`}>
                    <div className="min-w-0 flex-1">
                      <div className={`truncate font-medium ${T[12]}`}>{r.who}</div>
                      <div className={`truncate text-muted-foreground ${T[11]}`}>{r.text}</div>
                    </div>
                    <span className={`shrink-0 text-muted-foreground ${T[11]}`}>{r.rating}</span>
                    <span className="relative grid shrink-0 [&>*]:[grid-area:1/1]">
                      <span className={`dwf-new${i + 1} rounded-full border border-border bg-muted px-2 py-0.5 text-center font-medium text-muted-foreground opacity-0 ${T[10]}`}>New</span>
                      <span className={`dwf-tri${i + 1} rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-center font-medium text-amber-600 opacity-0 dark:text-amber-300 ${T[10]}`}>Triage</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
