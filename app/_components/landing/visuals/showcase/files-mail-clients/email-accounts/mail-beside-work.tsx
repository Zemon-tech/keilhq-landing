import { FolderKanban } from "lucide-react";
import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { AcctMark } from "./_parts";

export function MailBesideWork() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
          <AcctMark acct="imap" className="size-3" />
          maya@acme.studio &middot; Dec 4
        </div>
        <div className="mt-1 text-[13.5px] font-semibold text-foreground">Homepage feedback</div>
        <p className="mt-1.5 text-[12.5px] leading-[1.5] text-muted-foreground">
          The new hero looks great. Can we make the pricing link easier to find?
        </p>
      </div>
      <div className="px-4 py-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Same workspace</div>
        <div className="mt-2.5 space-y-2">
          <div className="flex items-center gap-2.5 text-[13px] text-foreground">
            <FolderKanban className="size-3.5 shrink-0 text-muted-foreground" />
            <span className="truncate">Acme website</span>
            <span className="ml-auto text-[11px] text-muted-foreground">Project</span>
          </div>
          <div className="flex items-center gap-2.5 text-[13px] text-foreground">
            <StatusIcon state="doing" />
            <span className="truncate">Fix the mobile header</span>
            <span className="ml-auto text-[11px] text-muted-foreground">Task</span>
          </div>
        </div>
      </div>
    </div>
  );
}
