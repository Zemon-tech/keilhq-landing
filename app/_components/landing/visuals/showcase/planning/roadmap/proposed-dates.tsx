import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* What you get 3: proposed dates on a short timeline */
export function ProposedDates() {
  // Bars are wide enough for their full label at card width (about 380px).
  const bars = [
    { title: "Visual design", start: 0, len: 4, tone: "border-violet-500/35 bg-violet-500/15 text-violet-700 dark:text-violet-300" },
    { title: "AI support chatbot", start: 2, len: 6, tone: "border-sky-500/35 bg-sky-500/15 text-sky-700 dark:text-sky-300" },
    { title: "Contact page", start: 4, len: 4, tone: "border-sky-500/35 bg-sky-500/15 text-sky-700 dark:text-sky-300" },
    { title: "Testing", start: 6, len: 4, tone: "border-dashed border-copper/60 bg-copper/10 text-copper" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Proposed dates</span>
        <span className="text-[11.5px] text-muted-foreground">8 to 19 June</span>
      </div>
      <div className="relative px-4 py-4">
        <div className="absolute inset-x-4 inset-y-0 grid grid-cols-10">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="border-r border-border/50" />
          ))}
        </div>
        <div className="relative space-y-2.5">
          {bars.map((b) => (
            <div key={b.title} className="relative h-8">
              <div
                className={`absolute inset-y-0 flex items-center truncate rounded-md border px-2 text-[11.5px] font-medium ${b.tone}`}
                style={{ left: `${b.start * 10}%`, width: `${b.len * 10}%` }}
              >
                {b.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
