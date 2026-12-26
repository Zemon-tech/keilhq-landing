import { CheckCircle2 } from "lucide-react";
import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

/* How it works 2: Keil AI answers with a draft plan */
export function RoadmapDraft() {
  const rows: { m: string; when: string; who: Member; team: Member[] }[] = [
    { m: "Design and copy", when: "Days 1\u20134", who: "Shashi", team: ["Shashi", "Shivang"] },
    { m: "Home and about pages", when: "Days 4\u20136", who: "Satyajit", team: ["Satyajit", "Shashi"] },
    { m: "Products and case studies", when: "Days 5\u20137", who: "Harshit", team: ["Harshit", "Shivang"] },
    { m: "AI support chatbot", when: "Days 3\u20138", who: "Satyajit", team: ["Satyajit", "Harshit"] },
    { m: "Contact page", when: "Day 8", who: "Harshit", team: ["Harshit"] },
    { m: "Testing and go-live", when: "Days 8\u201310", who: "Harshit", team: ["Harshit", "Satyajit", "Shashi"] },
  ];
  const cols = "grid-cols-[1fr_78px_92px_64px]";
  return (
    <div className={`${SC_CARD} mx-auto max-w-[540px]`}>
      <div className="px-5 pb-5 pt-4">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <CheckCircle2 className="size-3.5 text-copper" />
          Checked the Development project and 4 team calendars
        </div>
        <p className="mt-3 text-[13.5px] leading-[1.55] text-foreground">
          Here&rsquo;s a draft plan. Satyajit is on the chatbot until Mon 15, so Harshit takes testing.
        </p>
        <div className="mt-4 overflow-hidden rounded-xl border border-border">
          <div className={`grid ${cols} gap-2 bg-muted/60 px-4 py-2 text-[11px] font-medium text-muted-foreground`}>
            <span>Milestone</span>
            <span>Window</span>
            <span>Assignee</span>
            <span>Team</span>
          </div>
          {rows.map((r) => (
            <div key={r.m} className={`grid ${cols} items-center gap-2 border-t border-border px-4 py-2.5 text-[12.5px]`}>
              <span className="truncate font-medium text-foreground">{r.m}</span>
              <span className="text-muted-foreground">{r.when}</span>
              <span className="inline-flex min-w-0 items-center gap-1.5 text-foreground">
                <Face name={r.who} className="size-5" />
                <span className="truncate">{r.who}</span>
              </span>
              <span className="flex -space-x-1.5">
                {r.team.map((t) => (
                  <Face key={t} name={t} className="size-5 ring-2 ring-card" />
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
