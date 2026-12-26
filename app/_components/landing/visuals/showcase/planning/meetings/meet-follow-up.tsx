import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { MeetKind, KindChip } from "./_parts";

/* Outcome 2: the proposed follow-up, each with a suggested owner */
export function MeetFollowUp() {
  const rows: { kind: MeetKind; title: string; who: Member }[] = [
    { kind: "task", title: "Test the site and fix the bugs", who: "Harshit" },
    { kind: "task", title: "Build the hero motion", who: "Shivansh" },
    { kind: "doc", title: "Acme website scope", who: "Shashi" },
    { kind: "task", title: "Ship the first draft", who: "Satyajit" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Proposed follow-up</span>
        <span className="rounded-full border border-copper/30 bg-copper/10 px-2 py-0.5 text-[10.5px] font-medium text-copper">4 items</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <KindChip kind={r.kind} />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.title}</span>
            <Face name={r.who} className="size-6" />
          </div>
        ))}
      </div>
    </div>
  );
}
