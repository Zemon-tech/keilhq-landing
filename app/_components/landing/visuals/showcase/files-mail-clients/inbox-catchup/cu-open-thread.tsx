import { ChevronRight, Sparkles } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { ReplyFlag } from "./_parts";

export function CuOpenThread() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <Sparkles className="size-3.5 text-amber-400" />
        <span className="text-[13px] text-muted-foreground">Important</span>
        <ChevronRight className="size-3 text-muted-foreground" />
        <span className="truncate text-[13px] font-semibold text-foreground">Homepage feedback</span>
      </div>
      <div className="px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-muted text-[12px] font-semibold text-foreground">M</span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-semibold text-foreground">Maya Lopez</div>
            <div className="text-[11.5px] text-muted-foreground">Dec 8</div>
          </div>
          <ReplyFlag />
        </div>
        <p className="mt-3 text-[13.5px] leading-[1.55] text-foreground/90">
          The new hero looks great. Can we make the pricing link easier to find?
        </p>
      </div>
      <div className="flex items-center gap-2 border-t border-border px-5 py-3">
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Reply</span>
        <span className="rounded-md border border-border px-3 py-1.5 text-[12px] text-muted-foreground">Leave for later</span>
      </div>
    </div>
  );
}
