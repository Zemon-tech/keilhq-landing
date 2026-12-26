export function ChatTrustSignalVisual() {
  return (
    <div className="w-full max-w-[260px] rounded-sm border border-border bg-background p-3.5 shadow-[0_2px_10px_rgba(23,21,20,0.06)] dark:shadow-none flex flex-col gap-2 text-left">
      <div className="text-[11px] font-semibold text-foreground">Alert preferences</div>
      {[
        { label: "Assigned tasks & mentions", on: true },
        { label: "Urgent blockers", on: true },
        { label: "Every emoji reaction", on: false },
      ].map((pref) => (
        <div
          key={pref.label}
          className="flex items-center justify-between rounded-md bg-card/70 px-2.5 py-1.5 text-[10.5px]"
        >
          <span className="text-foreground font-medium">{pref.label}</span>
          <span className={pref.on ? "text-copper font-semibold" : "text-muted-foreground"}>
            {pref.on ? "On" : "Muted"}
          </span>
        </div>
      ))}
    </div>
  );
}
