import { Check } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { PtbTile } from "./_parts";

/* How it works 1: choose a project or a teammate */
export function PtbStepChoose() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">New budget</span>
        <span className="text-[11.5px] text-muted-foreground">Budget for</span>
      </div>
      <div className="p-5">
        <div className="inline-flex rounded-lg border border-border bg-background/60 p-0.5 text-[12px] font-medium">
          <span className="rounded-md bg-foreground px-3 py-1 text-background">Project</span>
          <span className="px-3 py-1 text-muted-foreground">Teammate</span>
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-3 rounded-lg border border-foreground/40 bg-background px-3 py-2.5">
            <PtbTile kind="project" />
            <span className="flex-1 text-[13.5px] font-medium text-foreground">Website redesign</span>
            <Check className="size-4 text-foreground" strokeWidth={2.2} />
          </div>
          {["Spring launch", "Partner onboarding"].map((n) => (
            <div key={n} className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
              <PtbTile kind="project" />
              <span className="flex-1 text-[13.5px] text-foreground">{n}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 text-[11.5px] text-muted-foreground">
          <Face name="Saanvi" className="size-5" />
          or pick a teammate
        </div>
      </div>
    </div>
  );
}
