import { FileText } from "lucide-react";
import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";

/* What you get 2: the notes behind an idea, kept next to it */
export function BsReferences() {
  const refs = [
    { title: "Q1 launch retro", note: "Referrals brought the most sign-ups" },
    { title: "Customer interviews", note: "Users share tools with teammates" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[300px]`}>
      <div className="border-b border-border px-4 py-3">
        <div className="text-[11px] text-muted-foreground">Idea</div>
        <div className="mt-0.5 text-[13.5px] font-semibold text-foreground">Add a referral link for each sign-up</div>
      </div>
      <div className="space-y-2.5 p-4">
        {refs.map((r) => (
          <div key={r.title} className="flex items-start gap-3 rounded-xl border border-border bg-background/60 px-3.5 py-3">
            <FileText className="mt-0.5 size-4 shrink-0 text-sky-500" />
            <div className="min-w-0">
              <div className="truncate text-[13px] font-medium text-foreground">{r.title}</div>
              <div className="truncate text-[11.5px] text-muted-foreground">{r.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
