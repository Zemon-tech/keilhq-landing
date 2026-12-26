import React from "react";
import { ChevronRight, FileText, Mail, Plus } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { FNC_CSS } from "./finance-overview.css";
import { FNC_NEW, FNC_OUTSTANDING, FNC_ROWS, type FncRow } from "./finance-overview.data";
import { FncPill } from "./_parts";

/* ---------- Client invoicing: a draft is sent as a PDF, then a payment is recorded (animated) ----------
   One 16s loop, all CSS (see finance-overview.css.ts for the timeline):
   a new invoice opens at the top of the list as a draft, it is emailed as a
   PDF and becomes Sent, then a part payment is recorded and it becomes
   Partly paid. The Outstanding total follows each step. */

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={`flex-1 border border-border bg-card px-5 py-4 ${R.lg}`}>
      <div className={`text-muted-foreground ${T[12]}`}>{label}</div>
      <div className="mt-1 grid font-display font-semibold text-[length:calc(var(--spacing)*6.5)]">{children}</div>
    </div>
  );
}

function RowIcon() {
  return (
    <span className={`grid size-8 shrink-0 place-items-center bg-muted text-muted-foreground ${R.md}`}>
      <FileText className="size-4" strokeWidth={1.8} />
    </span>
  );
}

function Cols() {
  return (
    <div className={`flex items-center gap-3 px-4 pb-2 pt-5 text-muted-foreground ${T[11]}`}>
      <span className="w-8 shrink-0" />
      <span className="flex-1">Invoice</span>
      <span className="w-[calc(var(--spacing)*28)]">Due</span>
      <span className="w-[calc(var(--spacing)*28)]">Status</span>
      <span className="w-[calc(var(--spacing)*26)] text-right">Amount</span>
    </div>
  );
}

function Row({ r }: { r: FncRow }) {
  const tone = r.status;
  const label = r.status === "paid" ? "Paid" : r.status === "overdue" ? "Overdue" : "Sent";
  return (
    <div className={`flex items-center gap-3 border border-border bg-card px-4 py-3 ${R.lg}`}>
      <RowIcon />
      <div className="min-w-0 flex-1">
        <div className={`truncate font-semibold ${T[13]}`}>{r.client}</div>
        <div className={`truncate text-muted-foreground ${T[11]}`}>
          {r.id} &middot; {r.sub}
        </div>
      </div>
      <span className={`w-[calc(var(--spacing)*28)] text-muted-foreground ${T[12]}`}>{r.due}</span>
      <span className="w-[calc(var(--spacing)*28)]">
        <FncPill tone={tone}>{label}</FncPill>
      </span>
      <span className={`w-[calc(var(--spacing)*26)] text-right font-semibold ${T[13]}`}>{r.amount}</span>
    </div>
  );
}

export function FinanceOverviewHero() {
  return (
    <HeroCanvas>
      <style>{FNC_CSS}</style>
      <HeroRail active={5} />
      <div className="fnc-cycle relative flex min-w-0 flex-1 flex-col">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-8">
          <span className={`text-muted-foreground ${T[13]}`}>Finance</span>
          <ChevronRight className="size-3.5 text-muted-foreground" />
          <span className={`font-semibold ${T[13]}`}>Invoices</span>
          <span className={`ml-auto inline-flex items-center gap-1.5 bg-foreground px-3 py-1.5 font-semibold text-background ${R.md} ${T[12]}`}>
            <Plus className="size-3.5" strokeWidth={2.4} />
            New invoice
          </span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden px-8 pt-6">
          <div className="flex gap-4">
            <Stat label="Outstanding">
              <span className="fnc-o1 [grid-area:1/1]">{FNC_OUTSTANDING[0]}</span>
              <span className="fnc-o2 opacity-0 [grid-area:1/1]">{FNC_OUTSTANDING[1]}</span>
              <span className="fnc-o3 opacity-0 [grid-area:1/1]">{FNC_OUTSTANDING[2]}</span>
            </Stat>
            <Stat label="Overdue">
              <span className="text-rose-600 dark:text-rose-300">{"\u20b995,000"}</span>
            </Stat>
          </div>

          <Cols />

          <div className="space-y-2">
            {/* The new invoice opens at the top of the list */}
            <div className="fnc-row grid opacity-0">
              <div className="min-h-0 overflow-hidden">
                <div className={`fnc-ring ${R.lg}`}>
                  <div className={`flex items-center gap-3 border border-border bg-card px-4 py-3 ${R.lg}`}>
                    <RowIcon />
                    <div className="min-w-0 flex-1">
                      <div className={`truncate font-semibold ${T[13]}`}>{FNC_NEW.client}</div>
                      <div className={`truncate text-muted-foreground ${T[11]}`}>
                        {FNC_NEW.id} &middot; {FNC_NEW.sub}
                      </div>
                    </div>
                    <span className={`w-[calc(var(--spacing)*28)] text-muted-foreground ${T[12]}`}>{FNC_NEW.due}</span>
                    <span className="relative grid w-[calc(var(--spacing)*28)] justify-items-start">
                      <span className="fnc-p1 [grid-area:1/1]">
                        <FncPill tone="draft">Draft</FncPill>
                      </span>
                      <span className="fnc-p2 opacity-0 [grid-area:1/1]">
                        <FncPill tone="sent">Sent</FncPill>
                      </span>
                      <span className="fnc-p3 opacity-0 [grid-area:1/1]">
                        <FncPill tone="partly">Partly paid</FncPill>
                      </span>
                    </span>
                    <span className={`w-[calc(var(--spacing)*26)] text-right font-semibold ${T[13]}`}>{FNC_NEW.amount}</span>
                  </div>
                </div>
                {/* Opens when a payment is recorded */}
                <div className="fnc-detail grid opacity-0">
                  <div className="min-h-0 overflow-hidden">
                    <div className={`mt-2 border border-border bg-background/60 px-4 py-3 ${R.lg}`}>
                      <div className={`flex items-center justify-between ${T[12]}`}>
                        <span className="font-medium">Payment recorded &middot; {FNC_NEW.paid} on 9 May</span>
                        <span className="text-muted-foreground">Balance {FNC_NEW.balance}</span>
                      </div>
                      <div className="mt-2 h-[calc(var(--spacing)*1.5)] overflow-hidden rounded-full bg-muted">
                        <div className="h-full w-1/3 rounded-full bg-amber-400/70" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {FNC_ROWS.map((r) => (
              <Row key={r.id} r={r} />
            ))}
          </div>
        </div>

        {/* PDF toast */}
        <div
          className={`fnc-toast absolute bottom-[calc(var(--spacing)*8)] right-[calc(var(--spacing)*8)] flex items-center gap-3 border border-border bg-card px-4 py-3 opacity-0 shadow-[0_16px_40px_rgba(0,0,0,0.3)] ${R.lg}`}
        >
          <span className={`grid size-8 place-items-center border border-sky-400/30 bg-sky-400/15 text-sky-600 dark:text-sky-300 ${R.md}`}>
            <Mail className="size-4" strokeWidth={1.8} />
          </span>
          <div>
            <div className={`font-semibold ${T[12]}`}>{FNC_NEW.id}.pdf emailed</div>
            <div className={`text-muted-foreground ${T[11]}`}>{FNC_NEW.email}</div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}