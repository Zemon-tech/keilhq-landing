import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { CuViewHeader, SenderRow } from "./_parts";

export function CuNewsletters() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[420px] min-h-[280px]`}>
      <CuViewHeader view="newsletters" right={<span className="text-[11.5px] text-muted-foreground">12 to read</span>} />
      <div className="divide-y divide-border">
        <SenderRow from="Weekly Digest" subject="Five launch ideas worth stealing" />
        <SenderRow from="Product Hunt" subject="Today&rsquo;s top products" />
        <SenderRow from="The Hustle" subject="Why small teams ship faster" />
      </div>
    </div>
  );
}
