import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { MeetKind, KindChip, ApproveButtons } from "./_parts";

/* Showcase 3: every kind of action, each waiting for approval */
export function MeetActionKinds() {
  const rows: { kind: MeetKind; title: string }[] = [
    { kind: "task", title: "Ship the first draft" },
    { kind: "doc", title: "Acme website scope" },
    { kind: "crm", title: "Move Acme to Proposal" },
    { kind: "finance", title: "Deposit invoice for Acme" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Waiting for approval</span>
        <span className="text-[11.5px] text-muted-foreground">4</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-3 px-4 py-3">
            <KindChip kind={r.kind} />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{r.title}</span>
            <ApproveButtons />
          </div>
        ))}
      </div>
    </div>
  );
}
