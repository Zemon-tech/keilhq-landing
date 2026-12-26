import { Mic } from "lucide-react";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { MEET_TITLE } from "./_parts";

/* What you get 4 (wide panel, no chrome): ask Keil AI about the meeting later */
export function MeetAskLater() {
  return (
    <div className="w-full max-w-[520px] space-y-4">
      <div className="ml-auto max-w-[85%] rounded-2xl bg-muted px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
        What did we decide about the first draft in the Acme kickoff?
      </div>
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <KeilAiTag />
        </div>
        <p className="mt-2.5 text-[13.5px] leading-[1.55] text-foreground">
          The first draft ships on Fri 12 June. Satyajit owns it, and Harshit tests it before then.
        </p>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2 py-1 text-[11px] text-muted-foreground">
          <Mic className="size-3" />
          {MEET_TITLE} &middot; 12:30
        </div>
      </div>
    </div>
  );
}
