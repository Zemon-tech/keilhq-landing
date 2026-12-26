import {
  type Member,
} from "@/_components/landing/visuals/showcase/_shared/team";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";

/* Showcase 3: a proposed slot that fits around work already planned */
export function ProposedSlot() {
  const days = ["M 15", "T 16", "W 17", "T 18", "F 19"];
  const lanes: { who: Member; blocks: { start: number; len: number; label: string; proposed?: boolean }[] }[] = [
    { who: "Satyajit", blocks: [{ start: 0, len: 1, label: "Chatbot" }, { start: 4, len: 1, label: "Go-live" }] },
    { who: "Harshit", blocks: [{ start: 0, len: 1, label: "Contact" }, { start: 1, len: 3, label: "Testing", proposed: true }] },
    { who: "Shashi", blocks: [{ start: 2, len: 2, label: "Design fixes" }] },
  ];
  // One-day blocks are too narrow for a label at card width, so they show as booked time only.
  const showLabel = (len: number) => len >= 2;
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Week 2</span>
        <KeilAiTag label="Proposed" />
      </div>
      <div className="px-4 py-3">
        <div className="ml-9 grid grid-cols-5 text-center text-[10.5px] text-muted-foreground">
          {days.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="mt-2 space-y-2.5">
          {lanes.map((l) => (
            <div key={l.who} className="flex items-center gap-3">
              <Face name={l.who} className="size-6" />
              <div className="relative h-9 flex-1 rounded-md bg-muted/50">
                {l.blocks.map((b) => (
                  <div
                    key={b.label}
                    className={`absolute inset-y-1 flex items-center truncate rounded px-2 text-[11px] font-medium ${b.proposed ? "border border-dashed border-copper/60 bg-copper/10 text-copper" : "bg-muted-foreground/15 text-muted-foreground"}`}
                    style={{ left: `calc(${b.start * 20}% + 2px)`, width: `calc(${b.len * 20}% - 4px)` }}
                    title={b.label}
                  >
                    {showLabel(b.len) && b.label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* Legend, so unlabelled blocks still read */}
        <div className="mt-3.5 flex items-center gap-4 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm bg-muted-foreground/15" />
            Booked
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-4 rounded-sm border border-dashed border-copper/60 bg-copper/10" />
            Proposed
          </span>
        </div>
      </div>
    </div>
  );
}
