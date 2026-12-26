import { StatusIcon } from "@/_components/landing/visuals/showcase/_shared/status-icon";

/* What you get 1 (wide panel, no chrome): tasks grouped by what to do first */
export function PriorityGroups() {
  const groups: { name: string; tone: string; rows: { title: string; due: string }[] }[] = [
    { name: "Do first", tone: "bg-amber-500", rows: [{ title: "Wireframes for 5 pages", due: "Tue 9" }, { title: "Page copy", due: "Wed 10" }] },
    { name: "Next", tone: "bg-sky-500", rows: [{ title: "AI support chatbot", due: "Mon 15" }, { title: "Home and about pages", due: "Mon 15" }] },
    { name: "Can wait", tone: "bg-muted-foreground/50", rows: [{ title: "Blog section", due: "After launch" }] },
  ];
  return (
    <div className="w-full max-w-[520px] space-y-4">
      {groups.map((g) => (
        <div key={g.name}>
          <div className="flex items-center gap-2 px-1 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            <span className={`size-1.5 rounded-full ${g.tone}`} />
            {g.name}
          </div>
          <div className="mt-2 divide-y divide-border rounded-xl border border-border bg-card">
            {g.rows.map((r) => (
              <div key={r.title} className="flex items-center gap-3 px-4 py-2.5">
                <StatusIcon state="todo" />
                <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-foreground">{r.title}</span>
                <span className="text-[11.5px] text-muted-foreground">{r.due}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
