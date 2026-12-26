import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { CuView, CU_VIEW } from "./_parts";

export function CuRules() {
  const rules: { when: string; chips: string[]; to: CuView }[] = [
    { when: "Sender is", chips: ["Maya Lopez", "Ravi Menon", "@northwind.co"], to: "important" },
    { when: "Sender is", chips: ["Weekly Digest", "Product Hunt"], to: "newsletters" },
  ];
  return (
    <div className={`${SC_CARD} mx-auto max-w-[480px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">Rules</span>
        <span className="text-[11.5px] text-muted-foreground">Applied to new mail</span>
      </div>
      <div className="divide-y divide-border">
        {rules.map((r) => {
          const { label, Icon, tone } = CU_VIEW[r.to];
          return (
            <div key={r.to} className="px-5 py-4">
              <div className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted-foreground">
                <span>{r.when}</span>
                {r.chips.map((c) => (
                  <span key={c} className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-medium text-foreground">
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-2.5 flex items-center gap-2 text-[12.5px] text-muted-foreground">
                Move to
                <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2 py-0.5 font-medium text-foreground">
                  <Icon className={`size-3.5 ${tone}`} />
                  {label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
