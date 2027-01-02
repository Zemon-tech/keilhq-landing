import { ArrowText } from "@/_components/landing/arrow-text";
import { Check, ShieldCheck } from "lucide-react";

export function StayInControlVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-4 sm:p-5 shadow-[0_2px_10px_rgba(23,21,20,0.05)] dark:shadow-none flex flex-col gap-3 text-left">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-copper">
          <ShieldCheck className="size-3.5" /> Confirmation required
        </span>
        <span className="text-[10.5px] text-muted-foreground">3 proposed changes</span>
      </div>

      <div className="rounded-sm border border-border bg-card/50 p-3 flex flex-col gap-2 text-[11.5px]">
        <div className="flex items-center justify-between">
          <span className="text-foreground font-medium"><ArrowText text={"Move Q4 Spec Review → Thu 10:00 AM"} /></span>
          <span className="text-[10.5px] text-muted-foreground">Calendar</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-foreground font-medium">Create 2 tasks from Acme Call</span>
          <span className="text-[10.5px] text-muted-foreground">Tasks</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        <span className="px-3 py-1.5 rounded-md border border-border text-[11px] font-medium text-muted-foreground">
          Edit
        </span>
        <span className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold inline-flex items-center gap-1">
          <Check className="size-3" /> Approve changes
        </span>
      </div>
    </div>
  );
}
