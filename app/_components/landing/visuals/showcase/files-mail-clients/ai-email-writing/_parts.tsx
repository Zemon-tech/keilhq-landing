import React from "react";
import { Check, FileText, FolderKanban, Mail } from "lucide-react";

/** The three places the draft pulled its facts from. Numbers match the superscripts in the draft. */
export const EW_SOURCES = [
  { n: 1, name: "Acme website", kind: "Project", Icon: FolderKanban },
  { n: 2, name: "Homepage feedback", kind: "Email thread", Icon: Mail },
  { n: 3, name: "Kickoff notes", kind: "Doc", Icon: FileText },
] as const;

/** A fact in the draft that came from a workspace source. */
export function EwFact({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <span className="rounded-[4px] bg-sky-400/15 px-0.5">
      {children}
      <sup className="ml-0.5 text-[9px] font-semibold text-sky-600 dark:text-sky-300">{n}</sup>
    </span>
  );
}

/** The sample reply used across the email-writing visuals. */
export function EwDraft({ facts = true, className = "" }: { facts?: boolean; className?: string }) {
  const F = ({ n, children }: { n: number; children: React.ReactNode }) =>
    facts ? <EwFact n={n}>{children}</EwFact> : <>{children}</>;
  return (
    <div className={`space-y-3 text-[13.5px] leading-[1.6] text-foreground ${className}`}>
      <p>Hi Maya,</p>
      <p>
        Quick update on the Acme website. The <F n={1}>home and about pages shipped on Tuesday</F>, and the chatbot is in
        testing. I also <F n={2}>moved the pricing link into the header</F>, as you asked.
      </p>
      <p>
        The first draft <F n={3}>goes live on Friday</F>. I&rsquo;ll send you the link then.
      </p>
      <p>
        Thanks,
        <br />
        Satyajit
      </p>
    </div>
  );
}

export function EwToneTag() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-copper/30 bg-copper/10 px-1.5 py-0.5 text-[10.5px] font-medium text-copper">
      <Check className="size-3" strokeWidth={2.6} />
      Matches your tone
    </span>
  );
}
