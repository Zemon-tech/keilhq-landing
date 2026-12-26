import { ArrowUp, Check, Sparkles } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { PR_LEADS, PR_PROMPT } from "./data";
import { PR_WRAP, PrAsk, PrHeader, PrPill, PrReplyTag, PrSource, PrTile } from "./_parts";

/* How it works 1: describe who you want to reach */
export function PrStepDescribe() {
  const chips = ["Industry", "Location", "Company size", "Role"];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <PrHeader title="Find prospects" />
      <div className="p-4">
        <div className="rounded-xl border border-foreground/30 bg-background/60 p-4">
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
            <p className="text-[13.5px] leading-snug text-foreground">
              {PR_PROMPT}
              <span className="ml-px inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-foreground" />
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {chips.map((c) => (
                <PrPill key={c}>{c}</PrPill>
              ))}
            </div>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-background">
              <ArrowUp className="size-4" strokeWidth={2.4} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* How it works 2: review why each company matches */
export function PrStepReview() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <PrHeader title="Review the matches" meta="6 companies" />
      <div className="divide-y divide-border">
        {PR_LEADS.slice(0, 3).map((l) => (
          <div key={l.name} className="flex items-start gap-3 px-4 py-3.5">
            <PrTile name={l.name} tone={l.tone} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{l.name}</div>
              <div className="mt-0.5 text-[12.5px] text-foreground/80">{l.why}</div>
              <div className="mt-1">
                <PrSource>{l.domain}</PrSource>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* How it works 3: ask for the role you need, then for contact details */
export function PrStepContacts() {
  const l = PR_LEADS[3];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <PrHeader title="Orbit Billing" />
      <div className="space-y-3 p-4">
        <PrAsk>Who is the head of sales here?</PrAsk>
        <PrReplyTag />
        <div className="rounded-xl border border-border bg-background/60 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[13.5px] font-semibold text-foreground">{l.person}</div>
              <div className="text-[11.5px] text-muted-foreground">{l.role}</div>
            </div>
            <span className="rounded-md bg-foreground px-3 py-1.5 text-[11.5px] font-semibold text-background">Get work email</span>
          </div>
          <div className="mt-2">
            <PrSource>{l.domain}/team</PrSource>
          </div>
        </div>
      </div>
    </div>
  );
}

/* How it works 4: approve the ones to save */
export function PrStepSave() {
  const picked = [true, true, false, true];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px]`}>
      <PrHeader title="Save to CRM" meta="3 selected" />
      <div className="divide-y divide-border">
        {PR_LEADS.slice(0, 4).map((l, i) => (
          <div key={l.name} className="flex items-center gap-3 px-4 py-3">
            <span className={`grid size-5 shrink-0 place-items-center rounded-md border ${picked[i] ? "border-foreground bg-foreground text-background" : "border-border"}`}>
              {picked[i] ? <Check className="size-3.5" strokeWidth={3} /> : null}
            </span>
            <PrTile name={l.name} tone={l.tone} className="size-8" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{l.name}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{l.person}, {l.role}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-border px-4 py-3">
        <span className="inline-block rounded-md bg-foreground px-3.5 py-1.5 text-[12px] font-semibold text-background">Add 3 to CRM</span>
      </div>
    </div>
  );
}
