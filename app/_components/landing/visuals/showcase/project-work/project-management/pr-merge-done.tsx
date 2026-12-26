import {
  CheckSquare,
  GitMerge,
  GitPullRequest,
} from "lucide-react";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

/* Merging a linked pull request in GitHub marks its KeilHQ task done */
export function PrMergeDone() {
  const entries: {
    who: Member;
    time: string;
    action: string;
    pr: { num: string; title: string; state: "Merged" | "Open" };
    task?: { title: string; pill: string; tone: "done" | "progress" };
  }[] = [
    {
      who: "Harshit",
      time: "2m ago",
      action: "Merged",
      pr: { num: "#128", title: "Retry slow payments", state: "Merged" },
      task: { title: "Checkout timeout", pill: "Done", tone: "done" },
    },
    {
      who: "Shivang",
      time: "1h ago",
      action: "Opened",
      pr: { num: "#134", title: "Timeout tests", state: "Open" },
    },
  ];
  return (
    // min-h makes the card run past the preview's bottom edge into the fade.
    <div className={`${SC_CARD} max-w-[460px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/github.svg" alt="" className="size-4 shrink-0 object-contain dark:invert" />
          keilhq/web
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-copper" />
          Connected
        </span>
      </div>
      <div className="divide-y divide-border">
        {entries.map((e) => {
          const PrIcon = e.pr.state === "Merged" ? GitMerge : GitPullRequest;
          return (
            <div key={e.pr.num} className="flex gap-3 px-5 py-3.5">
              <Face name={e.who} className="size-8" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[13px]">
                  <span className="font-semibold text-foreground">{e.who}</span>
                  <span className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
                    via GitHub
                  </span>
                  <span className="text-[11.5px] text-muted-foreground">{e.time}</span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-[13.5px] leading-[1.45] text-foreground">
                  <PrIcon
                    className={`size-3.5 shrink-0 ${e.pr.state === "Merged" ? "text-violet-600 dark:text-violet-400" : "text-muted-foreground"}`}
                  />
                  <span className="truncate">
                    {e.action} {e.pr.num} {e.pr.title}
                  </span>
                </div>
                {e.task && (
                  <div className="mt-2.5 flex items-center gap-2.5 border-l border-border pl-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md border border-copper/30 bg-copper/10 text-copper">
                      <CheckSquare className="size-3" />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-foreground">
                      {e.task.title}
                    </span>
                    <StatusPill label={e.task.pill} tone={e.task.tone} />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
