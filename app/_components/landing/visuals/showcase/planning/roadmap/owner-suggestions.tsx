import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { StatusPill } from "@/_components/landing/visuals/showcase/_shared/status-pill";

/* Showcase 2: who could take a task, with the reason */
export function OwnerSuggestions() {
  const rows: { who: Member; note: string; best?: boolean }[] = [
    { who: "Harshit", note: "Free from Tue 16", best: true },
    { who: "Shivang", note: "1 task this week" },
    { who: "Satyajit", note: "On the chatbot until Mon 15" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="border-b border-border px-4 py-3">
        <div className="text-[11px] text-muted-foreground">Who could take</div>
        <div className="mt-0.5 text-[13.5px] font-semibold text-foreground">Testing and client revisions</div>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.who} className="flex items-center gap-3 px-4 py-3">
            <Face name={r.who} className="size-7" />
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-foreground">{r.who}</div>
              <div className="text-[11.5px] text-muted-foreground">{r.note}</div>
            </div>
            {r.best && <StatusPill label="Best fit" tone="done" />}
          </div>
        ))}
      </div>
    </div>
  );
}
