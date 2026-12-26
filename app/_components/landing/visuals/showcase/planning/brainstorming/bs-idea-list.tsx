import { BsIdea } from "./_parts";

/* What you get 1 (wide panel, no chrome): the shared list, one AI idea among the team's */
export function BsIdeaList() {
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <span className="font-display text-[15px] font-semibold text-foreground">Ideas</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">5 ideas from 3 people and Keil AI</span>
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        <BsIdea who="Shashi" text="Post a launch thread on LinkedIn" />
        <BsIdea who="Harshit" text="Run a live demo on launch day" />
        <BsIdea ai text="Add a referral link for each sign-up" />
        <BsIdea who="Satyajit" text="Offer a free month on the yearly plan" />
      </div>
    </div>
  );
}
