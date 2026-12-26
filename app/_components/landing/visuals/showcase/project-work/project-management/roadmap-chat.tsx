import {
  ArrowUp,
  Brain,
} from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

/* Step 2: ask for a roadmap, AI builds it */
export function RoadmapChat() {
  const rows: { milestone: string; window: string; owner: Member }[] = [
    { milestone: "Design and content", window: "Days 1-2", owner: "Shashi" },
    { milestone: "Website build", window: "Days 2-7", owner: "Satyajit" },
    { milestone: "AI chatbot build", window: "Days 3-7", owner: "Harshit" },
    { milestone: "QA and client demo", window: "Days 8-10", owner: "Shivang" },
  ];
  return (
    <div className="mx-auto w-full max-w-[520px] space-y-4">
      <div className="ml-auto max-w-[80%] rounded-2xl border border-border bg-muted/70 px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
        Plan a 2 week website for Acme. It needs home, about, products, case
        studies and contact pages, plus an AI chatbot for support.
      </div>

      <div className="rounded-lg border border-border bg-card p-4 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <Brain className="size-3.5" />
          Completed 5 workspace steps
        </div>
        <p className="mt-3 text-[14px] text-foreground">Here is the roadmap I will set up:</p>

        <div className="mt-3 overflow-hidden rounded-md border border-border">
          <div className="grid grid-cols-[1.5fr_0.8fr_1fr] bg-muted/50 px-3.5 py-2 text-[11px] font-medium text-muted-foreground">
            <span>Milestone</span>
            <span>Window</span>
            <span>Owner</span>
          </div>
          {rows.map((r) => (
            <div
              key={r.milestone}
              className="grid grid-cols-[1.5fr_0.8fr_1fr] items-center border-t border-border px-3.5 py-2.5 text-[13px] text-foreground"
            >
              <span className="truncate pr-2">{r.milestone}</span>
              <span className="text-muted-foreground">{r.window}</span>
              <span className="inline-flex items-center gap-1.5">
                <Face name={r.owner} className="size-4" />
                {r.owner}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-copper/40 bg-background/60 px-4 py-3 shadow-[0_0_28px_rgba(43,111,106,0.25)]">
        <span className="text-[13.5px] text-muted-foreground">
          Ask anything, or type @ to reference...
        </span>
        <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground">
          <ArrowUp className="size-3.5" />
        </span>
      </div>
    </div>
  );
}
