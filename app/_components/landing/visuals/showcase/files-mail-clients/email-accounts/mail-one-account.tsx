import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { MAIL_ACCT, AcctMark, AcctSwitch, MailRow, InboxHeader } from "./_parts";

export function MailOneAccount() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <InboxHeader right={<AcctSwitch active="zoho" />} />
      <div className="flex items-center gap-2 border-b border-border bg-background/60 px-4 py-2 text-[11.5px] text-muted-foreground">
        <AcctMark acct="zoho" className="size-3" />
        Only {MAIL_ACCT.zoho.address}
      </div>
      <div className="divide-y divide-border">
        <MailRow from="john.martin" subject="Saw you on our pricing page" date="Dec 8" />
        <MailRow from="aman" subject="Next growth milestones" date="Dec 3" />
        <MailRow from="presales" subject="Your trial is ending" date="Nov 25" />
      </div>
    </div>
  );
}
