import React from "react";
import { CalendarDays, ChevronRight, Plus, Repeat, Search } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { RBL_CSS } from "./recurring-bills.css";
import { RBL_BILLS, RBL_NEW, type RblBill } from "./recurring-bills.data";

/* ---------- Recurring bills: a bill is added with a repeat interval and a next date (animated) ----------
   One 16s loop, all CSS (see recurring-bills.css.ts for the timeline):
   a New expense sheet opens over the finance list, vendor, amount, interval
   and next date are filled in, the expense is saved and appears at the top of
   the list with its next due date highlighted. */

function FreqPill({ freq }: { freq: RblBill["freq"] }) {
  const tone =
    freq === "Monthly"
      ? "border-sky-400/30 bg-sky-400/10 text-sky-600 dark:text-sky-300"
      : "border-violet-400/30 bg-violet-400/10 text-violet-600 dark:text-violet-300";
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap border px-2 py-0.5 font-medium ${tone} ${R.md} ${T[11]}`}>
      <Repeat className="size-3" strokeWidth={2} />
      {freq}
    </span>
  );
}

function BillRow({ bill, dueClass = "" }: { bill: RblBill; dueClass?: string }) {
  return (
    <div className={`flex items-center gap-4 border border-border bg-card px-4 py-3 ${R.lg}`}>
      <span className={`grid size-7 shrink-0 place-items-center bg-muted text-muted-foreground ${R.md}`}>
        <Repeat className="size-3.5" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1">
        <div className={`truncate font-semibold ${T[13]}`}>{bill.name}</div>
        <div className={`truncate text-muted-foreground ${T[11]}`}>{bill.vendor}</div>
      </div>
      <span className="w-[calc(var(--spacing)*26)] shrink-0">
        <FreqPill freq={bill.freq} />
      </span>
      <span className={`w-[calc(var(--spacing)*22)] shrink-0 px-1.5 py-0.5 ${R.md} ${T[12]} ${dueClass}`}>{bill.due}</span>
      <span className={`w-[calc(var(--spacing)*22)] shrink-0 text-right font-semibold ${T[13]}`}>{bill.amount}</span>
    </div>
  );
}

function Field({ label, value, icon, className }: { label: string; value: string; icon?: React.ReactNode; className: string }) {
  return (
    <div className={`${className} border border-border bg-background/60 px-3.5 py-2.5 opacity-0 ${R.md}`}>
      <div className={`text-muted-foreground ${T[10]}`}>{label}</div>
      <div className={`mt-0.5 flex items-center gap-2 font-medium ${T[14]}`}>
        {icon}
        {value}
      </div>
    </div>
  );
}

export function RecurringBillsHero() {
  return (
    <HeroCanvas>
      <style>{RBL_CSS}</style>
      <HeroRail active={5} />
      <div className="rbl-cycle relative flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Main Ledger</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Transactions</span>
          <span className={`ml-auto flex w-[calc(var(--spacing)*52)] items-center gap-2 border border-border px-3 py-1.5 text-muted-foreground ${R.md} ${T[12]}`}>
            <Search className="size-3.5" />
            Search payee or memo&hellip;
          </span>
          <span className={`inline-flex items-center gap-1.5 bg-foreground px-3 py-1.5 font-semibold text-background ${R.md} ${T[12]}`}>
            <Plus className="size-3.5" strokeWidth={2.4} />
            Record
          </span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-8">
          <div className={`flex items-center gap-4 px-4 pb-2 pt-4 font-semibold uppercase tracking-[0.08em] text-muted-foreground ${T[10]}`}>
            <span className="w-[calc(var(--spacing)*7)] shrink-0" />
            <span className="flex-1">Bill</span>
            <span className="w-[calc(var(--spacing)*26)] shrink-0">Repeats</span>
            <span className="w-[calc(var(--spacing)*22)] shrink-0 px-1.5">Next due</span>
            <span className="w-[calc(var(--spacing)*22)] shrink-0 text-right">Amount</span>
          </div>
          <div className="space-y-2">
            <div className="rbl-row grid opacity-0">
              <div className="min-h-0 overflow-hidden">
                <div className={`rbl-ring mb-2 ${R.lg}`}>
                  <BillRow bill={RBL_NEW} dueClass="rbl-due" />
                </div>
              </div>
            </div>
            {RBL_BILLS.map((b) => (
              <BillRow key={b.name} bill={b} />
            ))}
          </div>
        </div>

        <div className={`flex h-10 shrink-0 items-center border-t border-border px-8 text-muted-foreground ${T[12]}`}>
          <span className="relative grid">
            <span className="rbl-n1 [grid-area:1/1]">4 recurring bills</span>
            <span className="rbl-n2 opacity-0 [grid-area:1/1]">5 recurring bills</span>
          </span>
        </div>

        {/* New expense sheet */}
        <div className={`rbl-sheet absolute bottom-0 right-0 top-14 z-10 flex w-[calc(var(--spacing)*104)] flex-col border-l border-border bg-card px-7 py-6 opacity-0`}>
          <div className={`font-semibold ${T[16]}`}>New expense</div>
          <div className="mt-5 space-y-3">
            <Field className="rbl-f1" label="Vendor" value={RBL_NEW.vendor} />
            <Field className="rbl-f2" label="Amount" value={RBL_NEW.amount} />
            <Field className="rbl-f3" label="Repeats" value="Monthly" icon={<Repeat className="size-3.5 text-sky-500" strokeWidth={2} />} />
            <Field className="rbl-f4" label="Next payment" value="12 May 2026" icon={<CalendarDays className="size-3.5 text-muted-foreground" strokeWidth={1.8} />} />
          </div>
          <div className="rbl-btn mt-auto opacity-0">
            <div className={`rbl-press bg-foreground py-[calc(var(--spacing)*2.75)] text-center font-semibold text-background ${R.md}`}>
              <span className={T[13]}>Save expense</span>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}