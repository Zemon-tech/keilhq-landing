import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { BsDocHeader, BsPeople, BsIdea, BS_COLOR } from "./_parts";

/* How it works 2: teammates add ideas to the shared doc */
export function BsCollect() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <BsDocHeader
        right={
          <span className="inline-flex items-center gap-2">
            <BsPeople />
            <span className="rounded-md border border-border px-2.5 py-1 text-[11.5px] font-medium text-foreground">Share</span>
          </span>
        }
      />
      <div className="px-2 py-1">
        <div className="px-4 pt-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Ideas</div>
        <BsIdea who="Shashi" text="Post a launch thread on LinkedIn" />
        <BsIdea who="Harshit" text="Run a live demo on launch day" />
        <BsIdea who="Satyajit" text="Offer a free month on the yearly plan" />
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="h-5 w-1 shrink-0 rounded-full" style={{ background: BS_COLOR.Harshit }} />
          <span className="text-[13.5px] text-foreground">Post in two founder groups</span>
          <span className="h-4 w-0.5" style={{ background: BS_COLOR.Harshit }} />
        </div>
      </div>
    </div>
  );
}
