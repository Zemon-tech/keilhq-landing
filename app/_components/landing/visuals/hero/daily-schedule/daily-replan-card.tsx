import {
  Flag,
  Video,
} from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { type DsBlock, DS_TONE, DS_BAR } from "./daily-schedule.data";

/* Listing card version: static and sparse. The replanned afternoon in three blocks. */
export function DailyReplanCard() {
  const rows: { time: string; title: string; kind: DsBlock["kind"]; note?: string }[] = [
    { time: "10:30", title: "Client call with Acme", kind: "meeting" },
    { time: "1:00", title: "Review the Acme proposal", kind: "urgent", note: "New" },
    { time: "4:00", title: "Write the blog draft", kind: "task", note: "Moved" },
  ];
  return (
    <CardCanvas>
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-7">
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>Tue 9 June</span>
        <span className={`border border-border bg-muted px-3 py-1 font-medium ${R.md} ${C[14]}`}>Day</span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-5 px-7">
        {rows.map((r) => (
          <div key={r.time} className="flex items-center gap-5">
            <span className={`w-14 shrink-0 text-muted-foreground ${C[14]}`}>{r.time}</span>
            <div className={`flex h-20 min-w-0 flex-1 items-center gap-3.5 border px-4 ${R.lg} ${DS_TONE[r.kind]}`}>
              <span className={`h-10 w-1 shrink-0 rounded-full ${DS_BAR[r.kind]}`} />
              {r.kind === "meeting" && <Video className="size-5 shrink-0 text-sky-500/80 dark:text-sky-300/80" strokeWidth={1.8} />}
              {r.kind === "urgent" && <Flag className="size-5 shrink-0 text-amber-500/90 dark:text-amber-300/90" strokeWidth={2} />}
              <span className={`min-w-0 flex-1 truncate font-semibold ${C[16]}`}>{r.title}</span>
              {r.note && <span className={`shrink-0 text-muted-foreground ${C[14]}`}>{r.note}</span>}
            </div>
          </div>
        ))}
      </div>
    </CardCanvas>
  );
}
