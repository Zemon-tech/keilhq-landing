import {
  MapPin,
  Plus,
} from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

/* 2. Event: team, Google Meet and outside guests */
export function EventCreate() {
  const team: Member[] = ["Shashi", "Satyajit", "Harshit"];
  return (
    <div className={`${SC_CARD} max-w-[460px]`}>
      <div className="border-b border-border px-5 py-4">
        <div className="font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">
          Acme design review
        </div>
        <div className="mt-1 text-[12.5px] text-muted-foreground">
          Wed, 14 May &middot; 4:00 pm
        </div>
      </div>

      <div className="space-y-3 px-5 py-4">
        <div className="flex items-center gap-2.5 rounded-md border border-border px-3 py-2.5 text-[13px] text-muted-foreground">
          <MapPin className="size-4" />
          Add location...
        </div>

        <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
          <div>
            <div className="text-[13.5px] font-medium text-foreground">Schedule Google Meet</div>
            <div className="text-[11.5px] text-muted-foreground">
              A video link is added to the event for you.
            </div>
          </div>
          <span className="flex h-5 w-9 items-center justify-end rounded-full bg-copper px-0.5">
            <span className="size-4 rounded-full bg-white" />
          </span>
        </div>

        <div>
          <div className="mb-2 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            Attendees
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {team.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 py-1 pl-1 pr-2.5 text-[12px] text-foreground"
              >
                <Face name={m} className="size-5" />
                {m}
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-border px-2.5 py-1 text-[12px] text-muted-foreground">
              <Plus className="size-3.5" />
              riya@acme.com
              <span className="rounded bg-muted px-1.5 text-[10px] text-foreground">Guest</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
