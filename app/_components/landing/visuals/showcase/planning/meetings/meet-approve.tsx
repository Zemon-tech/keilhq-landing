import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { KindChip, ApproveButtons } from "./_parts";

/* How it works 4: approve the follow-up */
export function MeetApprove() {
  const items: { title: string; who: Member; done?: boolean }[] = [
    { title: "Test the site and fix the bugs", who: "Harshit", done: true },
    { title: "Build the hero motion", who: "Shivansh", done: true },
    { title: "Ship the first draft", who: "Satyajit" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center gap-2 border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Identified action items</span>
        <span className="rounded-full border border-copper/30 bg-copper/10 px-2 py-0.5 text-[10.5px] font-medium text-copper">3 items</span>
      </div>
      <div className="space-y-2.5 p-4">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-3">
            <KindChip kind="task" />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{it.title}</span>
            <Face name={it.who} className="size-5" />
            <ApproveButtons done={it.done} />
          </div>
        ))}
      </div>
    </div>
  );
}
