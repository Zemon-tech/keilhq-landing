import { Check, Mail, MessageSquare } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";

/* Highlight 1: Keil AI picks up your tone from what you already write */
export function EwVoice() {
  const sources = [
    { Icon: Mail, label: "Your sent emails" },
    { Icon: MessageSquare, label: "Your chat messages" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Your tone</span>
        <KeilAiTag label="Learned automatically" />
      </div>
      <div className="divide-y divide-border">
        {sources.map((s) => (
          <div key={s.label} className="flex items-center gap-3 px-4 py-3">
            <s.Icon className="size-4 shrink-0 text-muted-foreground" />
            <span className="flex-1 text-[13.5px] text-foreground">{s.label}</span>
            <Check className="size-4 text-copper" strokeWidth={2.4} />
          </div>
        ))}
      </div>
      <div className="px-4 py-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">How you write</div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {["Short", "Friendly", "Direct", "Signs off with Thanks"].map((t) => (
            <span key={t} className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[12px] text-foreground">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
