import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { MeetKind, MEET_KIND } from "./_parts";

/* What you get 3: where each approved update went */
export function MeetPlaces() {
  const rows: { kind: MeetKind; place: string; title: string }[] = [
    { kind: "doc", place: "Docs", title: "Acme website scope" },
    { kind: "crm", place: "CRM", title: "Acme \u00b7 Proposal" },
    { kind: "finance", place: "Finance", title: "Deposit invoice" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="border-b border-border px-4 py-3 text-[13.5px] font-semibold text-foreground">Updated from the meeting</div>
      <div className="space-y-2.5 p-4">
        {rows.map((r) => {
          const { Icon } = MEET_KIND[r.kind];
          return (
            <div key={r.place} className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-border bg-muted/60 text-muted-foreground">
                <Icon className="size-4" />
              </span>
              <div className="min-w-0">
                <div className="text-[11px] text-muted-foreground">{r.place}</div>
                <div className="truncate text-[13px] font-medium text-foreground">{r.title}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
