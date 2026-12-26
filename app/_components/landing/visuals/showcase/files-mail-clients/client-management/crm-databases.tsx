import React from "react";
import { Briefcase, Database, Handshake, LifeBuoy, Users } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

export function CrmDatabases() {
  const dbs: {
    name: string;
    meta: string;
    icon: React.ReactNode;
    band: string;
    iconTone: string;
  }[] = [
    { name: "Leads", meta: "128 records", icon: <Users className="size-4" />, band: "bg-emerald-500/10", iconTone: "text-emerald-500" },
    { name: "Support tickets", meta: "46 records", icon: <LifeBuoy className="size-4" />, band: "bg-indigo/15 dark:bg-indigo/30", iconTone: "text-indigo-400" },
    { name: "Clients", meta: "24 records", icon: <Briefcase className="size-4" />, band: "bg-indigo/15 dark:bg-indigo/30", iconTone: "text-indigo-400" },
    { name: "Partners", meta: "12 records", icon: <Handshake className="size-4" />, band: "bg-emerald-500/10", iconTone: "text-emerald-500" },
  ];
  return (
    <div className={`${SC_CARD} max-w-[400px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="inline-flex items-center gap-2 font-display text-[14px] font-semibold text-foreground">
          <Database className="size-4 text-muted-foreground" />
          Databases
        </span>
        <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] text-muted-foreground">
          Acme website
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 p-4">
        {dbs.map((d) => (
          <div key={d.name} className="overflow-hidden rounded-md border border-border bg-background/60">
            <div className={`h-9 ${d.band}`} />
            <div className="-mt-4 px-3 pb-3">
              <span className={`grid size-8 place-items-center rounded-md border border-border bg-card ${d.iconTone}`}>
                {d.icon}
              </span>
              <div className="mt-2 truncate text-[13.5px] font-semibold text-foreground">{d.name}</div>
              <div className="text-[11.5px] text-muted-foreground">{d.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
