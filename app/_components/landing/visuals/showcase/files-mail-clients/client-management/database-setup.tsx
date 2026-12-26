import React from "react";
import { Building2, CircleDollarSign, Database, FolderKanban, Users } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

export function DatabaseSetup() {
  const presets: { name: string; note: string; icon: React.ReactNode; selected?: boolean }[] = [
    { name: "Custom", note: "Empty, add your own fields", icon: <Database className="size-4" /> },
    { name: "People", note: "Contacts and leads", icon: <Users className="size-4" />, selected: true },
    { name: "Companies", note: "Accounts and clients", icon: <Building2 className="size-4" /> },
    { name: "Deals", note: "Opportunities and pipelines", icon: <CircleDollarSign className="size-4" /> },
  ];
  return (
    <div className={`${SC_CARD} max-w-[480px]`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <span className="grid size-9 place-items-center rounded-md border border-border bg-muted/60">
          <Database className="size-4 text-foreground" />
        </span>
        <div>
          <div className="font-display text-[16px] font-semibold text-foreground">Create database</div>
          <div className="text-[12px] text-muted-foreground">Connect it to a project</div>
        </div>
      </div>

      <div className="space-y-4 px-5 py-4">
        <div>
          <div className="mb-1.5 text-[12px] font-medium text-foreground">Name</div>
          <div className="rounded-md border border-border bg-background/60 px-3 py-2.5 text-[14px] font-medium text-foreground">
            Leads
            <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground/70" />
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-[12px] font-medium text-foreground">Type</div>
          <div className="grid grid-cols-2 gap-2.5">
            {presets.map((p) => (
              <div
                key={p.name}
                className={`flex items-start gap-2.5 rounded-md border px-3 py-2.5 ${
                  p.selected ? "border-foreground/70 bg-muted/60" : "border-border bg-background/40"
                }`}
              >
                <span
                  className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-md ${
                    p.selected ? "bg-foreground text-background" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {p.icon}
                </span>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-foreground">{p.name}</div>
                  <div className="truncate text-[11.5px] text-muted-foreground">{p.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-[12px] font-medium text-foreground">Connect with project</div>
          <div className="flex items-center gap-2.5 rounded-md border border-border bg-background/60 px-3 py-2.5 text-[13.5px] text-foreground">
            <FolderKanban className="size-4 text-muted-foreground" />
            Acme website
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-border px-5 py-3.5">
        <span className="rounded-md bg-primary px-3.5 py-1.5 text-[13px] font-medium text-primary-foreground">
          Create database
        </span>
      </div>
    </div>
  );
}
