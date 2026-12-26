import {
  GitMerge,
  Sparkles,
} from "lucide-react";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* How it works, step 4: the PR merges, the task turns Done, and an AI summary sums up the work */
export function MergeSummary() {
  const task = "Fix checkout timeout on slow networks";
  const summary =
    "Shashi reported checkout failing after 30 seconds. Shivang\u2019s agent added a retry with backoff and tests. Harshit merged #128, so the fix is live. Left: a note in the docs.";
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <StatusIcon state="done" />
        <span className="min-w-0 flex-1 truncate text-[14px] font-semibold text-foreground">{task}</span>
        <StatusPill label="Done" tone="done" />
      </div>

      <div className="space-y-4 px-5 py-5">
        {/* The merge, from GitHub */}
        <div className="flex gap-3">
          <Face name="Harshit" className="size-8" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[13px]">
              <span className="font-semibold text-foreground">Harshit</span>
              <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[10.5px] text-muted-foreground">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/github.svg" alt="" className="size-2.5 object-contain dark:invert" />
                via GitHub
              </span>
              <span className="text-[11.5px] text-muted-foreground">2m ago</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[13.5px] text-foreground">
              <GitMerge className="size-3.5 shrink-0 text-violet-600 dark:text-violet-400" />
              <span className="truncate">Merged #128 Retry slow payments</span>
            </div>
            {/* Status change on the linked task */}
            <div className="mt-2 flex items-center gap-2 text-[12px] text-muted-foreground">
              <StatusPill label="In Progress" tone="progress" />
              <span>&rarr;</span>
              <StatusPill label="Done" tone="done" />
            </div>
          </div>
        </div>

        {/* AI summary of the task */}
        <div className="rounded-xl border border-border bg-background/60 p-3.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10.5px] font-medium text-violet-600 dark:text-violet-400">
              <Sparkles className="size-2.5" />
              AI Summary
            </span>
            <span className="ml-auto text-[11px] text-muted-foreground">Updated just now</span>
          </div>
          <p className="mt-2 text-[12.5px] leading-[1.55] text-muted-foreground">{summary}</p>
        </div>
      </div>
    </div>
  );
}
