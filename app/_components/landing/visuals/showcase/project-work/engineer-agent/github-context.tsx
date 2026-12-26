import {
  GitPullRequest,
} from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";
import { ViaTag } from "./_parts";

/* Outcome 2: GitHub comments and contributors synced onto the linked task */
export function GithubContext() {
  const people: Member[] = ["Harshit", "Shivang", "Shashi"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px]`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <GitPullRequest className="size-3.5 text-violet-600 dark:text-violet-400" />
        <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-foreground">#128 Retry slow payments</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/github.svg" alt="" className="size-4 shrink-0 object-contain dark:invert" />
      </div>
      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <span className="text-[11.5px] text-muted-foreground">Contributors</span>
        <span className="ml-auto flex -space-x-1.5">
          {people.map((p) => (
            <Face key={p} name={p} className="size-6 ring-2 ring-card" />
          ))}
        </span>
      </div>
      <div className="flex gap-3 px-4 py-3.5">
        <Face name="Shashi" className="size-7" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="font-semibold text-foreground">Shashi</span>
            <ViaTag via="GitHub" />
          </div>
          <p className="mt-1 text-[13px] leading-[1.45] text-foreground">Tested on a slow network. Checkout goes through now.</p>
        </div>
      </div>
    </div>
  );
}
