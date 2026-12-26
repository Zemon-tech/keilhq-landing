import { CheckCircle2, Mail, Mic, Phone, Sparkles } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

export function CallPrep() {
  const sources = [
    { icon: <Phone className="size-3.5" />, label: "3 call logs" },
    { icon: <Mail className="size-3.5" />, label: "5 emails" },
    { icon: <Mic className="size-3.5" />, label: "1 transcript" },
  ];
  const points = [
    "Asked for a product demo next week.",
    "Is waiting for the pricing overview.",
    "Prefers short calls in the morning.",
  ];
  return (
    <div className={`${SC_CARD} max-w-[420px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <div>
          <div className="text-[14px] font-semibold text-foreground">Call with Rahul</div>
          <div className="text-[11.5px] text-muted-foreground">Today, 4:00 pm</div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10.5px] font-medium text-violet-600 dark:text-violet-400">
          <Sparkles className="size-3" />
          AI prep
        </span>
      </div>
      <div className="px-5 py-4">
        <div className="mb-2 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Read from the record
        </div>
        <div className="flex flex-wrap gap-2">
          {sources.map((s) => (
            <span
              key={s.label}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 text-[12px] text-foreground"
            >
              {s.icon}
              {s.label}
            </span>
          ))}
        </div>
        <div className="mb-2 mt-4 text-[10.5px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
          Before you call
        </div>
        <ul className="space-y-2">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-[13.5px] leading-[1.45] text-foreground">
              <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-copper" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
