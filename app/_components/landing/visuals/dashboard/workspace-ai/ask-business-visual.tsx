import { Calendar, Sparkles } from "lucide-react";

export function AskBusinessVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="rounded-sm border border-border bg-card/70 px-3 py-2 flex items-center gap-2">
        <Sparkles className="size-3.5 text-copper shrink-0" />
        <span className="text-[11.5px] text-foreground font-medium">
          Which retainers have an overdue invoice and a call this week?
        </span>
      </div>

      <div className="flex flex-col divide-y divide-border/70 rounded-sm border border-border/80 bg-card/30 overflow-hidden">
        {[
          {
            client: "Northstar Studio",
            invoice: "$4,800 · 6d overdue",
            call: "Thu 11:00 AM",
            tone: "text-clay dark:text-sandstone",
          },
          {
            client: "Verve Commerce",
            invoice: "$3,200 · 2d overdue",
            call: "Fri 2:30 PM",
            tone: "text-marigold",
          },
        ].map((row) => (
          <div key={row.client} className="px-3.5 py-2.5 flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-[12px] font-semibold text-foreground">{row.client}</span>
              <span className={`text-[10.5px] font-medium ${row.tone}`}>{row.invoice}</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted text-[10.5px] font-medium text-foreground/85">
              <Calendar className="size-3 text-muted-foreground" />
              {row.call}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
