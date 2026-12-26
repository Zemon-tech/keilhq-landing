import { CheckCircle2, Eye, Sparkles } from "lucide-react";

export function ClientUpdatePage() {
  const done = [
    "Launched the new home page",
    "Fixed the contact form emails",
    "Started testing the support chatbot",
  ];
  const opens = [30, 55, 20, 80, 45, 95, 60];
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-display text-[17px] font-semibold text-foreground">
            Weekly update &middot; Northwind
          </div>
          <div className="text-[12px] text-muted-foreground">Week of 12 May</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] text-foreground">
          <Eye className="size-3" />
          View only
        </span>
      </div>

      <div className="rounded-md border border-border bg-background/60 p-4">
        <div className="mb-2 flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          <Sparkles className="size-3 text-violet-500" />
          Drafted from finished tasks
        </div>
        <ul className="space-y-2">
          {done.map((d) => (
            <li key={d} className="flex items-center gap-2.5 text-[13.5px] text-foreground">
              <CheckCircle2 className="size-3.5 shrink-0 text-copper" />
              {d}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-end justify-between rounded-md border border-border bg-background/60 px-4 py-3">
        <div>
          <div className="font-display text-[26px] font-semibold leading-none tracking-[-0.02em] text-foreground">
            2 opened
          </div>
          <div className="mt-1.5 text-[12px] text-muted-foreground">5 views &middot; last seen today</div>
        </div>
        <div className="flex h-10 items-end gap-1.5">
          {opens.map((h, i) => (
            <span key={i} className="w-2.5 rounded-sm bg-copper/70" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
