import { Check, X } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* What you get 3: a shortlist, checked against the limits */
export function BsShortlist() {
  const rows = [
    { idea: "Referral link", ads: true, team: true },
    { idea: "Live demo", ads: true, team: true },
    { idea: "Paid founder group", ads: false, team: true },
  ];
  const Mark = ({ ok }: { ok: boolean }) =>
    ok ? <Check className="mx-auto size-3.5 text-copper" strokeWidth={2.6} /> : <X className="mx-auto size-3.5 text-muted-foreground" />;
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="border-b border-border px-4 py-3 text-[13.5px] font-semibold text-foreground">Shortlist</div>
      <div className="grid grid-cols-[1fr_64px_64px] border-b border-border px-4 py-2 text-[11px] text-muted-foreground">
        <span>Idea</span>
        <span className="text-center">No ads</span>
        <span className="text-center">2 people</span>
      </div>
      {rows.map((r) => (
        <div key={r.idea} className="grid grid-cols-[1fr_64px_64px] items-center border-b border-border px-4 py-3 last:border-b-0">
          <span className="truncate text-[13px] font-medium text-foreground">{r.idea}</span>
          <Mark ok={r.ads} />
          <Mark ok={r.team} />
        </div>
      ))}
    </div>
  );
}
