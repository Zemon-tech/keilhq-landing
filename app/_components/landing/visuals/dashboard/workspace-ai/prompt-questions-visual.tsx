import { Sparkles } from "lucide-react";

export function PromptQuestionsVisual() {
  return (
    <div className="w-full flex flex-col gap-2 text-left">
      {[
        "What's blocking this week's release?",
        "Catch me up on yesterday's client call",
        "Which retainers have an overdue invoice?",
      ].map((q, idx) => (
        <div
          key={q}
          className={`rounded-sm border px-3 py-2 text-[11px] flex items-center justify-between gap-2 ${
            idx === 0
              ? "border-copper/40 bg-background text-foreground font-medium shadow-xs"
              : "border-border/80 bg-background/80 text-muted-foreground"
          }`}
        >
          <span className="truncate">{q}</span>
          <Sparkles className="size-3 text-copper shrink-0" />
        </div>
      ))}
    </div>
  );
}
