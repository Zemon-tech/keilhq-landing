import { SC_CARD } from "@/_components/landing/visuals/showcase/_shared/sc-card";
import { Field } from "./_parts";

/* How it works 1: add the expense with vendor and amount */
export function RblStepAdd() {
  return (
    <div className={`${SC_CARD} mx-auto min-h-[300px] max-w-[460px]`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13.5px] font-semibold text-foreground">New expense</span>
        <span className="text-[11.5px] text-muted-foreground">Main Ledger</span>
      </div>
      <div className="space-y-2.5 p-5">
        <Field label="Name">Team email</Field>
        <Field label="Vendor">Mailbase</Field>
        <Field label="Amount" active>
          {"\u20b9"}3,600<span className="-ml-1.5 inline-block h-[1.1em] w-0.5 bg-foreground" />
        </Field>
      </div>
      <div className="border-t border-border px-5 py-3">
        <span className="inline-block rounded-md bg-foreground px-3.5 py-1.5 text-[12px] font-semibold text-background">Save expense</span>
      </div>
    </div>
  );
}