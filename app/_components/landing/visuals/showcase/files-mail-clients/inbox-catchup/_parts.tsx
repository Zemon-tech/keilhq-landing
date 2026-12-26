import React from "react";
import { Bell, Inbox, MessageSquare, Newspaper, Flag, Sparkles } from "lucide-react";

export type CuView = "important" | "newsletters" | "conversations" | "notifications" | "clients";

export const CU_VIEW: Record<CuView, { label: string; Icon: React.ComponentType<{ className?: string }>; tone: string }> = {
  important: { label: "Important", Icon: Sparkles, tone: "text-amber-400" },
  newsletters: { label: "Newsletters", Icon: Newspaper, tone: "text-violet-400" },
  conversations: { label: "Conversations", Icon: MessageSquare, tone: "text-sky-400" },
  notifications: { label: "Notifications", Icon: Bell, tone: "text-indigo-400" },
  clients: { label: "Clients", Icon: Inbox, tone: "text-rose-400" },
};

export function CuViewHeader({ view, right }: { view: CuView; right?: React.ReactNode }) {
  const { label, Icon, tone } = CU_VIEW[view];
  return (
    <div className="flex items-center gap-2 border-b border-border px-4 py-3">
      <Icon className={`size-3.5 ${tone}`} />
      <span className="text-[13.5px] font-semibold text-foreground">{label}</span>
      <span className="ml-auto">{right}</span>
    </div>
  );
}

export function ReplyFlag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-amber-400/40 bg-amber-400/10 px-1.5 py-0.5 text-[10.5px] font-medium text-amber-600 dark:text-amber-300 ${className}`}
    >
      <Flag className="size-3" />
      May need a reply
    </span>
  );
}

export function SenderRow({
  from,
  subject,
  flag,
  star,
  tone = "text-foreground",
}: {
  from: string;
  subject: string;
  flag?: boolean;
  star?: boolean;
  tone?: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      {star ? <Sparkles className="size-3.5 shrink-0 text-amber-400" /> : <span className="size-3.5 shrink-0" />}
      <div className="min-w-0 flex-1">
        <div className={`truncate text-[13px] font-medium ${tone}`}>{from}</div>
        <div className="truncate text-[11.5px] text-muted-foreground">{subject}</div>
      </div>
      {flag && <ReplyFlag />}
    </div>
  );
}
