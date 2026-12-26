import React from "react";
import { Mail } from "lucide-react";

export type MailAcct = "google" | "zoho" | "imap";

export const MAIL_ACCT: Record<MailAcct, { label: string; address: string }> = {
  google: { label: "Google", address: "satyajit@gmail.com" },
  zoho: { label: "Zoho", address: "satyajit@keilhq.in" },
  imap: { label: "Other", address: "hello@acme.studio" },
};

export function AcctMark({ acct, className = "size-3.5" }: { acct: MailAcct; className?: string }) {
  if (acct === "imap") return <Mail className={`${className} shrink-0 text-muted-foreground`} />;
  const src = acct === "google" ? "/integrations/gmail.png" : "/integrations/zoho-mail.png";
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className={`${className} shrink-0 object-contain`} />;
}

export function AcctSwitch({ active, accts = ["google", "zoho"] }: { active: "all" | MailAcct; accts?: MailAcct[] }) {
  const items: ("all" | MailAcct)[] = ["all", ...accts];
  return (
    <span className="flex items-center gap-0.5 rounded-lg border border-border bg-background/60 p-0.5">
      {items.map((a) => (
        <span
          key={a}
          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] ${a === active ? "border border-border bg-muted font-medium text-foreground" : "border border-transparent text-muted-foreground"}`}
        >
          {a === "all" ? <Mail className="size-3" /> : <AcctMark acct={a} className="size-3" />}
          {a === "all" ? "All" : MAIL_ACCT[a].label}
        </span>
      ))}
    </span>
  );
}

export function MailRow({ from, subject, date, acct }: { from: string; subject: string; date: string; acct?: MailAcct }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      {acct && <AcctMark acct={acct} />}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[12.5px] text-muted-foreground">{from}</span>
          <span className="shrink-0 text-[11px] text-muted-foreground">{date}</span>
        </div>
        <div className="truncate text-[13px] text-foreground">{subject}</div>
      </div>
    </div>
  );
}

export function InboxHeader({ right }: { right?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
      <Mail className="size-3.5 text-rose-500" />
      <span className="text-[13.5px] font-semibold text-foreground">Inbox</span>
      <span className="ml-auto">{right}</span>
    </div>
  );
}
