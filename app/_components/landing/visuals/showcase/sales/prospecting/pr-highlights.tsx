import { Check, Mail, Phone } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PR_LEADS } from "./data";
import { PR_WRAP, PrHeader, PrPerson, PrPill, PrTile } from "./_parts";

/* Highlight 1: a list that fits what you described */
export function PrHlList() {
  const chips = ["B2B software", "India", "20 to 100 people"];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <PrHeader title="Companies that fit" meta="6 found" />
      <div className="flex flex-wrap gap-1.5 px-4 pt-3">
        {chips.map((c) => (
          <PrPill key={c}>{c}</PrPill>
        ))}
      </div>
      <div className="divide-y divide-border">
        {PR_LEADS.slice(0, 4).map((l) => (
          <div key={l.name} className="flex items-center gap-3 px-4 py-3">
            <PrTile name={l.name} tone={l.tone} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{l.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{l.city} &middot; {l.size}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Highlight 2: the person to approach at a company */
export function PrHlPeople() {
  const l = PR_LEADS[3];
  const people = [
    { name: "Rohan Mehta", role: "Head of Sales", best: true },
    { name: "Sana Qureshi", role: "Co-founder", best: false },
    { name: "Dev Malhotra", role: "Head of Marketing", best: false },
  ];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <PrTile name={l.name} tone={l.tone} />
        <div className="min-w-0">
          <div className="truncate text-[14px] font-semibold text-foreground">{l.name}</div>
          <div className="text-[11.5px] text-muted-foreground">Who to approach</div>
        </div>
      </div>
      <div className="divide-y divide-border">
        {people.map((p) => (
          <div key={p.name} className={`flex items-center gap-3 px-4 py-3.5 ${p.best ? "bg-sky-400/[0.05]" : ""}`}>
            <PrPerson name={p.name} className="size-9" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{p.name}</div>
              <div className="text-[11.5px] text-muted-foreground">{p.role}</div>
            </div>
            {p.best ? <PrPill tone="sky">Best match</PrPill> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Highlight 3: contact details, found when you ask */
export function PrHlContact() {
  const l = PR_LEADS[3];
  return (
    <div className={`${SC_CARD} ${PR_WRAP}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <PrPerson name={l.person} className="size-10" />
        <div className="min-w-0">
          <div className="truncate text-[14px] font-semibold text-foreground">{l.person}</div>
          <div className="text-[11.5px] text-muted-foreground">{l.role} at {l.name}</div>
        </div>
      </div>
      <div className="space-y-2.5 p-4">
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
          <Mail className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
          <div className="min-w-0 flex-1">
            <div className="text-[10.5px] text-muted-foreground">Work email</div>
            <div className="truncate text-[13px] text-foreground">{l.email}</div>
          </div>
          <Check className="size-4 shrink-0 text-copper" strokeWidth={2.4} />
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
          <Phone className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
          <div className="min-w-0 flex-1">
            <div className="text-[10.5px] text-muted-foreground">Work phone</div>
            <div className="truncate text-[13px] text-foreground">+91 98XXX XX210</div>
          </div>
          <Check className="size-4 shrink-0 text-copper" strokeWidth={2.4} />
        </div>
      </div>
    </div>
  );
}
