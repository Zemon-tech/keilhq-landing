import { Check, Mail, MessageSquare } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { KeilAiTag } from "@/_components/landing/visuals/showcase/_shared/keil-ai-tag";

/* How it works 2: Keil AI reads how you write, with nothing for you to set */
export function EwLearnTone() {
  const reads = [
    { Icon: Mail, text: "Your emails to Maya" },
    { Icon: Mail, text: "Your past client updates" },
    { Icon: MessageSquare, text: "Your chats with the team" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Matching your tone</span>
        <KeilAiTag />
      </div>
      <div className="divide-y divide-border">
        {reads.map((r) => (
          <div key={r.text} className="flex items-center gap-3 px-5 py-3">
            <r.Icon className="size-4 shrink-0 text-muted-foreground" />
            <span className="flex-1 text-[13.5px] text-foreground">Read {r.text.charAt(0).toLowerCase() + r.text.slice(1)}</span>
            <Check className="size-4 text-copper" strokeWidth={2.4} />
          </div>
        ))}
      </div>
      <div className="border-t border-border bg-background/60 px-5 py-4">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Your tone</div>
        <p className="mt-1.5 text-[13.5px] leading-[1.5] text-foreground">Short and friendly. Gets to the point. Signs off with &ldquo;Thanks&rdquo;.</p>
      </div>
    </div>
  );
}
