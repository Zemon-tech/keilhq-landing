export function DashboardSavedThreadsVisual() {
  return (
    <div className="w-full rounded-sm border border-border bg-background p-3 flex flex-col gap-2 text-left">
      <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
        <span>Saved AI threads</span>
        <span className="text-copper font-medium">@tagged</span>
      </div>
      {[
        { title: "Q4 Launch Rollout", tag: "@Release-Spec" },
        { title: "Acme Retainer Prep", tag: "@Sales-Agent" },
      ].map((thread) => (
        <div
          key={thread.title}
          className="flex items-center justify-between gap-2 rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
        >
          <span className="font-medium text-foreground truncate">{thread.title}</span>
          <span className="text-[10px] text-copper font-medium shrink-0">{thread.tag}</span>
        </div>
      ))}
    </div>
  );
}
