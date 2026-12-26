import { CalendarDays } from "lucide-react";
import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { MEET_TITLE } from "./_parts";

/* How it works 1: the meeting is set up, and will be recorded */
export function MeetSetup() {
  const people: Member[] = ["Shashi", "Harshit", "Saanvi", "Shivansh", "Satyajit", "Shivang"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <CalendarDays className="size-4 text-muted-foreground" />
        <span className="text-[13.5px] font-semibold text-foreground">New meeting</span>
      </div>
      <div className="space-y-4 px-5 py-5">
        <div className="font-display text-[20px] font-semibold tracking-[-0.01em] text-foreground">{MEET_TITLE}</div>
        <div className="space-y-2.5 text-[13px]">
          <div className="flex items-center gap-3">
            <span className="w-24 text-muted-foreground">When</span>
            <span className="text-foreground">Tue 9 June, 11:00 to 11:30</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-24 text-muted-foreground">Participants</span>
            <span className="flex -space-x-1.5">
              {people.map((p) => (
                <Face key={p} name={p} className="size-6 ring-2 ring-card" />
              ))}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-24 text-muted-foreground">Recording</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-[11.5px] font-medium text-red-500">
              <span className="size-1.5 rounded-full bg-red-500" />
              Participants told
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
