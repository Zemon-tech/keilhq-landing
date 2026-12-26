import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { AcctSwitch, MailRow, InboxHeader } from "./_parts";

export function MailCombined() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <InboxHeader right={<AcctSwitch active="all" />} />
      <div className="divide-y divide-border">
        <MailRow acct="zoho" from="john.martin" subject="Saw you on our pricing page" date="Dec 8" />
        <MailRow acct="google" from="satyajit" subject="Fwd: Startups grant programme" date="Dec 5" />
        <MailRow acct="imap" from="maya@acme.studio" subject="Homepage feedback" date="Dec 4" />
      </div>
    </div>
  );
}
