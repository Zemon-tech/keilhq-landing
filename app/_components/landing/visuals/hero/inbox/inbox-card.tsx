import {
  Flag,
  Sparkles,
} from "lucide-react";
import { R, C } from "@/_components/landing/visuals/hero/_shared/tokens";
import { CardCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";

/* Listing card version: static and sparse. The Important view with two flags. */
export function InboxCard() {
  const rows = [
    { from: "Maya Lopez", subject: "Homepage feedback", flag: true },
    { from: "Ravi Menon", subject: "Invoice question", flag: true },
    { from: "Dana Reed", subject: "Kickoff notes", flag: false },
  ];
  return (
    <CardCanvas>
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-7">
        <Sparkles className="size-5 text-amber-400" strokeWidth={1.8} />
        <span className={`min-w-0 flex-1 truncate font-semibold ${C[18]}`}>Important</span>
        <span className={`text-muted-foreground ${C[14]}`}>3 unread</span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-5 px-7">
        {rows.map((r) => (
          <div key={r.from} className={`flex h-20 items-center gap-4 border px-5 ${R.lg} ${r.flag ? "border-amber-400/30 bg-amber-400/[0.06]" : "border-border bg-card"}`}>
            <div className="min-w-0 flex-1">
              <div className={`truncate font-semibold ${C[16]}`}>{r.from}</div>
              <div className={`truncate text-muted-foreground ${C[14]}`}>{r.subject}</div>
            </div>
            {r.flag && (
              <span className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 font-medium text-amber-600 dark:text-amber-300 ${R.md} ${C[12]}`}>
                <Flag className="size-3.5" strokeWidth={2} />
                May need a reply
              </span>
            )}
          </div>
        ))}
      </div>
    </CardCanvas>
  );
}
