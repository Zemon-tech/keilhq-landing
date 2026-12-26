import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { CuViewHeader, SenderRow } from "./_parts";

export function CuImportant() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <CuViewHeader view="important" right={<span className="text-[11.5px] text-muted-foreground">3 unread</span>} />
      <div className="divide-y divide-border">
        <SenderRow star from="Maya Lopez" subject="Homepage feedback" />
        <SenderRow star from="Ravi Menon" subject="Invoice question for November" />
        <SenderRow star from="Dana Reed" subject="Kickoff notes from Tuesday" />
      </div>
    </div>
  );
}
