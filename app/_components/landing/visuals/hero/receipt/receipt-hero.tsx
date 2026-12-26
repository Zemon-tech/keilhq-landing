import React from "react";
import { ArrowUpRight, Check, ChevronRight, Paperclip, Plus, Search, ScanLine } from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { HeroCanvas } from "@/_components/landing/visuals/hero/_shared/canvas";
import { HeroRail } from "@/_components/landing/visuals/hero/_shared/hero-rail";
import { RC_CSS } from "./receipt.css";
import { RC_FIELDS, RC_NEW_TXN, RC_TXNS, type RcTxn } from "./receipt.data";
import { RcPaper, RcTag } from "./_parts";

/* ---------- Receipt photo expenses: a phone captures a receipt, the expense lands in the ledger (animated) ----------
   One 16s loop, all CSS (see receipt.css.ts for the timeline):
   the phone frames a receipt and takes the photo, reads the details, you save
   the expense, and it appears at the top of the finance ledger with the photo
   attached. The phone UI stays dark in both themes, like a real screen. */

function GroupHeader({ date, className = "" }: { date: string; className?: string }) {
  return (
    <div className={`flex items-center gap-3 px-1 pb-2 pt-4 ${className}`}>
      <span className={`font-bold tracking-[0.08em] ${T[11]}`}>{date}</span>
      <span className={`border border-border px-1.5 py-0.5 text-muted-foreground ${R.md} ${T[10]}`}>1 transaction</span>
    </div>
  );
}

function TxnCard({ txn, extra }: { txn: RcTxn; extra?: React.ReactNode }) {
  return (
    <div className={`flex items-center gap-3 border border-border bg-card px-4 py-3 ${R.lg}`}>
      <span className={`grid size-7 shrink-0 place-items-center bg-muted text-muted-foreground ${R.md}`}>
        <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1">
        <div className={`truncate font-semibold ${T[13]}`}>{txn.name}</div>
        <div className={`truncate text-muted-foreground ${T[11]}`}>{txn.sub}</div>
      </div>
      {extra}
      <span className="flex items-center gap-1.5">
        {txn.tags.map((t) => (
          <RcTag key={t}>{t}</RcTag>
        ))}
      </span>
      <span className={`w-[calc(var(--spacing)*24)] shrink-0 text-right font-semibold ${T[13]}`}>{txn.amount}</span>
    </div>
  );
}

