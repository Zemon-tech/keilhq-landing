import { Sparkles } from "lucide-react";

export function LeadQuestions() {
  const leads: { name: string; company: string; why: string; tone: string }[] = [
    { name: "Rahul Mehta", company: "Northwind", why: "Asked for a demo", tone: "border-copper/30 bg-copper/10 text-copper" },
    { name: "Ananya Rao", company: "Finlytics", why: "Opened the proposal twice", tone: "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400" },
    { name: "Vikram Shah", company: "Acme Foods", why: "Replied this week", tone: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400" },
  ];
  return (
    <div className="mx-auto w-full max-w-[500px] space-y-4">
      <div className="ml-auto max-w-[78%] rounded-2xl border border-border bg-muted/70 px-4 py-3 text-[13.5px] leading-[1.5] text-foreground">
        Which leads should I call first?
      </div>

      <div className="rounded-lg border border-border bg-card p-4 shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <Sparkles className="size-3.5 text-violet-500" />
          Looked at 128 leads
        </div>
        <p className="mt-2.5 text-[14px] text-foreground">Start with these three:</p>
        <div className="mt-3 overflow-hidden rounded-md border border-border">
          {leads.map((l, i) => (
            <div
              key={l.name}
              className="flex items-center gap-3 border-b border-border px-3.5 py-2.5 last:border-b-0"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-md bg-muted text-[11px] font-semibold text-foreground">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-medium text-foreground">{l.name}</div>
                <div className="text-[11.5px] text-muted-foreground">{l.company}</div>
              </div>
              <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-medium ${l.tone}`}>
                {l.why}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["Prepare me for my call with Rahul", "Fill in missing details"].map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2.5 py-1.5 text-[12px] text-foreground"
          >
            <Sparkles className="size-3 text-violet-500" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
