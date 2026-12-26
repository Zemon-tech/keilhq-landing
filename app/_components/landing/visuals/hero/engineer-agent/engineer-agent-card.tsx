import {
  CircleDot,
  GitPullRequest,
} from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { Ring } from "@/_components/landing/visuals/hero/_shared/ring";
import { GithubLogo } from "./_parts";
import { EA_TASK, EA_FEED } from "./engineer-agent.data";

export function EngineerAgentCard() {
  const rows = EA_FEED.slice(0, 3);
  return (
    <CardCanvas>
      {/* Task header */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-6">
        <Ring state="doing" />
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>{EA_TASK}</span>
        <span className={`border border-border bg-muted px-3 py-1 font-medium ${R.md} ${C[14]}`}>Activity</span>
      </div>

      {/* Activity */}
      <div className="flex flex-col gap-6 px-6 pt-6">
        {rows.map((item) => {
          const RefIcon = item.ref?.kind === "issue" ? CircleDot : GitPullRequest;
          return (
            <div key={item.time} className="flex gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.photo} alt="" className="size-10 shrink-0 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`font-semibold ${C[16]}`}>{item.who}</span>
                  <span className={`inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2 py-0.5 text-muted-foreground ${C[12]}`}>
                    {item.via === "GitHub" && <GithubLogo className="size-3" />}
                    via {item.via}
                  </span>
                </div>
                {item.ref ? (
                  <div className={`mt-2 flex items-center gap-3 border border-border bg-card px-3.5 py-2.5 ${R.lg}`}>
                    <RefIcon className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
                    <span className={`min-w-0 flex-1 truncate font-medium ${C[16]}`}>{item.ref.title}</span>
                    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 font-medium ${C[12]} ${item.ref.tone === "review" ? "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400" : "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400"}`}>
                      {item.ref.pill}
                    </span>
                  </div>
                ) : (
                  <p className={`mt-1 truncate text-foreground/90 ${C[16]}`}>Added a retry with backoff to the payment call.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </CardCanvas>
  );
}
