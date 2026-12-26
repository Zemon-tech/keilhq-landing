import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { MailAcct, MAIL_ACCT, AcctMark, MailRow } from "./_parts";

export function MailSwitch() {
  const accts: MailAcct[] = ["google", "zoho", "imap"];
  return (
    <div className={`${SC_CARD} mx-auto flex max-w-[500px]`}>
      <div className="w-[150px] shrink-0 border-r border-border p-2.5">
        <div className="px-2 pb-1.5 text-[10.5px] font-medium text-muted-foreground">Accounts</div>
        {accts.map((a) => (
          <div
            key={a}
            className={`flex items-center gap-2 rounded-md px-2 py-2 text-[12px] ${a === "imap" ? "bg-muted font-medium text-foreground" : "text-muted-foreground"}`}
          >
            <AcctMark acct={a} className="size-3.5" />
            <span className="truncate">{MAIL_ACCT[a].address}</span>
          </div>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <AcctMark acct="imap" />
          <span className="truncate text-[13px] font-semibold text-foreground">{MAIL_ACCT.imap.address}</span>
        </div>
        <div className="divide-y divide-border">
          <MailRow from="maya" subject="Homepage feedback" date="Dec 4" />
          <MailRow from="ravi" subject="Invoice for November" date="Dec 1" />
          <MailRow from="maya" subject="Kickoff notes" date="Nov 28" />
        </div>
      </div>
    </div>
  );
}
