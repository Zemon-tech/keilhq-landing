import { Sparkles } from "lucide-react";

export function CuPriorityWide() {
  const rows = [
    { from: "Maya Lopez", subject: "Homepage feedback", preview: "The new hero looks great. Can we make the pricing link easier to find?" },
    { from: "Ravi Menon", subject: "Invoice question for November", preview: "Could you resend the November invoice with the PO number?" },
    { from: "Dana Reed", subject: "Kickoff notes from Tuesday", preview: "Sharing the notes and the next three dates." },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <Sparkles className="size-4 text-amber-400" />
        <span className="font-display text-[15px] font-semibold text-foreground">Important</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">3 unread</span>
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        {rows.map((r) => (
          <div key={r.from} className="px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-semibold text-foreground">{r.from}</span>
              <span className="min-w-0 flex-1 truncate text-[12.5px] text-muted-foreground">{r.subject}</span>
            </div>
            <div className="mt-1 truncate text-[12px] text-muted-foreground">{r.preview}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
