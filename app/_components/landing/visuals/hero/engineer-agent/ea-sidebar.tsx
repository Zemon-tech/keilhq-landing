import {
  CalendarClock,
  ChevronDown,
  ChevronRight,
  FolderKanban,
  House,
  PanelLeft,
  Search,
  Settings,
  SlidersHorizontal,
  SquarePen,
} from "lucide-react";
import { T, R } from "@/_components/landing/visuals/hero/_shared/tokens";
import { Ring } from "@/_components/landing/visuals/hero/_shared/ring";
import { EA_SIDEBAR } from "./engineer-agent.data";

export function EaSidebar() {
  return (
    <div className="flex w-[calc(var(--spacing)*66)] shrink-0 flex-col border-r border-border bg-card">
      <div className="flex items-center gap-2 px-4 pt-4">
        <span className={`inline-flex items-center gap-2 border border-border bg-muted px-3 py-2 font-semibold ${R.lg} ${T[14]}`}>
          <House className="size-4" strokeWidth={1.8} />
          Projects
        </span>
        <span className="ml-auto flex items-center gap-4 text-muted-foreground">
          <Search className="size-4" strokeWidth={1.8} />
          <SquarePen className="size-4" strokeWidth={1.8} />
          <PanelLeft className="size-4" strokeWidth={1.8} />
        </span>
      </div>
      <div className="mt-6 flex flex-col gap-5 px-3">
        {EA_SIDEBAR.map((s) => (
          <div key={s.section}>
            <div className={`flex items-center gap-1.5 px-1 font-semibold uppercase tracking-[0.08em] text-muted-foreground ${T[11]}`}>
              {s.open ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
              {s.section}
            </div>
            <div className="mt-2 flex flex-col gap-0.5">
              {s.tasks.map((t) => (
                <div
                  key={t.title}
                  className={`flex items-center gap-2.5 px-2.5 py-2 ${R.md} ${t.selected ? "border-l-2 border-sky-500 bg-sky-500/10" : "border-l-2 border-transparent"}`}
                >
                  <Ring state={t.state} />
                  <span className={`truncate font-medium ${T[13]} ${t.selected ? "text-sky-700 dark:text-sky-300" : "text-foreground"}`}>
                    {t.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-2.5 border-t border-border px-4 py-3.5 text-muted-foreground">
        <FolderKanban className="size-4" strokeWidth={1.8} />
        <span className={`font-semibold text-foreground ${T[13]}`}>Development</span>
        <span className="ml-auto flex items-center gap-3">
          <SlidersHorizontal className="size-3.5" strokeWidth={1.8} />
          <CalendarClock className="size-3.5" strokeWidth={1.8} />
          <Settings className="size-3.5" strokeWidth={1.8} />
        </span>
      </div>
    </div>
  );
}
