import { Check } from "lucide-react";

export type StageApprovalCardProps = {
  heading: string;
  meta: string;
  items: { title: string; detail: string; status: string }[];
  actionLabel: string;
};

export function StageApprovalCard({
  heading,
  meta,
  items,
  actionLabel,
}: StageApprovalCardProps) {
  return (
    <div className="w-full max-w-[680px] mx-auto rounded-sm border border-border bg-background p-5 sm:p-6 shadow-[0_8px_24px_rgba(23,21,20,0.12)] text-left flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3.5">
        <div>
          <h4 className="font-display text-[15px] sm:text-[16px] font-semibold text-foreground tracking-tight">
            {heading}
          </h4>
          <p className="text-[11.5px] text-muted-foreground mt-0.5">{meta}</p>
        </div>
        <span className="px-3.5 py-1.5 rounded-md bg-primary text-primary-foreground text-[12px] font-medium inline-flex items-center gap-1.5">
          <Check className="size-3.5" /> {actionLabel}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-3 rounded-sm border border-border/80 bg-card/60 px-3.5 py-2.5"
          >
            <div className="flex flex-col min-w-0">
              <span className="text-[12.5px] font-medium text-foreground truncate">
                {item.title}
              </span>
              <span className="text-[11px] text-muted-foreground truncate">{item.detail}</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-copper/12 text-copper text-[10.5px] font-medium shrink-0">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
