import {
  Sparkles,
  Terminal,
} from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { GithubMark } from "./_parts";
import React from "react";

/* Outcome 2: one feed for people, AI agents, the IDE and GitHub */
export function FeedSources() {
  const rows: {
    icon: React.ReactNode;
    text: React.ReactNode;
    source: string;
    time: string;
  }[] = [
    {
      icon: <Face name="Satyajit" className="size-8" />,
      text: <><b className="font-semibold">Satyajit</b> moved a task to In Progress</>,
      source: "KeilHQ",
      time: "2m",
    },
    {
      icon: (
        <span className="grid size-8 place-items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400">
          <Sparkles className="size-4" />
        </span>
      ),
      text: <><b className="font-semibold">AI agent</b> wrote the weekly summary</>,
      source: "AI agent",
      time: "14m",
    },
    {
      icon: (
        <span className="grid size-8 place-items-center rounded-md border border-border bg-muted/60 text-foreground">
          <Terminal className="size-4" />
        </span>
      ),
      text: <><b className="font-semibold">Shivang</b> logged work from the IDE</>,
      source: "Coding agent",
      time: "1h",
    },
    {
      icon: (
        <span className="grid size-8 place-items-center rounded-md border border-border bg-muted/60 text-foreground">
          <GithubMark className="size-4" />
        </span>
      ),
      text: <><b className="font-semibold">Harshit</b> merged pull request #42</>,
      source: "GitHub",
      time: "2h",
    },
  ];
  return (
    <div className={`${SC_CARD} max-w-[420px]`}>
      <div className="border-b border-border px-5 py-3">
        <span className="font-display text-[14px] font-semibold text-foreground">Project feed</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.source} className="flex items-center gap-3 px-5 py-3.5">
            {r.icon}
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] text-foreground">{r.text}</div>
              <div className="text-[11.5px] text-muted-foreground">{r.source}</div>
            </div>
            <span className="text-[11.5px] text-muted-foreground">{r.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
