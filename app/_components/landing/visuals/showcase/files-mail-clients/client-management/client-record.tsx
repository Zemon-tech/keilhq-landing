import React from "react";
import { FileText, Mail, Phone } from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

export function ClientRecord() {
  const items: { icon: React.ReactNode; title: string; who: Member; time: string }[] = [
    { icon: <Phone className="size-3.5" />, title: "Call logged: pricing questions", who: "Shashi", time: "2d" },
    { icon: <Mail className="size-3.5" />, title: "Email logged: sent the overview", who: "Shivang", time: "4d" },
    { icon: <FileText className="size-3.5" />, title: "Proposal.pdf added", who: "Satyajit", time: "1w" },
  ];
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-3 font-display text-[18px] font-semibold text-foreground">
          <span className="grid size-9 place-items-center rounded-md border border-border bg-muted/60 text-[14px]">
            N
          </span>
          Northwind
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-copper/30 bg-copper/10 px-2 py-0.5 text-[11.5px] font-medium text-copper">
          <span className="size-1.5 rounded-full bg-copper" />
          Healthy
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-md border border-border bg-background/60 p-3.5 text-[12px]">
        <div>
          <div className="text-muted-foreground">Owner</div>
          <div className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-foreground">
            <Face name="Shashi" className="size-5" />
            Shashi
          </div>
        </div>
        <div>
          <div className="text-muted-foreground">Renews</div>
          <div className="mt-1.5 font-medium text-foreground">14 Aug 2026</div>
        </div>
        <div>
          <div className="text-muted-foreground">Project</div>
          <div className="mt-1.5 font-medium text-foreground">Acme website</div>
        </div>
      </div>

      <div className="divide-y divide-border rounded-md border border-border bg-background/60">
        {items.map((it) => (
          <div key={it.title} className="flex items-center gap-3 px-3.5 py-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-md border border-border bg-muted/60 text-muted-foreground">
              {it.icon}
            </span>
            <span className="min-w-0 flex-1 truncate text-[13px] text-foreground">{it.title}</span>
            <Face name={it.who} className="size-5" />
            <span className="w-7 text-right text-[11.5px] text-muted-foreground">{it.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
