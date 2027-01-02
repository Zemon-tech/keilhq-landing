import { ArrowText } from "@/_components/landing/arrow-text";
export function IntLeadsCallsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5 text-left">
      {["Web Forms & Tally", "Meta Lead Ads & WhatsApp", "Meeting Bots"].map((src) => (
        <div
          key={src}
          className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <span className="font-medium text-foreground">{src}</span>
          <span className="text-[10px] text-copper font-medium"><ArrowText text={"→ CRM"} /></span>
        </div>
      ))}
    </div>
  );
}
