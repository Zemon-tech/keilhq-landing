import { CheckCircle2 } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { MeetKind, MEET_KIND } from "./_parts";

/* Outcome 3: approved actions land in the right part of the workspace */
export function MeetLanded() {
  const rows: { kind: MeetKind; title: string; where: string }[] = [
    { kind: "task", title: "Test the site and fix the bugs", where: "Development" },
    { kind: "doc", title: "Acme website scope", where: "Docs" },
    { kind: "crm", title: "Acme moved to Proposal", where: "CRM" },
    { kind: "finance", title: "Deposit invoice for Acme", where: "Finance" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Approved</span>
        <span className="text-[11.5px] text-muted-foreground">4 of 4</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => {
          const { Icon } = MEET_KIND[r.kind];
          return (
            <div key={r.title} className="flex items-center gap-3 px-4 py-3">
              <CheckCircle2 className="size-4 shrink-0 text-copper" />
              <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.title}</span>
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
                <Icon className="size-3" />
                {r.where}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
