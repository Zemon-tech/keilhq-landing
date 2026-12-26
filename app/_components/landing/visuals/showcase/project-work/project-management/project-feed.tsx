import {
  CheckSquare,
  Sparkles,
} from "lucide-react";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";
import { STEP_CARD } from "./_parts";

/* Step 4: the timeline of everything happening in the project */
export function ProjectFeed() {
  const events: {
    who: Member | "AI";
    action: string;
    time: string;
    task: string;
    change: string;
    pill: string;
    tone: "progress" | "review" | "done" | "todo";
  }[] = [
    { who: "Satyajit", action: "Moved 1 task", time: "2:10 pm", task: "Build the website pages", change: "Todo \u2192 In Progress", pill: "In Progress", tone: "progress" },
    { who: "AI", action: "Created 2 tasks from the meeting", time: "1:40 pm", task: "Fix contact form emails", change: "Created task", pill: "Todo", tone: "todo" },
    { who: "Harshit", action: "Completed 1 task", time: "11:05 am", task: "Train the support chatbot", change: "In Review \u2192 Done", pill: "Done", tone: "done" },
  ];
  return (
    <div className={`${STEP_CARD} max-w-[480px] p-5`}>
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="rounded-md border border-border bg-background/60 px-3 py-0.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Today
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="space-y-5">
        {events.map((e) => (
          <div key={e.task}>
            <div className="flex items-center gap-3">
              {e.who === "AI" ? (
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  <Sparkles className="size-4" />
                </span>
              ) : (
                <Face name={e.who} className="size-8" />
              )}
              <div className="min-w-0 flex-1 text-[13px]">
                <span className="font-semibold text-foreground">
                  {e.who === "AI" ? "AI agent" : e.who}
                </span>
                <span className="text-muted-foreground"> &middot; {e.action}</span>
              </div>
              <span className="text-[11px] text-muted-foreground">{e.time}</span>
            </div>

            <div className="ml-4 mt-2 flex items-center gap-2.5 border-l border-border pl-5">
              <span className="grid size-6 shrink-0 place-items-center rounded-md border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <CheckSquare className="size-3" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12.5px] font-medium text-foreground">{e.task}</div>
                <div className="truncate text-[11px] text-muted-foreground">{e.change}</div>
              </div>
              <StatusPill label={e.pill} tone={e.tone} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
