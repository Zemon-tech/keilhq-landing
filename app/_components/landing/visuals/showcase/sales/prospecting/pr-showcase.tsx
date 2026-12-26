import { Briefcase, Check, Newspaper, Rocket, TrendingUp } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PR_LEADS } from "./data";
import { PR_WRAP, PrAsk, PrHeader, PrPerson, PrPill, PrReplyTag, PrSource, PrTile } from "./_parts";

/* Showcase 1: ask in plain words, get companies back */
export function PrScWeb() {
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="space-y-3 p-4">
        <PrAsk>Find fintech startups in Mumbai with under 100 people</PrAsk>
        <PrReplyTag />
        <div className="text-[12.5px] text-foreground">I found 18 companies. Here are the first three.</div>
        <div className="divide-y divide-border rounded-xl border border-border bg-background/60">
          {PR_LEADS.slice(3, 6).map((l) => (
            <div key={l.name} className="flex items-center gap-2.5 px-3 py-2.5">
              <PrTile name={l.name} tone={l.tone} className="size-7" />
              <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-foreground">{l.name}</span>
              <span className="text-[11px] text-muted-foreground">{l.size}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Showcase 2: the right people at one company */
export function PrScRoles() {
  const people = [
    { name: "Rohan Mehta", role: "Head of Sales", src: "orbitbilling.com/team" },
    { name: "Sana Qureshi", role: "Co-founder", src: "orbitbilling.com/about" },
    { name: "Imran Khan", role: "Sales manager", src: "orbitbilling.com/careers" },
  ];
  const l = PR_LEADS[3];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <PrTile name={l.name} tone={l.tone} className="size-8" />
        <span className="text-[13.5px] font-semibold text-foreground">{l.name}</span>
        <PrPill>Head of sales</PrPill>
      </div>
      <div className="divide-y divide-border">
        {people.map((p) => (
          <div key={p.name} className="flex items-center gap-3 px-4 py-3">
            <PrPerson name={p.name} className="size-9" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{p.name}</div>
              <div className="text-[11.5px] text-muted-foreground">{p.role}</div>
            </div>
            <PrSource>{p.src}</PrSource>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Showcase 3: ask for a contact detail only when you need it */
export function PrScLookup() {
  const l = PR_LEADS[1];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="space-y-3 p-4">
        <PrAsk>Find Vikram&apos;s work email</PrAsk>
        <PrReplyTag />
        <div className="rounded-xl border border-border bg-background/60 p-3.5">
          <div className="flex items-center gap-2.5">
            <PrPerson name={l.person} className="size-8" />
            <div>
              <div className="text-[13px] font-semibold text-foreground">{l.person}</div>
              <div className="text-[11px] text-muted-foreground">{l.role}, {l.name}</div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2">
            <span className="truncate text-[13px] text-foreground">{l.email}</span>
            <Check className="size-4 shrink-0 text-copper" strokeWidth={2.4} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Showcase 4: leads picked by what just changed at the company */
export function PrScSignals() {
  const rows = [
    { lead: PR_LEADS[1], icon: TrendingUp, signal: "Raised a seed round", when: "2 days ago", tone: "emerald" as const },
    { lead: PR_LEADS[0], icon: Briefcase, signal: "Hiring 3 sales roles", when: "This week", tone: "sky" as const },
    { lead: PR_LEADS[2], icon: Rocket, signal: "Launched a new product", when: "5 days ago", tone: "violet" as const },
    { lead: PR_LEADS[3], icon: Newspaper, signal: "Expanding to the UAE", when: "Last week", tone: "amber" as const },
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="Companies with a reason to talk" meta="This week" />
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.lead.name} className="flex items-center gap-3 px-4 py-3">
            <PrTile name={r.lead.name} tone={r.lead.tone} className="size-8" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{r.lead.name}</div>
              <div className="text-[11px] text-muted-foreground">{r.when}</div>
            </div>
            <PrPill tone={r.tone}>
              <r.icon className="size-3" strokeWidth={2} />
              {r.signal}
            </PrPill>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Showcase 5: a short brief on each lead */
export function PrScBrief() {
  const l = PR_LEADS[0];
  const points = ["Hiring 3 sales roles, so they are growing the team", "Sells accounting software to small shops", "Ananya spoke at a founder meetup last month"];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <PrTile name={l.name} tone={l.tone} className="size-8" />
        <div className="min-w-0">
          <div className="truncate text-[13.5px] font-semibold text-foreground">{l.name}</div>
          <div className="text-[11px] text-muted-foreground">Research brief</div>
        </div>
      </div>
      <div className="space-y-3 p-4">
        <p className="text-[12.5px] leading-relaxed text-foreground/80">
          A 45-person team in Pune that makes billing software for small retailers. They are adding sales roles after a first round of funding.
        </p>
        <div>
          <div className="text-[11px] font-medium text-muted-foreground">Worth mentioning</div>
          <ul className="mt-1.5 space-y-1.5">
            {points.map((p) => (
              <li key={p} className="flex gap-2 text-[12.5px] text-foreground">
                <span className="mt-[7px] size-1 shrink-0 rounded-full bg-muted-foreground" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* Showcase 6: every reason links back to where it was found */
export function PrScSources() {
  const l = PR_LEADS[1];
  const rows = [
    { claim: "Raised a seed round in March", src: "northbeam.io/blog" },
    { claim: "62 people on the team page", src: "northbeam.io/team" },
    { claim: "Hiring 2 account executives", src: "northbeam.io/careers" },
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <PrTile name={l.name} tone={l.tone} className="size-8" />
        <span className="text-[13.5px] font-semibold text-foreground">{l.name}</span>
        <PrPill tone="sky">Why it matches</PrPill>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.claim} className="px-4 py-3">
            <div className="text-[13px] text-foreground">{r.claim}</div>
            <div className="mt-1">
              <PrSource>{r.src}</PrSource>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
