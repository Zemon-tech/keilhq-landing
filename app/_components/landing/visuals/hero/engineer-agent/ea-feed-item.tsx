import {
  CircleDot,
  GitPullRequest,
} from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { GithubLogo } from "./_parts";
import { type FeedItem } from "./engineer-agent.data";

function Pill({ label, tone }: { label: string; tone: "open" | "review" | "draft" | "done" }) {
  const tones = {
    open: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
    review: "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400",
    draft: "border-border bg-muted text-muted-foreground",
    done: "border-copper/30 bg-copper/10 text-copper",
  };
  return (
    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 font-medium ${T[11]} ${tones[tone]}`}>
      {label}
    </span>
  );
}

export function EaFeedItem({ item }: { item: FeedItem }) {
  const RefIcon = item.ref?.kind === "issue" ? CircleDot : GitPullRequest;
  return (
    <div className="flex gap-3.5">
      <div className="relative shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.photo} alt="" className="size-9 rounded-full object-cover" />
        {item.via === "GitHub" && (
          <span className="absolute -bottom-1 -right-1 grid size-4.5 place-items-center rounded-full border border-border bg-background">
            <GithubLogo className="size-2.75" />
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className={`font-semibold ${T[14]}`}>{item.who}</span>
          <span className={`inline-flex items-center gap-1 rounded-md border border-border bg-muted px-1.5 py-0.5 text-muted-foreground ${T[11]}`}>
            {item.via === "GitHub" && <GithubLogo className="size-2.75" />}
            via {item.via}
          </span>
          <span className={`text-muted-foreground ${T[12]}`}>{item.time}</span>
        </div>
        <p className={`mt-1 leading-[1.5] text-foreground/90 ${T[14]}`}>{item.text}</p>
        {item.ref && (
          <div className={`mt-2.5 flex w-[calc(var(--spacing)*150)] items-center gap-3 border border-border bg-card px-3.5 py-2.5 ${R.lg}`}>
            <span className={`grid size-7 shrink-0 place-items-center border border-border bg-muted text-muted-foreground ${R.md}`}>
              <RefIcon className="size-3.5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0 flex-1">
              <div className={`truncate font-medium ${T[13]}`}>{item.ref.title}</div>
              <div className={`truncate font-mono text-muted-foreground ${T[11]}`}>{item.ref.meta}</div>
            </div>
            <Pill label={item.ref.pill} tone={item.ref.tone} />
          </div>
        )}
      </div>
    </div>
  );
}
