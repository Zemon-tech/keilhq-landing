import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { MeetRecorder, MEET_TITLE } from "./_parts";

/* How it works 2: record in the room or from an online call */
export function MeetRecord() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <div className="flex items-center gap-1 border-b border-border p-2">
        <span className="flex-1 rounded-md border border-border bg-muted py-1.5 text-center text-[12.5px] font-medium text-foreground">In person</span>
        <span className="flex-1 py-1.5 text-center text-[12.5px] text-muted-foreground">Online call</span>
      </div>
      <div className="flex flex-col items-center gap-4 px-5 py-9">
        <MeetRecorder />
        <span className="text-[12.5px] text-muted-foreground">{MEET_TITLE} &middot; recording in the room</span>
      </div>
    </div>
  );
}
