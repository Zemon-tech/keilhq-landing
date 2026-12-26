import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { ReplyFlag } from "./_parts";

export function CuReplies() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">To review</span>
        <span className="text-[11.5px] text-muted-foreground">2 messages</span>
      </div>
      <div className="space-y-2.5 p-4">
        {[
          { from: "Maya Lopez", subject: "Homepage feedback", date: "Dec 8" },
          { from: "Ravi Menon", subject: "Invoice question", date: "Dec 7" },
        ].map((r) => (
          <div key={r.from} className="rounded-xl border border-amber-400/30 bg-amber-400/[0.06] px-3.5 py-3">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold text-foreground">{r.from}</span>
              <span className="ml-auto text-[11px] text-muted-foreground">{r.date}</span>
            </div>
            <div className="mt-0.5 truncate text-[12px] text-muted-foreground">{r.subject}</div>
            <ReplyFlag className="mt-2" />
          </div>
        ))}
      </div>
    </div>
  );
}
