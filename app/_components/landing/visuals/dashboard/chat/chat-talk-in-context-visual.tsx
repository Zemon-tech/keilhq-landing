export function ChatTalkInContextVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-medium text-muted-foreground">Project Spaces</span>
        {[
          { name: "# sprint-v2-release", unread: "2" },
          { name: "# acme-retainer", unread: "1" },
          { name: "DM · Alex Rivera", unread: "" },
        ].map((ch) => (
          <div
            key={ch.name}
            className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[11px]"
          >
            <span className="font-medium text-foreground truncate">{ch.name}</span>
            {ch.unread && (
              <span className="px-1.5 py-0.2 rounded-full bg-copper text-white text-[9.5px] font-semibold">
                {ch.unread}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col justify-between gap-2">
        <div className="flex flex-col gap-1">
          <span className="text-[10.5px] font-semibold text-copper">Linked to Deliverable</span>
          <p className="text-[11px] text-foreground/90 leading-snug">
            Decision from thread pinned directly to <span className="font-semibold">Task #142</span>.
          </p>
        </div>
        <span className="text-[10px] text-muted-foreground">Zero lost context</span>
      </div>
    </div>
  );
}
