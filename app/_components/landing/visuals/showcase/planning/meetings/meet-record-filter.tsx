import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { MEET_TITLE } from "./_parts";

/* What you get 1 (wide panel, no chrome): the transcript, filtered to one speaker */
export function MeetRecordFilter() {
  const people: Member[] = ["Shashi", "Harshit", "Shivansh", "Satyajit"];
  const lines = [
    { t: "03:40", text: "I can take testing and fix the bugs from QA." },
    { t: "14:05", text: "I\u2019ll need the staging link by Wednesday." },
    { t: "21:50", text: "Bug list goes in the Development project." },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <span className="font-display text-[15px] font-semibold text-foreground">Transcript</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">{MEET_TITLE} &middot; 24 min</span>
      </div>
      <div className="flex flex-wrap gap-1.5 pb-3">
        {people.map((p) => (
          <span
            key={p}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[11.5px] ${p === "Harshit" ? "border-foreground/30 bg-muted font-medium text-foreground" : "border-border text-muted-foreground"}`}
          >
            <Face name={p} className="size-4" />
            {p}
          </span>
        ))}
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        {lines.map((l) => (
          <div key={l.t} className="flex gap-3 px-4 py-3">
            <span className="w-10 shrink-0 pt-0.5 font-mono text-[11px] text-muted-foreground">{l.t}</span>
            <span className="text-[13.5px] leading-[1.5] text-foreground">{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
