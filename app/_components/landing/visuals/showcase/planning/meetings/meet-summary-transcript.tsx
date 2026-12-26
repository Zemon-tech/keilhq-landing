import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SummaryTag } from "./_parts";

/* Showcase 2: summary on top, the transcript underneath */
export function MeetSummaryTranscript() {
  const lines: { who: Member; t: string; text: string }[] = [
    { who: "Shashi", t: "00:02", text: "Let\u2019s lock the scope today." },
    { who: "Harshit", t: "03:40", text: "I can take testing." },
    { who: "Shivansh", t: "08:15", text: "I\u2019ll do the hero motion." },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="border-b border-border px-4 py-3.5">
        <SummaryTag />
        <p className="mt-2 text-[13px] leading-[1.5] text-foreground">Scope is locked. First draft ships on Friday.</p>
      </div>
      <div className="space-y-2.5 px-4 py-3.5">
        {lines.map((l) => (
          <div key={l.t} className="flex items-center gap-2.5 text-[12.5px]">
            <span className="w-10 shrink-0 font-mono text-[11px] text-muted-foreground">{l.t}</span>
            <Face name={l.who} className="size-5" />
            <span className="font-semibold text-foreground">{l.who}</span>
            <span className="truncate text-muted-foreground">{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
