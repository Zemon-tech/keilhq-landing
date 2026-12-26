import { Mail, Plus } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { MailAcct, MAIL_ACCT, AcctMark } from "./_parts";

export function MailConnect() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Email accounts</span>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1 text-[11.5px] font-semibold text-background">
          <Plus className="size-3" strokeWidth={2.6} />
          Add account
        </span>
      </div>
      <div className="divide-y divide-border">
        {(["google", "zoho"] as MailAcct[]).map((a) => (
          <div key={a} className="flex items-center gap-3 px-5 py-3">
            <span className="grid size-8 place-items-center rounded-lg border border-border bg-white">
              <AcctMark acct={a} className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-foreground">{a === "google" ? "Gmail" : "Zoho Mail"}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{MAIL_ACCT[a].address}</div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-copper" />
              Connected
            </span>
          </div>
        ))}
        {/* Any other provider */}
        <div className="px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-lg border border-border bg-muted/60">
              <Mail className="size-4 text-muted-foreground" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-foreground">Other email</div>
              <div className="text-[11.5px] text-muted-foreground">Any provider, using IMAP</div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-[1fr_72px] gap-2">
            {[
              ["Email", MAIL_ACCT.imap.address],
              ["Port", "993"],
              ["IMAP server", "imap.acme.studio"],
            ].map(([k, v], i) => (
              <div key={k} className={`rounded-lg border border-border bg-background/60 px-3 py-1.5 ${i === 2 ? "col-span-2" : ""}`}>
                <div className="text-[10px] text-muted-foreground">{k}</div>
                <div className="truncate text-[12.5px] text-foreground">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
