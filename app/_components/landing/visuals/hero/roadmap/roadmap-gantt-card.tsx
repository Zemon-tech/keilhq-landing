import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { RM_DAYS, RM_TODAY, PHASE_BAR, RM_PLAN } from "./roadmap.data";
import { Avatar } from "./_parts";

/* Listing card version: the timeline only, fewer rows, bigger type */
export function RoadmapGanttCard() {
  const rows = RM_PLAN.flatMap((g) => g.tasks.map((t) => ({ t, phase: g.phase }))).filter((r) =>
    ["Wireframes for 5 pages", "Visual design", "AI support chatbot", "Products and case studies", "Testing and client revisions", "Hosting and go-live"].includes(r.t.title)
  );
  return (
    <CardCanvas>
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-6">
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>Acme website</span>
        <span className={`border border-border bg-muted px-3 py-1 font-medium ${R.md} ${C[14]}`}>Gantt</span>
      </div>
      <div className="relative flex-1">
        <div className="absolute inset-0 grid grid-cols-10">
          {RM_DAYS.map((d, i) => (
            <div key={d} className={`border-r border-border/60 ${i === RM_TODAY ? "bg-muted/40" : ""}`} />
          ))}
        </div>
        <div className="relative flex flex-col gap-2 pt-5">
          {rows.map(({ t, phase }) => (
            <div key={t.title} className="relative h-12">
              <div
                className={`absolute top-1/2 flex h-10 -translate-y-1/2 items-center gap-2 overflow-hidden border px-2 ${R.md} ${PHASE_BAR[phase]} ${t.suggested ? "border-dashed" : ""}`}
                style={{ left: `calc(${(t.start / 10) * 100}% + 4px)`, width: `calc(${(Math.max(t.len, 3) / 10) * 100}% - 8px)`, ...(t.start + Math.max(t.len, 3) > 10 ? { left: "auto", right: "4px" } : {}) }}
              >
                <Avatar who={t.who} className="size-6" />
                <span className={`truncate font-medium ${C[14]}`}>{t.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CardCanvas>
  );
}
