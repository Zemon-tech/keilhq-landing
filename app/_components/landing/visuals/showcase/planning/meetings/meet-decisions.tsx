import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { MEET_TITLE, SummaryTag } from "./_parts";

/* Outcome 1: the decisions, in writing, with who said them */
export function MeetDecisions() {
  const quotes: { who: Member; t: string; text: string }[] = [
    { who: "Harshit", t: "03:40", text: "I can take testing and fix the bugs." },
    { who: "Satyajit", t: "12:30", text: "Let\u2019s ship the first draft by Friday." },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="truncate text-[13.5px] font-semibold text-foreground">{MEET_TITLE}</span>
        <SummaryTag />
      </div>
      <p className="px-4 pt-3.5 text-[13px] leading-[1.55] text-muted-foreground">
        Scope is locked. Testing and the hero motion run in parallel, and the first draft ships on Friday.
      </p>
      <div className="mt-3 space-y-3 border-t border-border px-4 py-3.5">
        {quotes.map((q) => (
          <div key={q.t} className="flex gap-2.5">
            <Face name={q.who} className="size-6" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11.5px]">
                <span className="font-semibold text-foreground">{q.who}</span>
                <span className="font-mono text-muted-foreground">{q.t}</span>
              </div>
              <div className="mt-0.5 truncate text-[13px] text-foreground/90">{q.text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