export function ReceiptHero() {
  return (
    <HeroCanvas>
      <style>{RC_CSS}</style>
      <HeroRail active={5} />
      <div className="rc-cycle relative flex min-w-0 flex-1 flex-col">
        {/* The ledger */}
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border pl-[calc(var(--spacing)*92)] pr-8">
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

        <div className="min-h-0 flex-1 overflow-hidden pl-[calc(var(--spacing)*92)] pr-8">
          {/* The new expense opens at the top of the list */}
          <div className="rc-row grid opacity-0">
            <div className="min-h-0 overflow-hidden">
              <GroupHeader date={RC_NEW_TXN.group} />
              <div className={`rc-ring ${R.lg}`}>
                <TxnCard
                  txn={RC_NEW_TXN}
                  extra={
                    <span className={`inline-flex items-center gap-1.5 border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-medium text-sky-600 dark:text-sky-300 ${R.md} ${T[11]}`}>
                      <Paperclip className="size-3" strokeWidth={2} />
                      Receipt
                    </span>
                  }
                />
              </div>
              {/* Opens to show the photo that is attached */}
              <div className="rc-detail grid opacity-0">
                <div className="min-h-0 overflow-hidden">
                  <div className={`mt-2 flex items-center gap-4 border border-border bg-background/60 px-4 py-3 ${R.lg}`}>
                    <div className="w-[calc(var(--spacing)*20)] shrink-0">
                      <RcPaper compact />
                    </div>
                    <div className="min-w-0">
                      <div className={`font-medium ${T[13]}`}>office-supplies.jpg</div>
                      <div className={`mt-0.5 text-muted-foreground ${T[12]}`}>Attached to this expense</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {RC_TXNS.map((t) => (
            <div key={t.name}>
              <GroupHeader date={t.group} />
              <TxnCard txn={t} />
            </div>
          ))}
        </div>

        <div className={`flex h-10 shrink-0 items-center border-t border-border pl-[calc(var(--spacing)*92)] text-muted-foreground ${T[12]}`}>
          <span className="relative grid">
            <span className="rc-n1 [grid-area:1/1]">37 transactions</span>
            <span className="rc-n2 opacity-0 [grid-area:1/1]">38 transactions</span>
          </span>
        </div>

        {/* The phone */}
        <div className="absolute left-[calc(var(--spacing)*4)] top-[calc(var(--spacing)*12)] z-10 h-[calc(var(--spacing)*156)] w-[calc(var(--spacing)*78)] rounded-[calc(var(--spacing)*12)] border-[calc(var(--spacing)*1.25)] border-foreground/20 bg-[#0C0C0D] p-[calc(var(--spacing)*1.25)] shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--spacing)*10.5)] bg-[#161618] text-white">
            <span className="absolute left-1/2 top-[calc(var(--spacing)*3)] z-30 h-[calc(var(--spacing)*5)] w-[calc(var(--spacing)*18)] -translate-x-1/2 rounded-full bg-black" />

            {/* 1. Camera */}
            <div className="rc-cam absolute inset-0 bg-gradient-to-b from-[#202022] to-[#101011]">
              <div className="absolute inset-x-[calc(var(--spacing)*7)] top-[calc(var(--spacing)*34)] -rotate-3">
                <RcPaper />
              </div>
              {/* Viewfinder corners */}
              {["left-5 top-24 border-l-2 border-t-2", "right-5 top-24 border-r-2 border-t-2", "left-5 bottom-44 border-b-2 border-l-2", "right-5 bottom-44 border-b-2 border-r-2"].map((c) => (
                <span key={c} className={`absolute size-[calc(var(--spacing)*5)] border-white/80 ${c} rounded-[calc(var(--spacing)*1)]`} />
              ))}
              <div className="absolute inset-x-0 bottom-[calc(var(--spacing)*9)] flex justify-center">
                <span className="grid size-[calc(var(--spacing)*17)] place-items-center rounded-full border-[calc(var(--spacing)*0.75)] border-white/80">
                  <span className="rc-shutter size-[calc(var(--spacing)*13)] rounded-full bg-white" />
                </span>
              </div>
              <span className="rc-flash pointer-events-none absolute inset-0 bg-white opacity-0" />
            </div>

            {/* 2. Review the details */}
            <div className="rc-rev absolute inset-0 flex flex-col px-[calc(var(--spacing)*6)] pt-[calc(var(--spacing)*14)] opacity-0">
              <div className={`font-semibold ${T[15]}`}>New expense</div>
              <div className="relative mt-4 flex items-center gap-3">
                <div className="relative w-[calc(var(--spacing)*22)] shrink-0 overflow-hidden rounded-[calc(var(--spacing)*1)]">
                  <RcPaper compact />
                  <span className="rc-scan absolute inset-x-0 h-0.5 bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.9)]" />
                </div>
                <div className={`relative min-w-0 flex-1 text-white/60 ${T[12]}`}>
                  <span className="rc-read absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center gap-1.5 opacity-0">
                    <ScanLine className="size-3.5" />
                    Reading receipt&hellip;
                  </span>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {RC_FIELDS.map((f, i) => (
                  <div key={f.label} className={`rc-f${i + 1} flex items-center gap-3 border-b border-white/10 pb-2.5 opacity-0`}>
                    <div className="min-w-0 flex-1">
                      <div className={`text-white/50 ${T[10]}`}>{f.label}</div>
                      <div className={`mt-0.5 font-medium ${T[14]}`}>{f.value}</div>
                    </div>
                    <Check className="size-4 text-emerald-400" strokeWidth={2.4} />
                  </div>
                ))}
              </div>
              <div className="rc-btn mt-auto pb-[calc(var(--spacing)*9)] opacity-0">
                <div className="rc-press rounded-full bg-white py-[calc(var(--spacing)*3)] text-center font-semibold text-black">
                  <span className={T[14]}>Save expense</span>
                </div>
              </div>
            </div>

            {/* 3. Saved */}
            <div className="rc-saved absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-0">
              <span className="grid size-[calc(var(--spacing)*16)] place-items-center rounded-full bg-emerald-400/15 text-emerald-400">
                <Check className="size-8" strokeWidth={2.4} />
              </span>
              <div className="text-center">
                <div className={`font-semibold ${T[16]}`}>Expense saved</div>
                <div className={`mt-1 text-white/60 ${T[12]}`}>Office supplies &middot; {"\u20b9"}1,250</div>
              </div>
              <span className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-white/70 ${T[11]}`}>
                <Paperclip className="size-3" />
                Receipt attached
              </span>
            </div>
          </div>
        </div>
      </div>
    </HeroCanvas>
  );
}
