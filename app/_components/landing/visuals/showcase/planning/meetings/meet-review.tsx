import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

/* How it works 3: transcript and summary, side by side in tabs */
export function MeetReview() {
  const lines: { who: Member; t: string; text: string }[] = [
    { who: "Shashi", t: "00:02", text: "Let\u2019s lock the scope for the Acme site today." },
    { who: "Harshit", t: "03:40", text: "I can take testing and fix the bugs from QA." },
    { who: "Shivansh", t: "08:15", text: "I\u2019ll do the motion work for the hero." },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-1 border-b border-border p-2">
        {["Transcript", "Summary", "Action items"].map((t, i) => (
          <span
            key={t}
            className={`flex-1 rounded-md py-1.5 text-center text-[12.5px] ${i === 0 ? "border border-border bg-muted font-medium text-foreground" : "text-muted-foreground"}`}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="space-y-4 px-5 py-5">
        {lines.map((l) => (
          <div key={l.t} className="flex gap-3">
            <Face name={l.who} className="size-7" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[12px]">
                <span className="font-semibold text-foreground">{l.who}</span>
                <span className="font-mono text-muted-foreground">{l.t}</span>
              </div>
              <div className="mt-0.5 text-[13.5px] text-foreground/90">{l.text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
