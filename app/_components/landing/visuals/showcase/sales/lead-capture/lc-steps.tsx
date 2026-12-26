import { CalendarDays, Hash, Phone, Plus, Tag, Type, UserRound } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { PrHeader, PrPerson, PrPill } from "@/_components/landing/visuals/showcase/sales/prospecting/_parts";
import { LG_SOURCES, type LgSource } from "./data";
import { LgPill, LgTile } from "./_parts";

const WIDE = "mx-auto max-w-[460px]";

/* How it works 1: set up the fields of the lead list */
export function LgStepFields() {
  const fields = [
    { name: "Name", type: "Text", icon: Type },
    { name: "Phone", type: "Phone", icon: Phone },
    { name: "Source", type: "Select", icon: Tag },
    { name: "Owner", type: "Person", icon: UserRound },
    { name: "Status", type: "Select", icon: Hash },
  ];
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <PrHeader title="Leads" meta="5 fields" />
      <div className="divide-y divide-border">
        {fields.map((f) => (
          <div key={f.name} className="flex items-center gap-3 px-4 py-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
              <f.icon className="size-3.5" strokeWidth={1.8} />
            </span>
            <span className="flex-1 text-[13.5px] font-medium text-foreground">{f.name}</span>
            <span className="text-[11.5px] text-muted-foreground">{f.type}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-border px-4 py-3 text-[12.5px] text-muted-foreground">
        <Plus className="size-3.5" />
        Add a field
      </div>
    </div>
  );
}

/* How it works 2: connect each source */
export function LgStepConnect() {
  const rows: [LgSource, boolean][] = [
    ["website", true],
    ["meta", true],
    ["whatsapp", false],
  ];
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <PrHeader title="Lead sources" meta="Send details to Leads" />
      <div className="divide-y divide-border">
        {rows.map(([k, on]) => (
          <div key={k} className="flex items-center gap-3 px-4 py-3.5">
            <LgTile source={k} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">{LG_SOURCES[k].label}</div>
              <div className="text-[11.5px] text-muted-foreground">{LG_SOURCES[k].sub}</div>
            </div>
            {on ? (
              <PrPill tone="emerald">Connected</PrPill>
            ) : (
              <span className="rounded-md bg-foreground px-3 py-1.5 text-[11.5px] font-semibold text-background">Connect</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* How it works 3: review new enquiries and a possible duplicate */
export function LgStepReview() {
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <PrHeader title="Review new leads" meta="3 new" />
      <div className="divide-y divide-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <PrPerson name="Priya Nair" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-semibold text-foreground">Priya Nair</div>
            <div className="truncate text-[11.5px] text-muted-foreground">Wants a demo for a 12-person team</div>
          </div>
          <LgPill source="website" />
        </div>
        <div className="bg-amber-400/[0.06] px-4 py-3">
          <div className="flex items-center gap-3">
            <PrPerson name="Priya N" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-semibold text-foreground">Priya N</div>
              <div className="truncate text-[11.5px] text-muted-foreground">Same phone number as Priya Nair</div>
            </div>
            <LgPill source="whatsapp" />
          </div>
          <div className="mt-2.5 pl-11">
            <PrPill tone="amber">Possible duplicate</PrPill>
          </div>
        </div>
        <div className="flex items-center gap-3 px-4 py-3">
          <PrPerson name="Karan Patel" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-semibold text-foreground">Karan Patel</div>
            <div className="truncate text-[11.5px] text-muted-foreground">Asked about pricing for agencies</div>
          </div>
          <LgPill source="website" />
        </div>
      </div>
    </div>
  );
}

/* How it works 4: give the lead an owner and a next step */
export function LgStepAssign() {
  return (
    <div className={`${SC_CARD} ${WIDE}`}>
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <PrPerson name="Priya Nair" className="size-9" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-foreground">Priya Nair</div>
          <div className="text-[11.5px] text-muted-foreground">Wants a demo for a 12-person team</div>
        </div>
        <LgPill source="website" />
      </div>
      <div className="space-y-2.5 p-4">
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
          <div className="min-w-0 flex-1">
            <div className="text-[10.5px] text-muted-foreground">Owner</div>
            <div className="mt-1 flex items-center gap-2 text-[13px] text-foreground">
              <Face name="Saanvi" className="size-5" />
              Saanvi
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2.5">
          <CalendarDays className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.8} />
          <div className="min-w-0 flex-1">
            <div className="text-[10.5px] text-muted-foreground">Next step</div>
            <div className="text-[13px] text-foreground">Call to book a demo, Fri 16 May</div>
          </div>
        </div>
      </div>
    </div>
  );
}
