import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { BsDocHeader, BsPeople, BS_COLOR } from "./_parts";

/* Outcome 1: everyone's ideas in one place, even at different times */
export function BsTeamIdeas() {
  const rows: { who: Member; text: string; when: string }[] = [
    { who: "Shashi", text: "Launch thread on LinkedIn", when: "Mon" },
    { who: "Harshit", text: "Live demo on launch day", when: "Tue" },
    { who: "Satyajit", text: "Free month on the yearly plan", when: "Wed" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <BsDocHeader right={<BsPeople />} />
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.text} className="flex items-center gap-3 px-4 py-3">
            <span className="h-5 w-1 shrink-0 rounded-full" style={{ background: BS_COLOR[r.who] }} />
            <span className="min-w-0 flex-1 truncate text-[13.5px] text-foreground">{r.text}</span>
            <Face name={r.who} className="size-6" />
            <span className="w-8 shrink-0 text-right text-[11px] text-muted-foreground">{r.when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
