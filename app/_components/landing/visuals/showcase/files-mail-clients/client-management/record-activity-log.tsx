import React from "react";
import { FileText } from "lucide-react";
import { Face } from "@/_components/landing/visuals/showcase/_shared/face";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

export function RecordActivityLog() {
  const items: {
    who: Member;
    action: string;
    detail?: React.ReactNode;
  }[] = [
    {
      who: "Shashi",
      action: "logged a call",
      detail: "Discussed requirements. Interested in a product demo next week.",
    },
    {
      who: "Satyajit",
      action: "added a document",
      detail: (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2 py-0.5 text-[12px] text-foreground">
          <FileText className="size-3.5 text-muted-foreground" />
          Proposal.pdf
        </span>
      ),
    },
    {
      who: "Shivang",
      action: "logged an email",
      detail: "Sent the product introduction and pricing overview to Rahul.",
    },
    { who: "Harshit", action: "updated Status to Lead" },
    { who: "Shashi", action: "created the record" },
  ];
  return (
    <div className={`${SC_CARD} max-w-[420px] px-5 py-5`}>
      <div className="relative space-y-4">
        <span aria-hidden className="absolute bottom-3 left-4 top-3 w-px bg-border" />
        {items.map((it, i) => (
          <div key={i} className="relative flex gap-3">
            <Face name={it.who} className="relative size-8 ring-4 ring-card" />
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="text-[13.5px]">
                <span className="font-semibold text-foreground">{it.who}</span>{" "}
                <span className="text-muted-foreground">{it.action}</span>
              </div>
              {it.detail && (
                <div className="mt-1 text-[13px] leading-[1.45] text-foreground">{it.detail}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
