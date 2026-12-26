import {
  CalendarDays,
  CheckCircle2,
  Columns3,
  List,
} from "lucide-react";
import React from "react";

function ViewWindow({
  className,
  label,
  icon,
  children,
}: {
  className: string;
  label: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`absolute h-[210px] w-[430px] overflow-hidden rounded-tl-xl border border-r-0 border-border bg-card shadow-[-12px_-8px_32px_rgba(0,0,0,0.35)] ${className}`}
    >
      {/* Soft coloured glow on the top-left corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_0%_0%,rgba(139,92,246,0.22),rgba(236,72,153,0.08)_45%,transparent_70%)]"
      />
      <div className="relative flex h-10 items-center gap-1.5 border-b border-border px-3.5">
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        <span className="ml-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-background/60 px-2 py-0.5 text-[11px] font-medium text-foreground">
          {icon}
          {label}
        </span>
      </div>
      {children}
    </div>
  );
}

export function ProjectViews() {
  const rows = [
    { title: "Write the launch brief", due: "Fri", done: true },
    { title: "Build the project board", due: "Wed" },
    { title: "Review the pricing page", due: "Mon" },
    { title: "Share the weekly update", due: "Fri" },
  ];
  return (
    <div className="relative h-[270px] w-full">
      <ViewWindow
        className="left-14 top-0"
        label="Calendar"
        icon={<CalendarDays className="size-3 text-muted-foreground" />}
      />
      <ViewWindow
        className="left-7 top-[46px]"
        label="Board"
        icon={<Columns3 className="size-3 text-muted-foreground" />}
      />
      <ViewWindow
        className="left-0 top-[92px]"
        label="List"
        icon={<List className="size-3 text-muted-foreground" />}
      >
        <div className="relative flex h-[170px]">
          <div className="w-[88px] shrink-0 space-y-2.5 border-r border-border p-3">
            {[56, 44, 52].map((w, i) => (
              <div
                key={i}
                className={`h-2 rounded-full ${i === 0 ? "bg-muted-foreground/40" : "bg-muted-foreground/20"}`}
                style={{ width: w }}
              />
            ))}
          </div>
          <div className="min-w-0 flex-1">
            {rows.map((r) => (
              <div
                key={r.title}
                className="flex items-center gap-2.5 border-b border-border px-3.5 py-2.5 last:border-b-0"
              >
                {r.done ? (
                  <CheckCircle2 className="size-3.5 shrink-0 text-copper" />
                ) : (
                  <span className="size-3.5 shrink-0 rounded-full border border-muted-foreground/50" />
                )}
                <span className="truncate text-[12.5px] text-foreground">{r.title}</span>
                <span className="ml-auto pr-3 text-[11px] text-muted-foreground">{r.due}</span>
              </div>
            ))}
          </div>
        </div>
      </ViewWindow>
    </div>
  );
}
