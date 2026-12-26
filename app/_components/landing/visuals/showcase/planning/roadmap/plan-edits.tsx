

/* What you get 4 (wide panel, no chrome): changes you made before assigning */
export function PlanEdits() {
  const edits: { task: string; field: string; from: string; to: string }[] = [
    { task: "Page copy", field: "Owner", from: "Shivang", to: "Shashi" },
    { task: "Testing and revisions", field: "Dates", from: "Tue 16", to: "Wed 17" },
    { task: "Blog section", field: "Order", from: "Next", to: "Can wait" },
  ];
  return (
    <div className="w-full max-w-[520px]">
      <div className="flex items-center gap-2 pb-3">
        <span className="font-display text-[15px] font-semibold text-foreground">Your changes</span>
        <span className="ml-auto text-[11.5px] text-muted-foreground">Before you assign</span>
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card">
        {edits.map((e) => (
          <div key={e.task} className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13.5px] font-medium text-foreground">{e.task}</div>
              <div className="text-[11px] text-muted-foreground">{e.field}</div>
            </div>
            <span className="text-[12px] text-muted-foreground line-through">{e.from}</span>
            <span className="text-[12px] text-muted-foreground">&rarr;</span>
            <span className="rounded-full border border-border bg-muted/60 px-2 py-0.5 text-[11.5px] font-medium text-foreground">{e.to}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-end">
        <span className="rounded-md bg-foreground px-3 py-1.5 text-[12px] font-semibold text-background">Assign 9 tasks</span>
      </div>
    </div>
  );
}
