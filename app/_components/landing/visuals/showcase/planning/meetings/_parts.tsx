import React from "react";
import {
  Check,
  CheckCircle2,
  CircleDollarSign,
  FileText,
  Handshake,
  ListChecks,
  Sparkles,
  X,
} from "lucide-react";

export const MEET_TITLE = "Acme website kickoff";

export function MeetRecorder() {
  const bars = [0.5, 0.8, 0.6, 1, 0.7, 0.9, 0.55, 0.85, 1, 0.65, 0.75, 0.95, 0.6, 0.8, 0.5, 0.9];
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.3)]">
      <span className="size-2.5 rounded-full bg-red-500" />
      <span className="text-[13px] font-semibold tabular-nums text-foreground">24:19</span>
      <span className="flex h-5 items-center gap-[3px]">
        {bars.map((h, i) => (
          <span key={i} className="w-1 rounded-full bg-foreground/80" style={{ height: `${h * 100}%` }} />
        ))}
      </span>
    </div>
  );
}

export function SummaryTag() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-1.5 py-0.5 text-[10.5px] font-medium text-violet-600 dark:text-violet-400">
      <Sparkles className="size-2.5" />
      AI Summary
    </span>
  );
}

export function ApproveButtons({ done }: { done?: boolean }) {
  if (done)
    return (
      <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-copper">
        <CheckCircle2 className="size-3.5" />
        Approved
      </span>
    );
  return (
    <span className="flex shrink-0 gap-1.5">
      <span className="grid size-6 place-items-center rounded-md border border-border text-muted-foreground">
        <X className="size-3" />
      </span>
      <span className="grid size-6 place-items-center rounded-md bg-sky-500 text-white">
        <Check className="size-3" strokeWidth={2.6} />
      </span>
    </span>
  );
}

export type MeetKind = "task" | "doc" | "crm" | "finance";

export const MEET_KIND: Record<MeetKind, { label: string; Icon: React.ComponentType<{ className?: string }> }> = {
  task: { label: "Task", Icon: ListChecks },
  doc: { label: "Document", Icon: FileText },
  crm: { label: "CRM", Icon: Handshake },
  finance: { label: "Finance", Icon: CircleDollarSign },
};

export function KindChip({ kind }: { kind: MeetKind }) {
  const { label, Icon } = MEET_KIND[kind];
  return (
    <span className="inline-flex w-[84px] shrink-0 items-center gap-1.5 rounded-md border border-border px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.04em] text-muted-foreground">
      <Icon className="size-3" />
      {label}
    </span>
  );
}
