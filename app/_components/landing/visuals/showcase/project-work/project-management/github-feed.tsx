import {
  CircleDot,
  GitCommitHorizontal,
  GitPullRequest,
} from "lucide-react";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { GithubMark } from "./_parts";

export function GithubFeed() {
  const rows: {
    kind: "pr" | "issue" | "commit";
    title: string;
    meta: string;
    state: string;
    tone: "done" | "review" | "progress" | "todo";
  }[] = [
    { kind: "pr", title: "Add the contact form", meta: "#42 by Harshit", state: "Merged", tone: "review" },
    { kind: "issue", title: "Chatbot fails on long messages", meta: "#38 opened by Shashi", state: "Open", tone: "done" },
    { kind: "pr", title: "Fix the mobile header spacing", meta: "#41 by Satyajit", state: "In review", tone: "progress" },
    { kind: "commit", title: "Update the pricing page copy", meta: "a41f9c2 by Shivang", state: "Commit", tone: "todo" },
  ];
  const Icon = { pr: GitPullRequest, issue: CircleDot, commit: GitCommitHorizontal };
  return (
    <div className={`${SC_CARD} max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
          <GithubMark className="size-4" />
          acme/website
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-copper" />
          Connected
        </span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => {
          const K = Icon[r.kind];
          return (
            <div key={r.title} className="flex items-center gap-3 px-5 py-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-muted/60 text-muted-foreground">
                <K className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-medium text-foreground">{r.title}</div>
                <div className="truncate text-[11.5px] text-muted-foreground">{r.meta}</div>
              </div>
              <StatusPill label={r.state} tone={r.tone} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
