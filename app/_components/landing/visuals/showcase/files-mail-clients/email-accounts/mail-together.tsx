import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { AcctSwitch, MailRow, InboxHeader } from "./_parts";

export function MailTogether() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[500px]`}>
      <InboxHeader right={<AcctSwitch active="all" accts={["google", "zoho", "imap"]} />} />
      <div className="px-4 pt-2.5 text-[11px] font-medium text-muted-foreground">Last 7 days</div>
      <div className="divide-y divide-border">
        <MailRow acct="zoho" from="john.martin" subject="Saw you on our pricing page" date="Dec 8" />
        <MailRow acct="google" from="no-reply" subject="Adhyyan shared a document with you" date="Dec 7" />
        <MailRow acct="imap" from="maya@acme.studio" subject="Homepage feedback" date="Dec 4" />
        <MailRow acct="google" from="aman" subject="Fundraising readiness support" date="Dec 3" />
      </div>
    </div>
  );
}
