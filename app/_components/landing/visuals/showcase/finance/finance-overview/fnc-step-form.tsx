import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { FncField, FncHead } from "./_parts";

/* Step 1: choose a template, add client, charges and due date */
export function FncStepForm() {
  return (
    <div className={`${SC_CARD} mx-auto max-w-[460px] min-h-[300px]`}>
      <FncHead left="New invoice" right="Template: Project milestone" />
      <div className="space-y-3 px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          <FncField label="Client" value="Acme Labs" />
          <FncField label="Due date" value="15 May 2026" />
        </div>
        <div className="rounded-lg border border-border">
          {[
            ["Brand site, design", "\u20b980,000"],
            ["Brand site, build", "\u20b940,000"],
          ].map(([n, a]) => (
            <div key={n} className="flex items-center justify-between border-b border-border px-3 py-2.5 text-[13px] last:border-b-0">
              <span className="text-foreground">{n}</span>
              <span className="font-medium text-foreground">{a}</span>
            </div>
          ))}
          <div className="flex items-center justify-between bg-muted/50 px-3 py-2.5 text-[13px]">
            <span className="text-muted-foreground">Total</span>
            <span className="font-semibold text-foreground">{"\u20b9"}1,20,000</span>
          </div>
        </div>
      </div>
    </div>
  );
}