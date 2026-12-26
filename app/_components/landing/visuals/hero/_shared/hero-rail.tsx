import {
  Bell,
  FileText,
  FolderKanban,
  Headphones,
  Landmark,
  LayoutGrid,
  Mail,
  MessageSquare,
  Mic,
  Table2,
} from "lucide-react";
import { R } from "./tokens";

export function HeroRail({ active = 2 }: { active?: number } = {}) {
  const top = [LayoutGrid, Mail, FolderKanban, FileText, Table2, Landmark, Bell, MessageSquare];
  return (
    <div className="flex w-16 shrink-0 flex-col items-center border-r border-border bg-card py-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/keilhq.svg" alt="" className="size-7 dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/keilhq-white.svg" alt="" className="hidden size-7 dark:block" />
      <div className="mt-6 flex flex-col items-center gap-2">
        {top.map((I, i) => (
          <span
            key={i}
            className={`grid size-10 place-items-center ${R.lg} ${i === active ? "border border-border bg-muted text-foreground" : "text-muted-foreground"}`}
          >
            <I className="size-4.5" strokeWidth={1.6} />
          </span>
        ))}
      </div>
      <div className="mt-auto flex flex-col items-center gap-3 text-muted-foreground">
        <Mic className="size-4.5" strokeWidth={1.6} />
        <Headphones className="size-4.5" strokeWidth={1.6} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/team/satyajit.jpg" alt="" className="mt-2 size-9 rounded-full object-cover" />
      </div>
    </div>
  );
}
