import { ArrowText } from "@/_components/landing/arrow-text";
export function MotionFormsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between border-b border-border/60 pb-1.5">
        <span className="text-[11px] font-semibold text-foreground">Client Intake Form</span>
        <span className="text-[10px] text-copper font-medium">Live in Motion</span>
      </div>
      <div className="flex flex-col gap-1.5 text-[10.5px]">
        <div className="rounded bg-card/70 px-2.5 py-1.5 text-foreground/85">
          Project scope &amp; target launch date
        </div>
        <div className="rounded bg-card/70 px-2.5 py-1.5 text-foreground/85">
          Upload brand guidelines (PDF)
        </div>
      </div>
      <div className="text-[10px] text-muted-foreground"><ArrowText text={"\n        Submissions route straight to project folder →\n      "} /></div>
    </div>
  );
}
