import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { MeetRecorder } from "./_parts";

/* Showcase 1: the recorder running over an online call in the browser */
export function MeetBrowserRecorder() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2 border-b border-border px-3.5 py-2.5">
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="size-2 rounded-full bg-muted-foreground/30" />
        <span className="ml-2 flex-1 truncate rounded-md bg-muted/70 px-2.5 py-1 font-mono text-[10.5px] text-muted-foreground">
          meet.google.com/acm-kick-off
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 p-3">
        {(["Shashi", "Harshit", "Shivansh"] as Member[]).map((p) => (
          <div key={p} className="grid aspect-[4/3] place-items-center rounded-lg bg-muted/60">
            <Face name={p} className="size-9" />
          </div>
        ))}
      </div>
      <div className="flex justify-center pb-4 pt-2">
        <MeetRecorder />
      </div>
    </div>
  );
}
