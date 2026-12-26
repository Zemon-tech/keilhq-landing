import { Calendar, Copy, Eye, Link2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

export function ShareLink() {
  return (
    <div className={`${SC_CARD} max-w-[400px]`}>
      <div className="border-b border-border px-4 py-3">
        <span className="font-display text-[14px] font-semibold text-foreground">Share update</span>
      </div>
      <div className="space-y-3 px-4 py-4">
        <div className="flex items-center gap-2.5 rounded-md border border-border bg-background/60 px-3 py-2.5">
          <Link2 className="size-4 shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">keilhq.in/share/northwind-update</span>
          <Copy className="size-4 shrink-0 text-muted-foreground" />
        </div>
        <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5 text-[13px]">
          <span className="inline-flex items-center gap-2 text-foreground">
            <Eye className="size-4 text-muted-foreground" />
            Access
          </span>
          <span className="font-medium text-foreground">View only</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5 text-[13px]">
          <span className="inline-flex items-center gap-2 text-foreground">
            <Calendar className="size-4 text-muted-foreground" />
            Link expires
          </span>
          <span className="font-medium text-foreground">30 Jun 2026</span>
        </div>
      </div>
      <div className="border-t border-border px-4 py-3 text-[12.5px] font-medium text-red-500">
        Revoke link
      </div>
    </div>
  );
}
