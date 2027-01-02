import { ArrowText } from "@/_components/landing/arrow-text";
export function ChatTrustTiedVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground">Unified delivery</div>
      <div className="rounded-md bg-card/70 px-2.5 py-2 text-[11px] text-foreground/90"><ArrowText text={"\n        Chat → Task #148 → Notification\n      "} /></div>
      <div className="text-[10.5px] text-copper font-medium">Tied to Acme Portal Sprint</div>
    </div>
  );
}
